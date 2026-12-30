import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import worker from './ruta-worker.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATIC_DIR = path.join(__dirname, 'ruta-pwa-fixed-release');
const PORT = 3000;
const HOST = '0.0.0.0';

function createRateLimiter(limit, windowSeconds) {
  const buckets = new Map();
  return {
    async limit({ key }) {
      const now = Math.floor(Date.now() / 1000);
      const windowId = Math.floor(now / windowSeconds);
      const bucketKey = `${key}:${windowId}`;
      const count = (buckets.get(bucketKey) || 0) + 1;
      buckets.set(bucketKey, count);
      if (buckets.size > 5000) {
        const prefix = `:${windowId}`;
        for (const k of buckets.keys()) {
          if (!k.endsWith(prefix)) buckets.delete(k);
        }
      }
      return { success: count <= limit };
    }
  };
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' }
  }
});

const TTS_VOICE_BY_LANG = {
  en: { language: 'en-US', voice: 'Kore' },
  fr: { language: 'fr-FR', voice: 'Zephyr' },
  it: { language: 'it-IT', voice: 'Puck' }
};

const ttsCache = new Map();
const TTS_CACHE_MAX = 120;
const ttsUserLimit = createRateLimiter(30, 60);
const ttsGlobalLimit = createRateLimiter(90, 60);

const env = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  GOOGLE_OAUTH_CLIENT_SECRET: process.env.GOOGLE_OAUTH_CLIENT_SECRET || '',
  GOOGLE_SESSION_KEY: process.env.GOOGLE_SESSION_KEY || '',
  AI_USER_LIMIT: createRateLimiter(10, 60),
  AI_GLOBAL_LIMIT: createRateLimiter(30, 60),
  ASSETS: {
    async fetch() {
      return new Response('Not found', { status: 404 });
    }
  }
};

const app = express();
app.set('trust proxy', true);

app.post('/api/tts', express.json({ limit: '4kb' }), async (req, res) => {
  try {
    const protocol = req.protocol || 'http';
    const host = req.get('host') || `localhost:${PORT}`;
    const expectedOrigin = `${protocol}://${host}`;
    const reqOrigin = req.get('origin');
    if (reqOrigin && reqOrigin !== expectedOrigin) {
      return res.status(403).json({ error: 'Origen no autorizado.' });
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const clean = typeof body.text === 'string' ? body.text.trim() : '';
    const lang = typeof body.lang === 'string' ? body.lang.trim().toLowerCase() : 'en';
    const voiceCfg = TTS_VOICE_BY_LANG[lang];

    if (!clean || clean.length > 400 || !voiceCfg) {
      return res.status(400).json({ error: 'Texto o idioma inválido para TTS.' });
    }

    const cacheKey = `${lang}:${clean.toLowerCase()}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      ttsCache.delete(cacheKey);
      ttsCache.set(cacheKey, cached);
      res.setHeader('Content-Type', cached.mimeType);
      res.setHeader('Cache-Control', 'private, max-age=86400');
      return res.status(200).send(cached.buffer);
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: 'TTS de IA no configurado.' });
    }

    const clientIp = req.ip || req.socket?.remoteAddress || '127.0.0.1';
    const [perUser, total] = await Promise.all([
      ttsUserLimit.limit({ key: clientIp }),
      ttsGlobalLimit.limit({ key: 'all' })
    ]);
    if (!perUser.success || !total.success) {
      return res.status(429).json({ error: 'Demasiadas solicitudes de audio. Intentá en un minuto.' });
    }

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: clean,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Clear, natural language teacher speaking steadily'
            }
          ]
        }
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: voiceCfg.language,
            voice: voiceCfg.voice
          }
        ]
      },
      store: false
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return res.status(502).json({ error: 'No se pudo generar el audio.' });
    }

    const wavBuffer = Buffer.from(audio.data, 'base64');
    const mimeType = audio.mime_type || 'audio/wav';
    if (ttsCache.size >= TTS_CACHE_MAX) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, { buffer: wavBuffer, mimeType });

    res.setHeader('Content-Type', mimeType);
    res.setHeader('Cache-Control', 'private, max-age=86400');
    return res.status(200).send(wavBuffer);
  } catch (err) {
    console.error('[TTS Error]', err);
    return res.status(502).json({ error: 'No se pudo generar la voz natural.' });
  }
});

app.use('/api', express.raw({ type: '*/*', limit: '64kb' }), async (req, res) => {
  try {
    const protocol = req.protocol || 'http';
    const host = req.get('host') || `localhost:${PORT}`;
    const targetUrl = `${protocol}://${host}${req.originalUrl}`;

    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v === undefined) continue;
      if (Array.isArray(v)) {
        for (const item of v) headers.append(k, item);
      } else {
        headers.set(k, v);
      }
    }
    if (!headers.has('cf-connecting-ip')) {
      headers.set('cf-connecting-ip', req.ip || req.socket?.remoteAddress || '127.0.0.1');
    }

    const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
    const body = hasBody && Buffer.isBuffer(req.body) && req.body.length > 0 ? req.body : undefined;

    const webReq = new Request(targetUrl, {
      method: req.method,
      headers,
      body
    });

    const webRes = await worker.fetch(webReq, env);

    res.status(webRes.status);
    const setCookies = typeof webRes.headers.getSetCookie === 'function'
      ? webRes.headers.getSetCookie()
      : [];
    webRes.headers.forEach((value, key) => {
      if (key.toLowerCase() === 'set-cookie') return;
      res.setHeader(key, value);
    });
    if (setCookies.length > 0) {
      res.setHeader('Set-Cookie', setCookies);
    }

    const buf = Buffer.from(await webRes.arrayBuffer());
    res.send(buf);
  } catch (err) {
    console.error('[API Error]', err);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

app.get('/privacidad', (_req, res) => {
  res.sendFile(path.join(STATIC_DIR, 'privacidad.html'));
});

app.use(express.static(STATIC_DIR, {
  extensions: ['html'],
  setHeaders(res, filePath) {
    if (filePath.endsWith('sw.js')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  res.sendFile(path.join(STATIC_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Ruta Idiomas listening on http://${HOST}:${PORT}`);
});
