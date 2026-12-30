const NAMES = { en: 'inglés', fr: 'francés', it: 'italiano' };
const SCENARIOS = {
  general: 'conversación general y vida cotidiana',
  restaurant: 'una situación en un restaurante',
  uber: 'una conversación entre conductor y pasajero durante un viaje',
  interview: 'una entrevista amable para un casting',
  travel: 'una situación de viaje y orientación'
};
const GOOGLE_CLIENT_ID = '932182173897-784hm61ol6bhkfmvc9qord7ndlp094qc.apps.googleusercontent.com';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_USERINFO_URL = 'https://openidconnect.googleapis.com/v1/userinfo';
const DRIVE_APPDATA_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const SESSION_COOKIE = '__Host-ruta_google_session';
const SESSION_MAX_AGE = 30 * 24 * 60 * 60;
const EXCHANGE_BODY_LIMIT = 8192;
const SESSION_BODY_LIMIT = 1024;
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  });
}
function base64UrlEncode(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function base64UrlDecode(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('invalid encoding');
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - value.length % 4) % 4);
  const binary = atob(base64);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}
function sessionKey(env) {
  if (!env.GOOGLE_OAUTH_CLIENT_SECRET || !env.GOOGLE_SESSION_KEY) return null;
  try {
    const encoded = env.GOOGLE_SESSION_KEY;
    if (typeof encoded !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return null;
    const raw = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
    if (raw.byteLength !== 32) return null;
    return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  } catch { return null; }
}
async function readJson(request, limit) {
  const contentType = (request.headers.get('Content-Type') || '').split(';', 1)[0].trim().toLowerCase();
  if (contentType !== 'application/json') return { error: json({ error: 'Tipo de contenido no permitido.' }, 415) };
  const length = request.headers.get('Content-Length');
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > limit)) {
    return { error: json({ error: Number(length) > limit ? 'La solicitud es demasiado larga.' : 'Solicitud inválida.' }, Number(length) > limit ? 413 : 400) };
  }
  try {
    if (!request.body) return { error: json({ error: 'Solicitud inválida.' }, 400) };
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let raw = '', bytes = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return { error: json({ error: 'La solicitud es demasiado larga.' }, 413) };
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    const body = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: json({ error: 'Solicitud inválida.' }, 400) };
    return { body };
  } catch { return { error: json({ error: 'Solicitud inválida.' }, 400) }; }
}
function csrfError(request, url) {
  if (request.method !== 'POST') return json({ error: 'Método no permitido.' }, 405);
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no autorizado.' }, 403);
  if (request.headers.get('X-Requested-With') !== 'XMLHttpRequest') return json({ error: 'Solicitud no autorizada.' }, 403);
  return null;
}
async function postGoogleForm(fields) {
  try {
    const response = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(fields)
    });
    const data = await response.json().catch(() => ({}));
    return response.ok && data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch { return null; }
}
async function verifiedProfile(accessToken) {
  try {
    const response = await fetch(GOOGLE_USERINFO_URL, { headers: { Authorization: `Bearer ${accessToken}` } });
    const profile = await response.json().catch(() => ({}));
    if (!response.ok || profile?.email_verified !== true || typeof profile.sub !== 'string' || !profile.sub || profile.sub.length > 255 || typeof profile.email !== 'string' || !profile.email || profile.email.length > 320) return null;
    return { sub: profile.sub, email: profile.email };
  } catch { return null; }
}
function hasDriveAppdataScope(scope) {
  return typeof scope === 'string' && scope.split(/\s+/).includes(DRIVE_APPDATA_SCOPE);
}
async function encryptSession(key, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key, new TextEncoder().encode(JSON.stringify(value)));
  return `${base64UrlEncode(iv)}.${base64UrlEncode(new Uint8Array(ciphertext))}`;
}
async function decryptSession(key, value) {
  if (typeof value !== 'string' || value.length > 4000) return null;
  try {
    const [encodedIv, encodedCiphertext, extra] = value.split('.');
    if (!encodedIv || !encodedCiphertext || extra !== undefined) return null;
    const iv = base64UrlDecode(encodedIv);
    const ciphertext = base64UrlDecode(encodedCiphertext);
    if (iv.byteLength !== 12 || ciphertext.byteLength < 17 || ciphertext.byteLength > 3000) return null;
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await key, ciphertext);
    const data = JSON.parse(new TextDecoder().decode(plaintext));
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.v !== 1 || typeof data.refreshToken !== 'string' || !data.refreshToken || data.refreshToken.length > 2048 || typeof data.sub !== 'string' || !data.sub || data.sub.length > 255 || !Number.isSafeInteger(data.exp) || data.exp <= Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch { return null; }
}
async function driveExchange(request, env, url) {
  const csrf = csrfError(request, url);
  if (csrf) return csrf;
  const parsed = await readJson(request, EXCHANGE_BODY_LIMIT);
  if (parsed.error) return parsed.error;
  const { code, expectedSubject } = parsed.body;
  if (typeof code !== 'string' || !code.trim() || code.length > 4096 || (expectedSubject !== undefined && (typeof expectedSubject !== 'string' || !expectedSubject || expectedSubject.length > 255))) return json({ error: 'Solicitud inválida.' }, 400);
  const keyPromise = sessionKey(env);
  if (!env.GOOGLE_OAUTH_CLIENT_SECRET || !env.GOOGLE_SESSION_KEY) return json({ error: 'Autenticación de Google no configurada.' }, 503);
  let key;
  try { key = await keyPromise; } catch { key = null; }
  if (!key) return json({ error: 'Autenticación de Google no configurada.' }, 503);
  const token = await postGoogleForm({
    code,
    client_id: GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET,
    redirect_uri: 'postmessage',
    grant_type: 'authorization_code'
  });
  if (!token || typeof token.access_token !== 'string' || !token.access_token || typeof token.refresh_token !== 'string' || !token.refresh_token || token.refresh_token.length > 2048 || !hasDriveAppdataScope(token.scope)) return json({ error: 'No se pudo completar la autorización de Google.' }, 401);
  const profile = await verifiedProfile(token.access_token);
  if (!profile || (expectedSubject !== undefined && profile.sub !== expectedSubject)) return json({ error: 'No se pudo verificar la cuenta de Google.' }, 401);
  try {
    const cookie = await encryptSession(key, { v: 1, refreshToken: token.refresh_token, sub: profile.sub, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE });
    if (cookie.length > 4000) return json({ error: 'No se pudo guardar la sesión de Google.' }, 502);
    return json({ ok: true, profile }, 200, { 'Set-Cookie': `${SESSION_COOKIE}=${cookie}; Path=/; Max-Age=${SESSION_MAX_AGE}; HttpOnly; Secure; SameSite=Strict` });
  } catch { return json({ error: 'No se pudo guardar la sesión de Google.' }, 502); }
}
async function driveSession(request, env, url) {
  const csrf = csrfError(request, url);
  if (csrf) return csrf;
  const parsed = await readJson(request, SESSION_BODY_LIMIT);
  if (parsed.error) return parsed.error;
  if (Object.keys(parsed.body).length !== 0) return json({ error: 'Solicitud inválida.' }, 400);
  if (!env.GOOGLE_OAUTH_CLIENT_SECRET || !env.GOOGLE_SESSION_KEY) return json({ error: 'Autenticación de Google no configurada.' }, 503);
  let key;
  try { key = await sessionKey(env); } catch { key = null; }
  if (!key) return json({ error: 'Autenticación de Google no configurada.' }, 503);
  const cookieHeader = request.headers.get('Cookie') || '';
  if (cookieHeader.length > 8192) return json({ error: 'Sesión inválida o vencida.' }, 401);
  const cookie = cookieHeader.split(';').map(part => part.trim()).find(part => part.startsWith(`${SESSION_COOKIE}=`))?.slice(SESSION_COOKIE.length + 1);
  if (!cookie) return json({ error: 'Sesión inválida o vencida.' }, 401);
  const session = await decryptSession(key, cookie);
  if (!session) return json({ error: 'Sesión inválida o vencida.' }, 401);
  const token = await postGoogleForm({
    client_id: GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET,
    refresh_token: session.refreshToken,
    grant_type: 'refresh_token'
  });
  if (!token || typeof token.access_token !== 'string' || !token.access_token || (Object.hasOwn(token, 'scope') && !hasDriveAppdataScope(token.scope)) || !Number.isFinite(Number(token.expires_in)) || Number(token.expires_in) <= 0) return json({ error: 'No se pudo renovar la sesión de Google.' }, 401);
  const profile = await verifiedProfile(token.access_token);
  if (!profile || profile.sub !== session.sub) return json({ error: 'No se pudo verificar la sesión de Google.' }, 401);
  try {
    const renewed = await encryptSession(key, { ...session, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE });
    if (renewed.length > 4000) return json({ error: 'No se pudo guardar la sesión de Google.' }, 502);
    return json({ ok: true, accessToken: token.access_token, expiresIn: Number(token.expires_in), profile }, 200, { 'Set-Cookie': `${SESSION_COOKIE}=${renewed}; Path=/; Max-Age=${SESSION_MAX_AGE}; HttpOnly; Secure; SameSite=Strict` });
  } catch { return json({ error: 'No se pudo guardar la sesión de Google.' }, 502); }
}
async function gemini(env, system, prompt) {
  const key = env.GEMINI_API_KEY;
  if (!key) throw new Error('Falta configurar la IA.');
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.45, maxOutputTokens: 900, responseMimeType: 'application/json' }
    })
  });
  const data = await response.json().catch(() => ({}));
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
  if (!response.ok || !text) throw new Error('La IA no respondió.');
  return text;
}
function chatPrompt(body) {
  const lang = NAMES[body.lang] ? body.lang : 'en';
  const history = Array.isArray(body.history) ? body.history.slice(-12) : [];
  const transcript = history.map(m => (m.role === 'user' ? 'Estudiante' : 'IA') + ': ' + String(m.content || '').slice(0, 900)).join('\n');
  const scenarioKey = typeof body.scenario === 'string' ? body.scenario.trim() : '';
  const scenarioText = SCENARIOS[scenarioKey] || (scenarioKey ? scenarioKey.slice(0, 120) : SCENARIOS.general);
  return 'Escenario: ' + scenarioText + '.\n' +
    'Idioma destino: ' + NAMES[lang] + '.\nConversación previa:\n' + transcript +
    '\n\nRespondé únicamente con JSON válido, sin markdown, con esta forma exacta: ' +
    '{"reply":"respuesta breve y natural en el idioma destino","spanish":"traducción o ayuda breve en español","correction":"corrección solo si la última frase del estudiante tiene un error claro; si no, cadena vacía","explanation":"explicación breve en español solo si hay corrección"}. ' +
    'Mantené una respuesta conversacional de 1 a 3 oraciones. Si el estudiante pide ayuda en español, ayudalo en el campo spanish. Corregí con respeto y solo errores claros.';
}
function correctPrompt(body) {
  const lang = NAMES[body.lang] ? body.lang : 'en';
  return 'Consigna: ' + String(body.prompt || 'Texto libre').slice(0, 180) + '.\n' +
    'Idioma destino: ' + NAMES[lang] + '.\nTexto del estudiante:\n' + String(body.text || '').slice(0, 3000) +
    '\n\nRespondé únicamente con JSON válido, sin markdown, con esta forma exacta: ' +
    '{"corrected":"texto completo corregido y natural en el idioma destino","notes":["explicación breve en español de cada cambio importante"]}. ' +
    'Conservá el significado, los hechos y las referencias temporales del estudiante; no los cambies para adaptarlos a la consigna. Si el texto no responde a la consigna, podés mencionarlo en notes sin alterar el contenido. ' +
    'No agregues explicaciones fuera del JSON. Si no hay errores, notes debe ser una lista vacía.';
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/drive/exchange') return driveExchange(request, env, url);
    if (url.pathname === '/api/drive/session') return driveSession(request, env, url);
    if (url.pathname === '/api/ai') {
      if (request.method !== 'POST') return json({ error: 'Método no permitido.' }, 405);
      if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no autorizado.' }, 403);
      const contentLength = request.headers.get('Content-Length');
      if (contentLength !== null && (!/^\d+$/.test(contentLength) || Number(contentLength) > 16000)) {
        return json({ error: Number(contentLength) > 16000 ? 'El mensaje es demasiado largo.' : 'Solicitud inválida.' }, Number(contentLength) > 16000 ? 413 : 400);
      }
      const ip = request.headers.get('CF-Connecting-IP');
      if (!ip || !env.AI_USER_LIMIT || !env.AI_GLOBAL_LIMIT) return json({ error: 'La IA no está disponible.' }, 503);
      const [perUser, total] = await Promise.all([
        env.AI_USER_LIMIT.limit({ key: ip }), env.AI_GLOBAL_LIMIT.limit({ key: 'all' })
      ]);
      if (!perUser.success || !total.success) return json({ error: 'Demasiadas solicitudes. Esperá un minuto e intentá de nuevo.' }, 429);
      let body;
      try {
        const reader = request.body.getReader();
        const decoder = new TextDecoder();
        let raw = '', bytes = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > 16000) { await reader.cancel(); return json({ error: 'El mensaje es demasiado largo.' }, 413); }
          raw += decoder.decode(value, { stream: true });
        }
        raw += decoder.decode();
        body = JSON.parse(raw);
        if (body && body.mode === 'chat' && !Array.isArray(body.history) && Array.isArray(body.messages)) body.history = body.messages.map(m => ({ role: m && m.role === 'model' ? 'assistant' : (m && m.role) || 'user', content: String((m && (m.content ?? m.text)) || '') }));
        if (!body || !['chat', 'correct'].includes(body.mode) || !Object.hasOwn(NAMES, body.lang) || (body.level !== undefined && !['A1','A2','B1','B2'].includes(body.level))) return json({ error: 'Solicitud inválida.' }, 400);
        if (body.mode === 'correct' && (typeof body.text !== 'string' || !body.text.trim() || body.text.length > 3000)) return json({ error: 'Escribí un texto de hasta 3000 caracteres.' }, 400);
        if (body.mode === 'chat' && (!Array.isArray(body.history) || !body.history.length || body.history.length > 12 || body.history.some(m => !m || !['user','assistant'].includes(m.role) || typeof m.content !== 'string' || m.content.length > 900))) return json({ error: 'Mensaje inválido o demasiado largo.' }, 400);
      } catch { return json({ error: 'Solicitud inválida.' }, 400); }
      try {
        const lang = NAMES[body.lang] ? body.lang : 'en';
        const system = 'Sos un profesor de idiomas amable y claro para hispanohablantes. Adaptá el vocabulario, la complejidad y las explicaciones al nivel orientativo '+(body.level || 'A1')+'. Hablás principalmente en el idioma destino elegido y explicás en español cuando corresponde. Nunca afirmes poder escuchar audio si solo recibís texto transcrito.';
        const prompt = body.mode === 'correct' ? correctPrompt({ ...body, lang }) : chatPrompt({ ...body, lang });
        const rawText = await gemini(env, system, prompt);
        let parsed = null;
        try { parsed = JSON.parse(rawText); } catch { parsed = null; }
        let data = {};
        if (parsed && typeof parsed === 'object') {
          if (body.mode === 'chat') {
            data = { reply: parsed.reply || '', spanish: parsed.spanish || '', correction: parsed.correction || '', explanation: parsed.explanation || '', feedback: [parsed.correction, parsed.explanation].filter(Boolean).join(' '), tip: parsed.tip || '' };
          } else {
            const notes = Array.isArray(parsed.notes) ? parsed.notes : [];
            data = { corrected: parsed.corrected || '', notes, explanation: parsed.explanation || notes.join(' '), tip: parsed.tip || '' };
          }
        }
        return json({ ok: true, text: rawText, data });
      } catch (e) {
        return json({ error: 'La IA no está disponible. Intentá de nuevo.' }, 502);
      }
    }
    if (url.pathname.startsWith('/api/')) return json({ error: 'Ruta no encontrada.' }, 404);
    return env.ASSETS.fetch(request);
  }
};
