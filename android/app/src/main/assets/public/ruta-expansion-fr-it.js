(function () {
  const q = (question, options, answer, explanation) => ({ q: question, options, answer, explanation });
  const sub = (id, title, explanation, practice, assessment) => ({ id, title, explanation, practice, assessment });
  const topic = (id, title, subtopics, assessment) => ({ id, title, subtopics, assessment });
  const level = (topics, finalAssessment) => ({ topics, finalAssessment });

  window.PROGRESSIVE_V9 = {
    fr: {
      A1: level([
        topic("fr-a1-v9-t1", "En el supermercado y las compras", [
          sub("v9s1", "Pedir cantidades y preguntar precios",
            "En Francia se usan partitivos como «du» (masc.), «de la» (fem.), «de l'» (vocal) y «des» (plural) para pedir productos sin cantidad exacta: «Je voudrais du pain et de l'eau». Para preguntar el precio: «C'est combien ?» o «Ça coûte combien ?».",
            [
              q("Completá: «Je voudrais ___ fromage, s'il vous plaît.»", ["du", "de la", "des"], "du", "«fromage» es masculino singular → se usa el partitivo «du»."),
              q("¿Cómo preguntás cuánto cuesta algo?", ["C'est combien ?", "Où est-il ?", "Quelle heure est-il ?"], "C'est combien ?", "«C'est combien ?» es la forma más directa y natural."),
              q("Elegí el partitivo correcto para «eau» (agua):", ["de l'", "du", "des"], "de l'", "Delante de vocal o h muda se usa «de l'».")
            ],
            [
              q("«Je voudrais une bouteille d'eau» significa:", ["Quisiera una botella de agua", "Tengo dos botellas", "El agua está fría"], "Quisiera una botella de agua", "«Une bouteille de» indica un envase específico."),
              q("Completá: «Nous achetons ___ pommes au marché.»", ["des", "du", "de la"], "des", "«pommes» está en plural → se usa «des»."),
              q("Si te dicen «C'est cinq euros», respondés al pagar:", ["Voici, merci !", "Bonjour, comment ?", "À demain !"], "Voici, merci !", "«Voici» se usa al entregar el dinero o la tarjeta.")
            ]
          ),
          sub("v9s2", "Pagar, bolsas y preferencias simples",
            "En la caja escuchás «Vous payez par carte ou en espèces ?» (¿Pagás con tarjeta o en efectivo?) y «Vous voulez un sac ?» (¿Querés una bolsa?). Respondé «Par carte, s'il vous plaît» o «Non merci, j'ai mon sac».",
            [
              q("¿Qué significa «en espèces»?", ["en efectivo", "con tarjeta", "sin cargo"], "en efectivo", "«En espèces» = dinero en efectivo."),
              q("¿Cómo decís «Tengo mi propia bolsa»?", ["J'ai mon sac", "Je veux un ticket", "C'est trop cher"], "J'ai mon sac", "«Sac» es bolsa o bolso."),
              q("Completá: «Est-ce que je peux payer ___ carte ?»", ["par", "avec de", "sur"], "par", "En francés se dice «payer par carte».")
            ],
            [
              q("Al pedir el comprobante decís:", ["Le ticket, s'il vous plaît", "L'entrée, s'il vous plaît", "Le métro, s'il vous plaît"], "Le ticket, s'il vous plaît", "«Le ticket (de caisse)» es el comprobante del comercio."),
              q("¿Qué respondés si es demasiado caro?", ["C'est un peu cher", "C'est gratuit", "J'aime beaucoup"], "C'est un peu cher", "«Cher» significa caro."),
              q("«Vous voulez un sac ?» pregunta si querés:", ["una bolsa", "un vuelto", "una silla"], "una bolsa", "Pregunta habitual en supermercados.")
            ]
          )
        ], [
          q("Elegí la frase correcta en la panadería:", ["Je voudrais du pain, s'il vous plaît.", "Je veux de pain merci.", "Donner le pain."], "Je voudrais du pain, s'il vous plaît.", "Combina «Je voudrais» + partitivo «du pain»."),
          q("«Payer en espèces» quiere decir pagar:", ["en efectivo", "en cuotas", "por transferencia"], "en efectivo", "Expresión estándar en comercios."),
          q("¿Cuál pregunta por el precio?", ["Ça coûte combien ?", "Comment ça va ?", "Vous avez l'heure ?"], "Ça coûte combien ?", "«Coûter» = costar.")
        ]),
        topic("fr-a1-v9-t2", "El clima, los meses y las estaciones", [
          sub("v9s1", "Hablar del tiempo con «Il fait…»",
            "Para describir el clima en francés se usa la estructura impersonal «Il fait…» (Hace…): «Il fait beau» (hace lindo), «Il fait chaud» (hace calor), «Il fait froid» (hace frío). Para lluvia o nieve se usan verbos directos: «Il pleut» (llueve), «Il neige» (nieva).",
            [
              q("¿Cómo decís «Hoy hace frío»?", ["Aujourd'hui, il fait froid.", "Aujourd'hui, j'ai froid fait.", "Il est froid aujourd'hui."], "Aujourd'hui, il fait froid.", "El clima usa «Il fait + adjetivo»."),
              q("«Il pleut» significa:", ["Llueve", "Hace sol", "Hay viento"], "Llueve", "Del verbo «pleuvoir» (llover)."),
              q("Elegí el opuesto de «Il fait chaud»:", ["Il fait froid", "Il fait beau", "Il neige"], "Il fait froid", "«Chaud» = calor, «froid» = frío.")
            ],
            [
              q("¿Qué significa «Il fait beau»?", ["Hace lindo tiempo", "Está nublado", "Hace viento fuerte"], "Hace lindo tiempo", "Expresión cotidiana muy frecuente."),
              q("Completá: «En hiver, il ___ parfois dans les montagnes.»", ["neige", "fait pluie", "est neige"], "neige", "«Il neige» = nieva."),
              q("Para decir «Hay viento» elegís:", ["Il y a du vent", "Il fait venté", "Le vent est chaud"], "Il y a du vent", "Con sustantivos de clima se usa «Il y a du/de la…».")
            ]
          ),
          sub("v9s2", "Meses, estaciones y ropa adecuada",
            "Las cuatro estaciones son: «le printemps» (primavera), «l'été» (verano), «l'automne» (otoño) y «l'hiver» (invierno). Con meses y estaciones (salvo primavera) se usa «en»: «en janvier», «en été», pero «au printemps».",
            [
              q("Completá: «Je pars en vacances ___ été.»", ["en", "au", "à la"], "en", "«En été», «en automne», «en hiver» llevan «en»."),
              q("¿Cuál es la excepción que usa «au»?", ["au printemps", "au été", "au hiver"], "au printemps", "Solo «printemps» empieza con consonante y usa «au»."),
              q("Si llueve, ¿qué llevás?", ["un parapluie", "des lunettes de soleil", "un maillot"], "un parapluie", "«Un parapluie» = paraguas.")
            ],
            [
              q("«En décembre, il fait froid» habla de:", ["diciembre", "septiembre", "abril"], "diciembre", "«Décembre» es diciembre."),
              q("«Un manteau» es:", ["un abrigo", "una remera", "una sandalia"], "un abrigo", "Prenda clave para el invierno."),
              q("Completá: «Mon anniversaire est ___ mars.»", ["en", "dans", "au"], "en", "Delante de los meses se usa «en».")
            ]
          )
        ], [
          q("Elegí la frase correcta para primavera:", ["Au printemps, il fait doux.", "En printemps, il pleut chaud.", "À la printemps, il neige."], "Au printemps, il fait doux.", "«Au printemps» + «il fait doux» (templado)."),
          q("«N'oublie pas ton parapluie» advierte que:", ["puede llover", "hace calor", "hay que dormir"], "puede llover", "Recomienda llevar paraguas."),
          q("¿Qué significa «l'hiver»?", ["el invierno", "el verano", "el otoño"], "el invierno", "Estación fría del año.")
        ])
      ], [
        q("«Je voudrais de l'eau minérale» usa «de l'» porque:", ["eau empieza con vocal", "eau es plural", "eau es masculino"], "eau empieza con vocal", "Ante vocal se usa «de l'»."),
        q("¿Cómo decís «Hace viento hoy»?", ["Il y a du vent aujourd'hui.", "Il fait vent aujourd'hui.", "Il pleut du vent."], "Il y a du vent aujourd'hui.", "«Il y a du vent» es la forma natural."),
        q("Para pagar con tarjeta decís:", ["Je paye par carte.", "Je paye sur espèces.", "Je paye au sac."], "Je paye par carte.", "«Par carte» = con tarjeta.")
      ]),
      A2: level([
        topic("fr-a2-v9-t1", "Comparar y elegir (comparativos y superlativos)", [
          sub("v9s1", "Comparar con «plus… que», «moins… que», «aussi… que»",
            "Para comparar adjetivos usá «plus + adjetivo + que» (más que), «moins + adjetivo + que» (menos que) y «aussi + adjetivo + que» (tan como). ¡Atención al irregular!: «bon» pasa a «meilleur» (mejor), nunca «plus bon».",
            [
              q("Completá: «Le train est ___ rapide que le bus.»", ["plus", "meilleur", "très"], "plus", "Con el adjetivo «rapide» se usa «plus rapide que»."),
              q("Elegí el comparativo correcto de «bon»:", ["Ce café est meilleur que l'autre.", "Ce café est plus bon que l'autre.", "Ce café est aussi meilleur."], "Ce café est meilleur que l'autre.", "«Meilleur» reemplaza a «plus bon»."),
              q("¿Qué expresa «aussi cher que»?", ["igualdad de precio", "que es más caro", "que es gratis"], "igualdad de precio", "«Aussi… que» indica igualdad.")
            ],
            [
              q("«Cette ville est moins bruyante que Paris» significa:", ["menos ruidosa que París", "más ruidosa que París", "tan grande como París"], "menos ruidosa que París", "«Moins… que» = menos que."),
              q("Completá: «La ligne A est ___ pratique que la B.»", ["aussi", "autant", "mieux"], "aussi", "Antes de un adjetivo se usa «aussi», no «autant»."),
              q("El adverbio «bien» en comparativo se vuelve:", ["mieux", "meilleur", "plus bien"], "mieux", "«Bien» → «mieux» (para acciones/verbos); «bon» → «meilleur» (para sustantivos).")
            ]
          ),
          sub("v9s2", "Superlativos y explicar tu elección",
            "Para el superlativo usá «le / la / les plus + adjetivo»: «C'est le quartier le plus calme» o «C'est la meilleure option». Practicá justificar por qué elegís un hotel, plato o ruta.",
            [
              q("Completá: «C'est ___ meilleur restaurant du quartier.»", ["le", "du", "un plus"], "le", "Superlativo masculino singular: «le meilleur»."),
              q("¿Cómo decís «La opción más económica»?", ["l'option la moins chère", "l'option plus cher", "la moins option chère"], "l'option la moins chère", "Concuerda en femenino: «la moins chère»."),
              q("Para justificar una compra decís:", ["Je prends celui-ci parce qu'il est plus léger.", "Je prends parce que léger.", "Celui-ci très que l'autre."], "Je prends celui-ci parce qu'il est plus léger.", "«Celui-ci» (este) + «parce que» + comparativo.")
            ],
            [
              q("«C'est la rue la plus animée» indica que es:", ["la más concurrida/animada", "la menos visitada", "la más lejana"], "la más concurrida/animada", "«La plus animée» = la más animada."),
              q("Elegí la forma correcta:", ["Elle parle français mieux que moi.", "Elle parle français meilleur que moi.", "Elle parle plus bien que moi."], "Elle parle français mieux que moi.", "Con el verbo «parler» se usa el adverbio «mieux»."),
              q("¿Qué significa «le pire»?", ["el peor", "el mejor", "el más caro"], "el peor", "Superlativo irregular de «mauvais».")
            ]
          )
        ], [
          q("Elegí la oración sin errores:", ["Ce train est plus rapide, mais le métro est moins cher.", "Ce train est meilleur rapide que le métro.", "Le métro est aussi mieux que le train."], "Ce train est plus rapide, mais le métro est moins cher.", "Usa comparativos regulares correctamente."),
          q("«C'est la meilleure solution» significa:", ["Es la mejor solución", "Es la más difícil", "Es igual a la otra"], "Es la mejor solución", "Femenino singular de «meilleur» → «la meilleure»."),
          q("Con verbos (ej. cocinar bien → mejor) se usa:", ["mieux", "meilleur", "bon"], "mieux", "«Elle cuisine mieux» = cocina mejor.")
        ]),
        topic("fr-a2-v9-t2", "En el médico y bienestar", [
          sub("v9s1", "Describir síntomas con «avoir mal à»",
            "Para decir dónde te duele usá «J'ai mal à + parte del cuerpo»: «J'ai mal à la tête» (cabeza), «J'ai mal au dos» (espalda, masc.), «J'ai mal aux yeux» (ojos, plural). También podés decir «Je suis fatigué(e)» o «J'ai de la fièvre».",
            [
              q("Completá: «J'ai mal ___ ventre depuis ce matin.»", ["au", "à la", "aux"], "au", "«Ventre» es masculino singular → «à + le = au»."),
              q("Si te duelen los pies (plural), decís:", ["J'ai mal aux pieds.", "J'ai mal au pieds.", "J'ai mal à les pieds."], "J'ai mal aux pieds.", "«À + les = aux» en plural."),
              q("¿Qué significa «J'ai de la fièvre»?", ["Tengo fiebre", "Tengo hambre", "Tengo frío"], "Tengo fiebre", "Síntoma frecuente en consultas médicas.")
            ],
            [
              q("Completá: «Elle a mal ___ gorge.»", ["à la", "au", "à l'"], "à la", "«Gorge» (garganta) es femenino → «à la gorge»."),
              q("¿Cómo preguntás «¿Desde cuándo te duele?»?", ["Vous avez mal depuis quand ?", "Où habitez-vous ?", "Quel âge avez-vous ?"], "Vous avez mal depuis quand ?", "«Depuis quand» = desde cuándo."),
              q("«Une ordonnance» en la farmacia es:", ["una receta médica", "una curita", "un turno"], "una receta médica", "Documento que firma el médico para comprar medicamentos.")
            ]
          ),
          sub("v9s2", "Pedir turno y entender indicaciones",
            "Para sacar turno decís «Je voudrais prendre rendez-vous». El médico te indicará frecuencia con «Prenez ce médicament deux fois par jour pendant cinq jours» (dos veces por día durante cinco días).",
            [
              q("¿Qué significa «prendre rendez-vous»?", ["pedir turno / cita", "tomar una pastilla", "ir a la guardia"], "pedir turno / cita", "Se usa también para trámites o reuniones."),
              q("«Deux fois par jour» indica:", ["dos veces por día", "cada dos días", "durante dos semanas"], "dos veces por día", "«Fois» = veces."),
              q("Si necesitás descansar, el médico dice:", ["Reposez-vous bien.", "Courez vite.", "Travaillez plus."], "Reposez-vous bien.", "Imperativo de «se reposer» (descansar).")
            ],
            [
              q("«Pendant une semaine» significa:", ["durante una semana", "dentro de un mes", "hace una semana"], "durante una semana", "«Pendant» expresa duración."),
              q("En la farmacia decís:", ["Je cherche un médicament contre le rhume.", "Je veux acheter un billet.", "Où est la plage ?"], "Je cherche un médicament contre le rhume.", "«Le rhume» = resfrío."),
              q("«Buvez beaucoup d'eau» significa:", ["Tomen mucha agua", "No beban agua", "Compren pan"], "Tomen mucha agua", "Imperativo de «boire».")
            ]
          )
        ], [
          q("Elegí la expresión correcta:", ["J'ai mal au dos et à la tête.", "J'ai mal à le dos et à tête.", "Je suis mal la tête."], "J'ai mal au dos et à la tête.", "«Au dos» (masc.) + «à la tête» (fem.)."),
          q("Para pedir cita con un médico:", ["Je voudrais prendre rendez-vous.", "Je voudrais l'addition.", "Je prends le train."], "Je voudrais prendre rendez-vous.", "Expresión clave."),
          q("«Prenez un comprimé le matin» indica:", ["tomar un comprimido a la mañana", "no comer nada", "volver mañana"], "tomar un comprimido a la mañana", "Indicación médica de posología.")
        ])
      ], [
        q("Elegí el comparativo correcto:", ["Ce café est meilleur que l'autre.", "Ce café est plus bon que l'autre.", "Ce café est mieux que l'autre."], "Ce café est meilleur que l'autre.", "«Bon» → «meilleur»."),
        q("Completá: «Elle a mal ___ gorge.»", ["à la", "au", "aux"], "à la", "«Gorge» es femenino singular."),
        q("«Je voudrais prendre rendez-vous» sirve para:", ["pedir un turno médico", "pagar con tarjeta", "pedir un taxi"], "pedir un turno médico", "Expresión habitual en consultorios.")
      ]),
      B1: level([
        topic("fr-b1-v9-t1", "Expresar hipótesis y consejos (condicional)", [
          sub("v9s1", "Formar el conditionnel présent y aconsejar",
            "El condicional usa la raíz del futuro + las terminaciones del imparfait (-ais, -ais, -ait, -ions, -iez, -aient): «je voudrais», «tu devrais», «il pourrait». Sirve para pedir con cortesía y dar consejos: «À ta place, j'irais voir un médecin».",
            [
              q("Completá el consejo: «Tu ___ parler plus lentement.»", ["devrais", "dois", "devras"], "devrais", "«Devrais» (deberías) suaviza el consejo."),
              q("«À ta place, je partirais tôt» significa:", ["En tu lugar, saldría temprano", "Salí ayer temprano", "Tenés que volver"], "En tu lugar, saldría temprano", "Fórmula muy usada para aconsejar."),
              q("¿Qué verbo está en condicional?", ["nous pourrions", "nous pouvons", "nous avons pu"], "nous pourrions", "«Pourrions» = podríamos.")
            ],
            [
              q("Completá con cortesía: «___-vous m'aider un instant ?»", ["Pourriez", "Pouvez", "Pouviez"], "Pourriez", "«Pourriez-vous» = ¿Podría usted?"),
              q("¿Qué expresa «J'aimerais visiter Lyon»?", ["un deseo", "una obligación pasada", "una orden"], "un deseo", "«Aimerais» expresa gusto o deseo futuro."),
              q("Elegí el condicional correcto de «être»:", ["Ce serait génial !", "Ce sera génial !", "C'est génial !"], "Ce serait génial !", "«Serait» = sería.")
            ]
          ),
          sub("v9s2", "Hipótesis reales vs. imaginarias con «Si»",
            "Para hipótesis posibles usá «Si + présent → futur»: «S'il fait beau, nous irons au parc». Para situaciones imaginarias o poco probables usá «Si + imparfait → conditionnel»: «Si j'avais plus de temps, j'apprendrais le piano».",
            [
              q("Completá la hipótesis imaginaria: «Si j'avais de l'argent, je ___ autour du monde.»", ["voyagerais", "voyagerai", "voyage"], "voyagerais", "Si + imparfait → conditionnel présent."),
              q("¿Cuál combina bien «Si + présent»?", ["Si tu viens demain, on dînera ensemble.", "Si tu viendrais demain, on dîne.", "Si tu es venu, on dînera."], "Si tu viens demain, on dînera ensemble.", "Hipótesis real sobre el futuro."),
              q("Completá: «Si nous ___ en France, nous parlerions français tous les jours.»", ["habitions", "habiterions", "habitons"], "habitions", "Después de «si» en hipótesis nunca va condicional; va imparfait («habitions»).")
            ],
            [
              q("Recordá la regla de oro: después de «si» condicional NO va:", ["el condicional (-ais)", "el presente", "el imparfait"], "el condicional (-ais)", "Error típico que conviene evitar: «si j'aurais» es incorrecto; se dice «si j'avais»."),
              q("«S'il pleut, je resterai chez moi» expresa:", ["una condición real/posible", "un sueño imposible", "un reproche pasado"], "una condición real/posible", "Si + presente + futuro."),
              q("Completá: «Si elle travaillait moins, elle ___ moins fatiguée.»", ["serait", "est", "sera"], "serait", "Si + imparfait → conditionnel («serait»).")
            ]
          )
        ], [
          q("Elegí la hipótesis correcta:", ["Si j'avais le temps, je lirais ce livre.", "Si j'aurais le temps, je lirais ce livre.", "Si j'ai le temps, je lirais ce livre."], "Si j'avais le temps, je lirais ce livre.", "Si + imparfait → conditionnel."),
          q("Para dar un consejo amable elegís:", ["Tu devrais vérifier tes horaires.", "Vérifie maintenant !", "Tu as vérifié hier."], "Tu devrais vérifier tes horaires.", "«Devrais» = deberías."),
          q("«Nous aimerions réserver une table» expresa:", ["una petición cortés", "una duda pasada", "una negación"], "una petición cortés", "Uso frecuente en reservas y atención al cliente.")
        ]),
        topic("fr-b1-v9-t2", "Relatar anécdotas con imparfait y passé composé", [
          sub("v9s1", "Contexto (imparfait) vs. acción puntual (passé composé)",
            "Al contar una historia, el «imparfait» pinta el escenario, el clima o una acción en curso («Il faisait nuit, je marchais dans la rue»). El «passé composé» introduce el hecho puntual que interrumpe o avanza la historia («Soudain, j'ai vu un ami»).",
            [
              q("Completá: «Quand je suis sorti, il ___ très froid.»", ["faisait", "a fait", "fait"], "faisait", "Descripción del clima de fondo → imparfait («faisait»)."),
              q("Completá la acción repentina: «Je regardais un film quand le téléphone ___.»", ["a sonné", "sonnait", "sonne"], "a sonné", "Interrupción puntual → passé composé («a sonné»)."),
              q("¿Para qué se usa el imparfait en un relato?", ["hábitos y descripciones de fondo", "una acción única con hora exacta", "planes futuros"], "hábitos y descripciones de fondo", "Marco de la historia.")
            ],
            [
              q("«Avant, j'habitais à Lyon, mais en 2023 j'ai déménagé» contrasta:", ["estado habitual vs. cambio puntual", "dos planes futuros", "una hipótesis"], "estado habitual vs. cambio puntual", "«Habitais» (duración) vs. «ai déménagé» (evento)."),
              q("Completá: «Pendant que nous dînions, quelqu'un ___ à la porte.»", ["a frappé", "frappait", "frappe"], "a frappé", "Evento puntual que interrumpe la cena."),
              q("Elegí la frase natural para iniciar una anécdota:", ["C'était un samedi matin et la rue était calme.", "C'a été un samedi et la rue a été calme.", "Il était une fois j'ai."], "C'était un samedi matin et la rue était calme.", "Imparfait descriptivo al inicio.")
            ]
          ),
          sub("v9s2", "Conectores temporales de relato",
            "Organizá tu historia con conectores claros: «d'abord» (primero), «ensuite / puis» (luego), «soudain / tout à coup» (de repente) y «finalement / à la fin» (al final). Evitá repetir «et» todo el tiempo.",
            [
              q("¿Qué conector introduce una sorpresa repentina?", ["tout à coup", "d'abord", "finalement"], "tout à coup", "«Tout à coup» / «soudain» = de repente."),
              q("Completá la secuencia: «D'abord j'ai pris le métro, ___ j'ai marché dix minutes.»", ["ensuite", "pendant", "depuis"], "ensuite", "«Ensuite» ordena el paso siguiente."),
              q("¿Qué significa «à la fin»?", ["al final", "al principio", "mientras tanto"], "al final", "Cierra la narración.")
            ],
            [
              q("«Heureusement, tout s'est bien passé» significa:", ["Por suerte, todo salió bien", "Por desgracia, llegué tarde", "De repente empezó a llover"], "Por suerte, todo salió bien", "«Heureusement» aporta valoración al cierre."),
              q("Completá: «___ je dormais, il a neigé toute la nuit.»", ["Pendant que", "Depuis que", "D'abord"], "Pendant que", "«Pendant que» = mientras (con acciones simultáneas)."),
              q("¿Cuál expresa sorpresa negativa?", ["malheureusement", "heureusement", "finalement"], "malheureusement", "«Malheureusement» = lamentablemente.")
            ]
          )
        ], [
          q("Elegí la combinación correcta:", ["Il pleuvait quand je suis arrivé à la gare.", "Il a plu pendant je suis arrivé.", "Il pleuvait quand j'arrivais une fois."], "Il pleuvait quand je suis arrivé à la gare.", "Fondo en imparfait + llegada puntual en passé composé."),
          q("«Tout à coup» equivale a:", ["de repente", "en primer lugar", "por lo tanto"], "de repente", "Marca giro narrativo."),
          q("Para hábitos de la infancia («cuando era chico jugaba…») usás:", ["imparfait", "futur simple", "impératif"], "imparfait", "Hábito repetido en el pasado.")
        ])
      ], [
        q("Completá la hipótesis: «Si j'avais plus de temps, je ___ plus souvent.»", ["voyagerais", "voyagerai", "voyage"], "voyagerais", "Si + imparfait → conditionnel."),
        q("«Je dormais quand le téléphone a sonné» combina:", ["imparfait + passé composé", "futur + présent", "présent + imparfait"], "imparfait + passé composé", "Contexto + interrupción puntual."),
        q("Para aconsejar con cortesía:", ["À ta place, j'irais voir un médecin.", "Va maintenant !", "Tu es allé hier."], "À ta place, j'irais voir un médecin.", "Condicional de consejo.")
      ]),
      B2: level([
        topic("fr-b2-v9-t1", "El subjuntivo para matizar opiniones y dudas", [
          sub("v9s1", "Cuándo elegir subjonctif frente a indicatif",
            "Después de verbos de voluntad, necesidad o emoción + «que» se usa subjuntivo: «Il faut que tu viennes», «Je suis content qu'il soit là». Con verbos de opinión afirmativa («Je pense que…», «Je crois que…») va indicativo; pero en negativa o interrogativa («Je ne pense pas que…») suele ir subjuntivo.",
            [
              q("Completá: «Il faut que nous ___ une décision aujourd'hui.»", ["prenions", "prenons", "prendrons"], "prenions", "«Il faut que» exige subjuntivo («prenions»)."),
              q("Elegí la forma correcta con opinión afirmativa:", ["Je pense qu'il a raison.", "Je pense qu'il ait raison.", "Je doute qu'il a raison."], "Je pense qu'il a raison.", "Opinión afirmativa («Je pense que») lleva indicativo."),
              q("En negativa, ¿qué modo predomina?: «Je ne crois pas qu'il ___ prêt.»", ["soit", "est", "sera"], "soit", "La negación introduce duda → subjuntivo («soit»).")
            ],
            [
              q("Completá: «Je suis ravi que vous ___ venir !»", ["puissiez", "pouvez", "pourrez"], "puissiez", "Sentimiento («être ravi que») → subjuntivo de pouvoir («puissiez»)."),
              q("¿Cuál dispara subjuntivo?", ["Bien qu'il fasse froid", "Parce qu'il fait froid", "Comme il fait froid"], "Bien qu'il fasse froid", "«Bien que» (aunque) siempre lleva subjuntivo."),
              q("Subjuntivo de «aller» para «il/elle»:", ["aille", "va", "ira"], "aille", "«Il faut qu'elle y aille».")
            ]
          ),
          sub("v9s2", "Conectores concesivos y de finalidad con subjuntivo",
            "Dominá conectores de nivel B2: «bien que» (aunque), «pour que / afin que» (para que), «avant que» (antes de que) y «à moins que» (a menos que). Todos rigen subjuntivo cuando conectan dos sujetos distintos.",
            [
              q("Completá: «Je t'explique le plan pour que tu ___ prêt.»", ["sois", "es", "seras"], "sois", "«Pour que» (finalidad) rige subjuntivo."),
              q("¿Qué conector significa «a menos que»?", ["à moins que", "dès que", "pendant que"], "à moins que", "Introduce condición restrictiva con subjuntivo."),
              q("Elegí la oración correcta:", ["Bien qu'il soit tard, il continue de travailler.", "Bien qu'il est tard, il travaille.", "Pour que tu viens, appelle-moi."], "Bien qu'il soit tard, il continue de travailler.", "«Bien que» + subjuntivo («soit»).")
            ],
            [
              q("Si el sujeto es el mismo en ambas partes, «pour que» se reemplaza por:", ["pour + infinitif", "pour + indicatif", "bien que + infinitif"], "pour + infinitif", "Ej.: «Je travaille pour réussir» (mismo sujeto)."),
              q("Completá: «Partons avant qu'il ne ___ nuit.»", ["fasse", "fait", "fera"], "fasse", "«Avant que» exige subjuntivo («fasse»)."),
              q("«Malgré» (a pesar de) se usa seguido de:", ["un sustantivo", "que + subjuntivo", "un verbo conjugado"], "un sustantivo", "«Malgré la pluie» (sustantivo), frente a «Bien qu'il pleuve» (verbo).")
            ]
          )
        ], [
          q("Elegí la oración correcta en B2:", ["Il faut qu'elle sache la vérité avant qu'il ne parte.", "Il faut qu'elle sait la vérité.", "Bien qu'il pleut, nous sortons."], "Il faut qu'elle sache la vérité avant qu'il ne parte.", "«Sache» y «parte» en subjuntivo."),
          q("¿Qué diferencia a «Bien que» de «Malgré»?", ["Bien que lleva verbo en subjuntivo; Malgré lleva sustantivo", "Son sinónimos intercambiables siempre", "Malgré lleva futuro"], "Bien que lleva verbo en subjuntivo; Malgré lleva sustantivo", "Distinción clave en exámenes B2."),
          q("Con «Je suis certain que…» se usa:", ["indicativo", "subjuntivo", "imperativo"], "indicativo", "Certeza afirmativa → indicativo.")
        ]),
        topic("fr-b2-v9-t2", "Argumentación formal y conectores lógicos", [
          sub("v9s1", "Estructurar un ensayo o reunión (causa y consecuencia)",
            "En presentaciones o textos formales combiná conectores de causa («étant donné que», «puisque», «grâce à / à cause de») y consecuencia («par conséquent», «c'est pourquoi», «dès lors»). Recordá: «grâce à» es positivo y «à cause de» es negativo.",
            [
              q("Completá: «___ vos efforts, le projet a réussi.»", ["Grâce à", "À cause de", "Par conséquent"], "Grâce à", "Resultado positivo → «grâce à»."),
              q("¿Qué conector equivale a «por lo tanto»?", ["par conséquent", "puisque", "bien que"], "par conséquent", "Introduce una conclusión o efecto lógico."),
              q("«Étant donné que les coûts augmentent…» introduce:", ["una causa o premisa conocida", "una oposición", "un ejemplo"], "una causa o premisa conocida", "Equivale a «dado que».")
            ],
            [
              q("Elegí el conector negativo adecuado:", ["Le vol a été annulé à cause du brouillard.", "Le vol a été annulé grâce au brouillard.", "Le vol a été annulé afin de brouillard."], "Le vol a été annulé à cause du brouillard.", "Causa de un problema → «à cause de»."),
              q("«C'est pourquoi» significa:", ["por eso / es por ello que", "sin embargo", "a pesar de todo"], "por eso / es por ello que", "Conector de consecuencia muy natural."),
              q("Para introducir un ejemplo formal usás:", ["notamment / par exemple", "néanmoins", "en revanche"], "notamment / par exemple", "«Notamment» = en particular / especialmente.")
            ]
          ),
          sub("v9s2", "Contrastar posturas con matiz («en revanche», «néanmoins»)",
            "Para debatir con elegancia alterná «en revanche» (en cambio), «cependant / néanmoins / toutefois» (sin embargo / no obstante) y «d'une part… d'autre part…» (por un lado… por otro lado…).",
            [
              q("Completá: «Ce quartier est cher ; ___, il est très bien desservi.»", ["en revanche", "grâce à", "donc"], "en revanche", "Contrapone una desventaja con una ventaja."),
              q("¿Cuál es un sinónimo formal de «pourtant / mais»?", ["néanmoins", "puisque", "désormais"], "néanmoins", "«Néanmoins» / «toutefois» = no obstante."),
              q("«D'une part… d'autre part…» sirve para:", ["presentar dos aspectos de un tema", "dar una orden", "pedir disculpas"], "presentar dos aspectos de un tema", "Ordena argumentos equilibrados.")
            ],
            [
              q("¿Qué significa «toutefois»?", ["sin embargo / no obstante", "por consiguiente", "además"], "sin embargo / no obstante", "Registro formal y escrito."),
              q("Para resumir y cerrar una exposición:", ["En conclusion / En somme", "Tout à coup", "Quant à"], "En conclusion / En somme", "Cierre discursivo."),
              q("«Quant à cette proposition…» significa:", ["En cuanto a esta propuesta…", "A pesar de esta propuesta…", "Gracias a esta propuesta…"], "En cuanto a esta propuesta…", "Cambia el foco hacia un nuevo punto.")
            ]
          )
        ], [
          q("Elegí el uso correcto de causa positiva vs. negativa:", ["Grâce à son aide, j'ai réussi ; à cause du retard, nous avons raté le train.", "À cause de son aide, j'ai réussi.", "Grâce au retard, nous avons raté le train."], "Grâce à son aide, j'ai réussi ; à cause du retard, nous avons raté le train.", "Diferencia precisa entre grâce à y à cause de."),
          q("«Par conséquent» introduce:", ["una consecuencia", "una duda", "una anécdota"], "una consecuencia", "Conector lógico de cierre."),
          q("«En revanche» equivale en español a:", ["en cambio / por el contrario", "además", "de repente"], "en cambio / por el contrario", "Contraste elegante.")
        ])
      ], [
        q("Completá con el modo correcto: «Bien qu'il ___ beaucoup d'expérience, il continue d'apprendre.»", ["ait", "a", "aura"], "ait", "«Bien que» siempre exige subjuntivo («ait»)."),
        q("¿Qué expresión introduce un contraste formal?", ["néanmoins", "grâce à", "par conséquent"], "néanmoins", "Equivale a «no obstante»."),
        q("«Si je ne me trompe pas…» sirve para:", ["matizar una afirmación", "dar una orden directa", "negar todo"], "matizar una afirmación", "Expresión diplomática de nivel B2.")
      ])
    },
    it: {
      A1: level([
        topic("it-a1-v9-t1", "Al supermercato e fare la spesa", [
          sub("v9s1", "Chiedere quantità, prezzi e prodotti",
            "Per fare la spesa in italiano usá «Vorrei…» o «Mi dà…?»: «Vorrei mezzo chilo di pomodori», «Mi dà due etti di prosciutto?». Nota culturale: in Italia si usa molto «l'etto» (100 grammi). Per sapere il prezzo chiedi «Quanto costa?» o «Quant'è?».",
            [
              q("Che cosa significa «un etto» in gastronomia?", ["100 grammi", "1 chilo", "1 litro"], "100 grammi", "In Italia salumi e formaggi si chiedono spesso a etti."),
              q("Come chiedi il prezzo totale alla cassa?", ["Quant'è?", "Dov'è?", "Chi è?"], "Quant'è?", "«Quant'è?» o «Quanto viene?» sono forme naturali."),
              q("Completa: «Vorrei una bottiglia ___ acqua naturale.»", ["d'", "di la", "da"], "d'", "Davanti a vocale «di» si elide in «d'» → «d'acqua».")
            ],
            [
              q("«Mi dà un chilo di mele, per favore?» significa:", ["¿Me da un kilo de manzanas?", "¿Dónde están las manzanas?", "No quiero manzanas"], "¿Me da un kilo de manzanas?", "«Mi dà…» è cortese e molto usato nei negozi."),
              q("Scegli la risposta corretta per «naturale o frizzante?»:", ["Frizzante, grazie.", "A domani!", "Sono di Roma."], "Frizzante, grazie.", "Domanda tipica per l'acqua in Italia."),
              q("«Senza busta, ho la mia» vuol dire:", ["Sin bolsa, tengo la mía", "Quiero dos bolsas", "Pago in contanti"], "Sin bolsa, tengo la mía", "«La busta» o «il sacchetto» = la bolsa.")
            ]
          ),
          sub("v9s2", "Pagare alla cassa e chiedere lo scontrino",
            "Alla cassa sentirai «Paga in contanti o con la carta?» (¿Pagás en efectivo o con tarjeta?) e «Vuole il sacchetto?». Per il comprobante dì «Lo scontrino, per favore».",
            [
              q("Che cosa significa «in contanti»?", ["en efectivo", "con tarjeta", "a crédito"], "en efectivo", "«Contanti» = efectivo."),
              q("Come si dice el comprobante de compra?", ["lo scontrino", "il conto bancario", "la valigia"], "lo scontrino", "Nei negozi si chiede «lo scontrino»; al ristorante «il conto»."),
              q("Completa: «Posso pagare ___ il bancomat?»", ["con", "su", "per"], "con", "In Italia si dice «pagare con la carta / con il bancomat».")
            ],
            [
              q("«È tutto?» chiede il cassiere per sapere se:", ["non ti serve altro", "ti piace il negozio", "abiti vicino"], "non ti serve altro", "Puoi rispondere «Sì, è tutto, grazie»."),
              q("Se il resto non torna o vuoi cambiare taglia:", ["Scusi, posso cambiare questo?", "Buonasera, arrivederci!", "Quanto pesa?"], "Scusi, posso cambiare questo?", "«Cambiare» = cambiar."),
              q("«Un sacchetto» è:", ["una bolsa", "un carrito", "una moneda"], "una bolsa", "Sinónimo de «una busta».")
            ]
          )
        ], [
          q("Scegli la frase corretta al banco:", ["Vorrei due etti di formaggio, per favore.", "Voglio due cento di formaggio.", "Quanto è formaggio?"], "Vorrei due etti di formaggio, per favore.", "Usa «Vorrei» + «due etti di…»."),
          q("«Lo scontrino» si riceve:", ["alla cassa dopo aver pagato", "prima di entrare", "alla stazione"], "alla cassa dopo aver pagato", "Comprobante fiscale."),
          q("Per chiedere se accettano carta:", ["Posso pagare con la carta?", "Posso dormire qui?", "Dov'è la carta?"], "Posso pagare con la carta?", "Espressione essenziale.")
        ]),
        topic("it-a1-v9-t2", "Il tempo atmosferico, i mesi e le stagioni", [
          sub("v9s1", "Descrivere il tempo con «Fa…», «Piove», «C'è…»",
            "Per il clima in italiano usa «Fa caldo» (hace calor), «Fa freddo» (hace frío), «C'è il sole» (hay sol), «C'è vento» (hay viento). Con pioggia e neve usa i verbi diretti: «Piove» (llueve), «Nevica» (nieva).",
            [
              q("Come si dice «Hace calor hoy»?", ["Oggi fa caldo.", "Oggi è caldo.", "Oggi ha caldo il tempo."], "Oggi fa caldo.", "Con il meteo si usa «fa caldo / fa freddo»."),
              q("«Piove molto» significa:", ["Llueve mucho", "Nieva poco", "Hace sol"], "Llueve mucho", "Dal verbo «piovere»."),
              q("Completa: «Prendo l'ombrello perché ___.»", ["piove", "fa sole", "fa bel tempo"], "piove", "«L'ombrello» = el paraguas.")
            ],
            [
              q("«C'è vento» indica:", ["Hay viento", "Está lloviendo", "Hace calor"], "Hay viento", "«C'è + sostantivo»."),
              q("Qual è il contrario di «fa freddo»?", ["fa caldo", "nevica", "è nuvoloso"], "fa caldo", "Caldo vs. freddo."),
              q("«È nuvoloso» significa:", ["Está nublado", "Está nevando", "Está despejado"], "Está nublado", "Da «nuvola» (nube).")
            ]
          ),
          sub("v9s2", "Mesi, stagioni e vestiti",
            "Le stagioni sono «la primavera», «l'estate» (femm.), «l'autunno» e «l'inverno». Con mesi e stagioni si usa «in» o «a»: «in estate», «in inverno», «a maggio», «a dicembre».",
            [
              q("Completa: «Vado al mare ___ agosto.»", ["a", "su", "da"], "a", "Con i mesi si usa «a» o «in» («a maggio», «in agosto»)."),
              q("Quale stagione è più fredda?", ["l'inverno", "l'estate", "la primavera"], "l'inverno", "«Inverno» = invierno."),
              q("Se fa molto freddo metti:", ["il cappotto e la sciarpa", "il costume da bagno", "i sandali"], "il cappotto e la sciarpa", "Abrigo y bufanda.")
            ],
            [
              q("«In primavera ci sono molti fiori» parla di:", ["la primavera", "l'autunno", "l'inverno"], "la primavera", "Stagione della fioritura."),
              q("«Gli occhiali da sole» si usano quando:", ["c'è il sole", "nevica di notte", "piove forte"], "c'è il sole", "Anteojos de sol."),
              q("Completa: «Il mio compleanno è ___ ottobre.»", ["in", "per", "con"], "in", "«In ottobre» o «a ottobre» sono entrambi corretti.")
            ]
          )
        ], [
          q("Scegli la frase corretta:", ["In inverno fa freddo e a volte nevica.", "In inverno è freddo e piove neve.", "L'inverno ha molto sole freddo."], "In inverno fa freddo e a volte nevica.", "Combina «in inverno» + «fa freddo» + «nevica»."),
          q("«Prendi l'ombrello» consiglia di portare:", ["el paraguas", "el abrigo", "la valija"], "el paraguas", "Utile quando piove."),
          q("«C'è il sole» significa:", ["Hay sol", "Hace frío", "Hay niebla"], "Hay sol", "Espressione base.")
        ])
      ], [
        q("«Vorrei due etti di prosciutto» equivale a:", ["200 gramos", "2 kilos", "20 gramos"], "200 gramos", "1 etto = 100 g → 2 etti = 200 g."),
        q("Come chiedi el ticket alla cassa?", ["Lo scontrino, per favore.", "Il conto per dormire.", "Quanto costa la porta?"], "Lo scontrino, per favore.", "«Scontrino» = ticket fiscal."),
        q("Come dici «Llueve» in italiano?", ["Piove", "Nevica", "Tira vento"], "Piove", "Verbo «piovere».")
      ]),
      A2: level([
        topic("it-a2-v9-t1", "Fare confronti e preferenze (comparativi)", [
          sub("v9s1", "Comparativi di maggioranza, minoranza e uguaglianza",
            "Usa «più + aggettivo + di» (más que), «meno + aggettivo + di» (menos que) e «tanto… quanto» o «così… come» (tan como). Attenzione agli irregolari: «buono» → «migliore» (o «più buono» nel parlato informale), «bene» → «meglio».",
            [
              q("Completa: «Il treno è ___ veloce dell'autobus.»", ["più", "meglio", "molto"], "più", "Con aggettivi regolari si usa «più… di/del»."),
              q("Scegli il comparativo di «bene» (avverbio):", ["Lei parla italiano meglio di me.", "Lei parla italiano migliore di me.", "Lei parla più bene di me."], "Lei parla italiano meglio di me.", "Con i verbi si usa l'avverbio «meglio»."),
              q("«Meno caro di» significa:", ["menos caro que", "más caro que", "igual de caro"], "menos caro que", "Comparativo di minoranza.")
            ],
            [
              q("Completa: «Questo hotel è ___ comodo quanto l'altro.»", ["tanto", "più", "molto"], "tanto", "«Tanto… quanto» esprime uguaglianza."),
              q("Quando si usa «che» invece di «di» nel confronto?", ["tra due aggettivi o due verbi (è più facile che utile)", "sempre prima di un nome", "solo al passato"], "tra due aggettivi o due verbi (è più facile che utile)", "Regola chiave del comparativo italiano."),
              q("«Peggio» è il comparativo dell'avverbio:", ["male", "bene", "grande"], "male", "«Male» → «peggio».")
            ]
          ),
          sub("v9s2", "Superlativo relativo e assoluto (-issimo)",
            "Il superlativo relativo usa «il / la / i / le più + aggettivo»: «È la piazza più bella della città». Il superlativo assoluto aggiunge «-issimo/-a/-i/-e»: «buonissimo», «velocissimo», «interessantissimo».",
            [
              q("Completa: «Questo gelato è ___!» (molto buono)", ["buonissimo", "più buono di", "il migliore che"], "buonissimo", "Superlativo assoluto con -issimo."),
              q("Come dici «Es el restaurante mejor de la zona»?", ["È il miglior ristorante della zona.", "È più migliore ristorante.", "È molto buono di zona."], "È il miglior ristorante della zona.", "Superlativo relativo con «il miglior»."),
              q("«Un treno velocissimo» significa:", ["un tren rapidísimo", "un tren más lento", "un tren barato"], "un tren rapidísimo", "«Velocissimo» = muy rápido.")
            ],
            [
              q("Completa: «È la strada ___ tranquilla del quartiere.»", ["più", "molto", "troppo"], "più", "Articolo + sostantivo + «più» + aggettivo + «del»."),
              q("«Carissimo» riferito a un prezzo significa:", ["carísimo", "muy barato", "gratis"], "carísimo", "Superlativo assoluto."),
              q("Qual è la forma corretta per spiegare una scelta?", ["Preferisco questo perché è più leggero.", "Preferisco questo perché leggero di.", "Questo più comodo di tutto."], "Preferisco questo perché è più leggero.", "Motiva con «perché» + comparativo.")
            ]
          )
        ], [
          q("Scegli la frase corretta:", ["Il treno è più rapido dell'auto e molto comodo.", "Il treno è meglio rapido di auto.", "Questo caffè è molto buonissimo di quello."], "Il treno è più rapido dell'auto e molto comodo.", "Non si combinano «molto» e «-issimo» insieme."),
          q("Differenza tra «migliore» e «meglio»:", ["«migliore» è aggettivo (un libro migliore); «meglio» è avverbio (cucina meglio)", "Sono identici sempre", "«meglio» si usa solo al plurale"], "«migliore» è aggettivo (un libro migliore); «meglio» è avverbio (cucina meglio)", "Distinzione essenziale."),
          q("«Bellissimo» esprime:", ["superlativo assoluto", "comparativo di minoranza", "dubbio"], "superlativo assoluto", "Intensità massima senza confronto.")
        ]),
        topic("it-a2-v9-t2", "Dal medico e benessere quotidiano", [
          sub("v9s1", "Esprimere sintomi con «Ho mal di…» / «Mi fa male…»",
            "In italiano ci sono due forme naturali: «Ho mal di testa / mal di pancia / mal di gola» (senza articolo!) oppure «Mi fa male la schiena / Mi fanno male i piedi» (con articolo e verbo concorde al singolare o plurale).",
            [
              q("Completa: «Oggi ___ mal di testa.»", ["ho", "sono", "faccio"], "ho", "Si usa «avere mal di + parte del corpo»."),
              q("Con «Mi fanno male…» scegli il sostantivo plurale:", ["le gambe", "la testa", "la gola"], "le gambe", "«Fanno» concorda con il plurale («le gambe»)."),
              q("Come dici «Me duele la espalda»?", ["Mi fa male la schiena.", "Ho male di la schiena.", "Sono mal di schiena."], "Mi fa male la schiena.", "«La schiena» = la espalda.")
            ],
            [
              q("«Ho la febbre e sono stanco» vuol dire:", ["Tengo fiebre y estoy cansado", "Tengo hambre y sed", "Estoy muy contento"], "Tengo fiebre y estoy cansado", "Sintomi comuni."),
              q("«La ricetta medica» è:", ["la receta del médico", "una receta de pasta solamente", "la cuenta del hospital"], "la receta del médico", "Necessaria in farmacia per alcuni medicinali."),
              q("Completa: «Mi fa ___ questo dente.»", ["male", "malo", "malato"], "male", "Espressione fissa: «mi fa male».")
            ]
          ),
          sub("v9s2", "Chiedere un appuntamento e capire le indicazioni",
            "Per prenotare una visita dì «Vorrei fissare un appuntamento». In farmacia o dal medico sentirai «Prenda questa compressa due volte al giorno dopo i pasti» (después de las comidas).",
            [
              q("Che cosa significa «dopo i pasti»?", ["después de las comidas", "antes de dormir", "en ayunas"], "después de las comidas", "«Il pasto» = la comida."),
              q("«Due volte al giorno» vuol dire:", ["dos veces al día", "dos días seguidos", "una vez por semana"], "dos veces al día", "Indica frequenza."),
              q("Come chiedi turno dal medico?", ["Vorrei fissare un appuntamento.", "Vorrei prenotare un tavolo.", "Dov'è la fermata?"], "Vorrei fissare un appuntamento.", "«Fissare / prendere un appuntamento» = sacar turno.")
            ],
            [
              q("«Si riposi per qualche giorno» significa:", ["Descanse unos días", "Camine más rápido", "Vuelva hoy mismo"], "Descanse unos días", "Imperativo cortese con «Lei»."),
              q("«Beva molta acqua» consiglia di:", ["tomar mucha agua", "no tomar nada", "comer poco"], "tomar mucha agua", "Congiuntivo esortativo con «Lei»."),
              q("In farmacia chiedi:", ["Avete qualcosa per il raffreddore?", "Quanto costa il biglietto?", "A che ora parte il treno?"], "Avete qualcosa per il raffreddore?", "«Il raffreddore» = el resfrío.")
            ]
          )
        ], [
          q("Scegli la frase corretta:", ["Ho mal di gola e mi fanno male le orecchie.", "Ho mal di la gola e mi fa male le orecchie.", "Sono mal di gola."], "Ho mal di gola e mi fanno male le orecchie.", "«Ho mal di + nome» e «mi fanno male + plurale»."),
          q("«Prenda una pastiglia prima di dormire» indica:", ["tomar una pastilla antes de dormir", "no dormir hoy", "comprar dos cajas"], "tomar una pastilla antes de dormir", "Indicazione medica."),
          q("«Fissare un appuntamento» si usa per:", ["pedir un turno o cita", "pagar la cuenta", "salir de viaje"], "pedir un turno o cita", "Molto frequente.")
        ])
      ], [
        q("Scegli il comparativo corretto:", ["Lei parla italiano meglio di me.", "Lei parla italiano migliore di me.", "Lei parla più bene di me."], "Lei parla italiano meglio di me.", "Con i verbi si usa «meglio»."),
        q("Completa: «Mi ___ male la schiena.»", ["fa", "fanno", "ha"], "fa", "«La schiena» è singolare → «mi fa male»."),
        q("«Questo gelato è buonissimo» esprime:", ["superlativo assoluto", "comparativo di minoranza", "condizionale"], "superlativo assoluto", "Suffisso -issimo.")
      ]),
      B1: level([
        topic("it-b1-v9-t1", "Esprimere ipotesi e consigli (condizionale)", [
          sub("v9s1", "Condizionale presente per cortesia e consigli",
            "Il condizionale presente (-rei, -resti, -rebbe, -remmo, -reste, -rebbero) esprime richieste gentili («Potrebbe ripetere?») e consigli («Al tuo posto, parlerei con il responsabile»; «Dovresti riposarti»).",
            [
              q("Completa il consiglio: «Al posto tuo, ___ un'altra soluzione.»", ["cercherei", "cerco", "ho cercato"], "cercherei", "Condizionale di «cercare» → «cercherei»."),
              q("Come chiedi con cortesia?", ["Potrebbe aiutarmi, per favore?", "Puoi aiutare adesso!", "Hai potuto aiutare."], "Potrebbe aiutarmi, per favore?", "«Potrebbe» = ¿Podría usted?"),
              q("«Dovresti partire presto» significa:", ["Deberías salir temprano", "Saliste temprano", "Tienes prohibido salir"], "Deberías salir temprano", "«Dovresti» = deberías.")
            ],
            [
              q("Completa: «Ci ___ visitare Firenze in primavera.»", ["piacerebbe", "piace", "è piaciuto"], "piacerebbe", "«Ci piacerebbe» = nos gustaría."),
              q("Condizionale di «essere» alla 3ª persona:", ["Sarebbe fantastico!", "Sarà fantastico!", "È fantastico!"], "Sarebbe fantastico!", "«Sarebbe» = sería."),
              q("Quale verbo esprime un desiderio cortese?", ["Vorremmo", "Vogliamo", "Volevamo"], "Vorremmo", "«Vorremmo prenotare» = quisiéramos reservar.")
            ]
          ),
          sub("v9s2", "Periodo ipotetico della realtà e della possibilità",
            "Per ipotesi reali usa «Se + presente/futuro → presente/futuro»: «Se piove, restiamo a casa». Per ipotesi possibili o immaginarie nel presente usa «Se + congiuntivo imperfetto → condizionale»: «Se avessi più tempo, studierei di più».",
            [
              q("Completa l'ipotesi possibile: «Se avessi più soldi, ___ in Sicilia.»", ["viaggerei", "viaggerò", "viaggio"], "viaggerei", "Se + congiuntivo imperfetto («avessi») → condizionale («viaggerei»)."),
              q("Scegli l'ipotesi reale correcta:", ["Se arriva il treno in orario, ce la facciamo.", "Se arriverebbe il treno, ce la facciamo.", "Se avesse arrivato, andiamo."], "Se arriva il treno in orario, ce la facciamo.", "Ipotesi reale: Se + presente → presente."),
              q("Completa: «Se ___ meno traffico, arriverei in dieci minuti.»", ["ci fosse", "ci sarebbe", "c'è"], "ci fosse", "Dopo «se» ipotetico va il congiuntivo imperfetto («fosse»), mai il condizionale!")
            ],
            [
              q("Errore tipico da evitare dopo «se» ipotetico:", ["usare il condizionale (es. «se avrei»)", "usare il congiuntivo imperfetto", "usare il presente nelle ipotesi reali"], "usare il condizionale (es. «se avrei»)", "Si dice «Se avessi…», non «Se avrei…»."),
              q("Completa: «Se potessimo, ___ subito.»", ["partiremmo", "partiamo", "partiremo"], "partiremmo", "«Potessimo» (congiuntivo imperfetto) + «partiremmo» (condizionale)."),
              q("«Se fai attenzione, non sbagli» esprime:", ["una condizione reale e probabile", "un rimpianto impossibile", "una domanda"], "una condizione reale e probabile", "Se + presente → presente.")
            ]
          )
        ], [
          q("Scegli il periodo ipotetico corretto:", ["Se avessi tempo, cucinerei la pasta fresca.", "Se avrei tempo, cucinerei la pasta fresca.", "Se ho tempo, cucinerei."], "Se avessi tempo, cucinerei la pasta fresca.", "Se + congiuntivo imperfetto + condizionale."),
          q("Per dare un consiglio gentile:", ["Al tuo posto, accetterei l'offerta.", "Accetta subito!", "Hai accettato ieri."], "Al tuo posto, accetterei l'offerta.", "Usa «Al tuo posto» + condizionale."),
          q("«Mi scusi, potrebbe parlare più piano?» serve a:", ["chiedere gentilmente di rallentare", "dare un ordine", "chiudere la chiamata"], "chiedere gentilmente di rallentare", "Cortesia quotidiana.")
        ]),
        topic("it-b1-v9-t2", "Raccontare ricordi: imperfetto e passato prossimo", [
          sub("v9s1", "Sfondo (imperfetto) vs. evento (passato prossimo)",
            "L'imperfetto descrive il contesto, l'età, il meteo o azioni abituali («Ero a Roma, faceva caldo e passeggiavo»). Il passato prossimo indica l'evento puntuale che cambia la scena («All'improvviso ho incontrato Marco»).",
            [
              q("Completa: «Mentre dormivo, ___ il telefono.»", ["ha suonato", "suonava", "suona"], "ha suonato", "Azione puntuale che interrompe il sonno → passato prossimo."),
              q("Completa la descrizione: «Da bambino, ___ sempre al parco.»", ["giocavo", "ho giocato", "giocherò"], "giocavo", "Abitudine ripetuta nel passato → imperfetto."),
              q("Quale tempo descrive il meteo di sfondo?", ["Pioveva forte quando siamo usciti.", "Ha piovuto sempre mentre uscivo ieri.", "Pioverà quando siamo usciti."], "Pioveva forte quando siamo usciti.", "Sfondo («pioveva») + azione («siamo usciti»).")
            ],
            [
              q("Completa: «Nel 2021 ___ a Milano per lavoro.»", ["mi sono trasferito", "mi trasferivo", "mi trasferirò"], "mi sono trasferito", "Evento concluso con data precisa → passato prossimo."),
              q("«Prima lavoravo in centro, ma poi ho cambiato ufficio» oppone:", ["situazione abituale vs. cambiamento puntuale", "due azioni future", "due ipotesi"], "situazione abituale vs. cambiamento puntuale", "Contrasto tipico tra imperfetto e passato prossimo."),
              q("Completa: «Quando ___ giovane, leggevo molti romanzi.»", ["ero", "sono stato", "sarò"], "ero", "Età/stato nel passato → imperfetto.")
            ]
          ),
          sub("v9s2", "Connettivi narrativi per raccontare bene",
            "Organizza la storia con «prima / all'inizio» (al principio), «poi / dopo» (luego), «all'improvviso» (de repente) e «alla fine / per fortuna» (al final / por suerte).",
            [
              q("Che cosa significa «all'improvviso»?", ["de repente", "en primer lugar", "por suerte"], "de repente", "Introduce un giro inaspettato."),
              q("Completa la sequenza: «All'inizio ero nervoso, ___ mi sono rilassato.»", ["poi", "mentre", "prima"], "poi", "«Poi» collega il passo successivo."),
              q("«Per fortuna tutto è andato bene» significa:", ["Por suerte todo salió bien", "Por desgracia llovió", "Al principio dudé"], "Por suerte todo salió bien", "Valutazione positiva finale.")
            ],
            [
              q("Completa: «___ cucinavo, ascoltavo la radio.»", ["Mentre", "Alla fine", "Improvvisamente"], "Mentre", "«Mentre» unisce due azioni simultanee."),
              q("«Purtroppo il treno era già partito» esprime:", ["rammarico (lamentablemente)", "gioia", "un consiglio"], "rammarico (lamentablemente)", "«Purtroppo» = lamentablemente."),
              q("Quale frase chiude il racconto?", ["Alla fine siamo arrivati in orario.", "Prima siamo usciti.", "Mentre camminavamo."], "Alla fine siamo arrivati in orario.", "Conclusione della vicenda.")
            ]
          )
        ], [
          q("Scegli l'opposizione corretta:", ["Faceva freddo quando ho aperto la finestra.", "Ha fatto freddo mentre aprivo.", "Aprivo la finestra una volta alle otto."], "Faceva freddo quando ho aperto la finestra.", "Clima di sfondo + azione puntuale."),
          q("«Da piccolo» richiede di solito:", ["l'imperfetto", "il futuro", "l'imperativo"], "l'imperfetto", "Ricordi e abitudini dell'infanzia."),
          q("«All'improvviso» equivale a:", ["de repente", "siempre", "sin embargo"], "de repente", "Connettivo narrativo.")
        ])
      ], [
        q("Completa l'ipotesi possibile: «Se avessi più tempo, ___ di più.»", ["leggerei", "leggerò", "leggo"], "leggerei", "Se + congiuntivo imperfetto → condizionale."),
        q("«Mentre dormivo, ha suonato il telefono» combina:", ["imperfetto + passato prossimo", "futuro + presente", "presente + imperfetto"], "imperfetto + passato prossimo", "Sfondo + evento puntuale."),
        q("Per dare un consiglio gentile:", ["Al tuo posto, parlerei con lui.", "Parla subito!", "Hai parlato ieri."], "Al tuo posto, parlerei con lui.", "Condizionale di consiglio.")
      ]),
      B2: level([
        topic("it-b2-v9-t1", "Il congiuntivo per opinioni, dubbi e desideri", [
          sub("v9s1", "Congiuntivo presente con verbi di opinione e necessità",
            "In italiano il congiuntivo si usa con opinioni soggettive («Penso che sia giusto», «Credo che abbiano ragione»), dubbi («Dubito che venga»), volontà («Voglio che tu capisca») e forme impersonali («Bisogna che», «È importante che»).",
            [
              q("Completa: «Penso che questa scelta ___ la migliore.»", ["sia", "è", "sarà"], "sia", "Dopo «Penso che» in italiano formale e standard va il congiuntivo («sia»)."),
              q("Scegli il congiuntivo di «avere» per «loro»:", ["Credo che abbiano tempo.", "Credo che hanno tempo.", "Credo che avranno avuto."], "Credo che abbiano tempo.", "«Che abbiano» = congiuntivo presente di avere."),
              q("Completa: «È importante che voi ___ puntuali.»", ["siate", "siete", "sarete"], "siate", "Espressione impersonale + «che» → congiuntivo («siate»).")
            ],
            [
              q("Con «So per certo che…» (certezza) si usa:", ["l'indicativo (ha ragione)", "il congiuntivo sempre", "l'imperativo"], "l'indicativo (ha ragione)", "La certezza oggettiva mantiene l'indicativo."),
              q("Completa: «Spero che tu ___ subito!»", ["guarisca", "guarisci", "guarirai"], "guarisca", "«Spero che» regge il congiuntivo."),
              q("«Sebbene faccia freddo…» significa:", ["Aunque haga frío…", "Porque hace frío…", "Cuando hace frío…"], "Aunque haga frío…", "«Sebbene» / «nonostante» reggono il congiuntivo.")
            ]
          ),
          sub("v9s2", "Congiuntivo imperfetto e connettivi avanzati",
            "Quando il verbo principale è al passato o al condizionale, usa il congiuntivo imperfetto: «Pensavo che fosse chiuso», «Vorrei che venissi». Connettivi B2 con congiuntivo: «affinché» (para que), «purché» (siempre que), «prima che» (antes de que), «senza che» (sin que).",
            [
              q("Completa: «Pensavo che il museo ___ aperto di lunedì.»", ["fosse", "sia", "è"], "fosse", "Principale al passato («Pensavo») → congiuntivo imperfetto («fosse»)."),
              q("Che cosa significa «purché»?", ["a condición de que / siempre que", "a pesar de que", "antes de que"], "a condición de que / siempre que", "Esprime una condizione indispensabile con congiuntivo."),
              q("Completa: «Partiamo prima che ___ a piovere.»", ["cominci", "comincia", "comincerà"], "cominci", "«Prima che» regge il congiuntivo.")
            ],
            [
              q("«Vorrei che parlassero più chiaramente» esprime:", ["un desiderio rivolto a terzi", "un fatto già accaduto", "una certezza"], "un desiderio rivolto a terzi", "«Vorrei che» + congiuntivo imperfetto."),
              q("Scegli il connettivo di finalità equivalente a «perché / in modo che»:", ["affinché", "benché", "dunque"], "affinché", "«Affinché» = para que (registro formale)."),
              q("«Nonostante avesse poco tempo, ha consegnato tutto» usa:", ["congiuntivo imperfetto", "futuro semplice", "passato remoto"], "congiuntivo imperfetto", "«Nonostante» + «avesse».")
            ]
          )
        ], [
          q("Scegli la frase B2 corretta:", ["Credevo che avessero già prenotato, ma non era così.", "Credevo che hanno già prenotato.", "Sebbene è tardi, resto."], "Credevo che avessero già prenotato, ma non era così.", "Concordanza dei tempi al congiuntivo."),
          q("«Purché tu sia d'accordo» significa:", ["Siempre que estés de acuerdo", "Aunque estés de acuerdo", "Antes de que estés de acuerdo"], "Siempre que estés de acuerdo", "Condizione con congiuntivo."),
          q("«Benchè / Sebbene» equivalgono a:", ["aunque", "por lo tanto", "debido a"], "aunque", "Concessive con congiuntivo.")
        ]),
        topic("it-b2-v9-t2", "Argomentazione formale e connettivi avanzati", [
          sub("v9s1", "Causa, effetto e registrazione formale",
            "In presentazioni o testi professionali alterna «poiché / dato che» (ya que / dado que), «grazie a / a causa di» (positivo vs. negativo) e conseguenze con «pertanto / di conseguenza / quindi» (por lo tanto / en consecuencia).",
            [
              q("Completa: «___ il progetto fosse complesso, lo abbiamo chiuso in tempo.»", ["Sebbene", "Pertanto", "Grazie a"], "Sebbene", "Concessione formale con congiuntivo."),
              q("Quale connettivo introduce una conseguenza logica?", ["pertanto / di conseguenza", "poiché", "tuttavia"], "pertanto / di conseguenza", "Equivale a «por consiguiente»."),
              q("«Dato che i costi sono aumentati…» introduce:", ["una causa o premessa", "una sorpresa", "un esempio"], "una causa o premessa", "Sinonimo di «dal momento che».")
            ],
            [
              q("Scegli la frase corretta per una causa negativa:", ["Il treno è in ritardo a causa di un guasto.", "Il treno è in ritardo grazie a un guasto.", "Il treno è in ritardo affinché un guasto."], "Il treno è in ritardo a causa di un guasto.", "«A causa di» per effetti negativi."),
              q("«In particolare / soprattutto» serve a:", ["evidenziare un esempio chiave", "contraddire l'interlocutore", "chiudere un dibattito"], "evidenziare un esempio chiave", "Mette a fuoco un dettaglio."),
              q("Che cosa significa «di conseguenza»?", ["en consecuencia / por lo tanto", "sin embargo", "a pesar de eso"], "en consecuencia / por lo tanto", "Relazione causa-effetto.")
            ]
          ),
          sub("v9s2", "Controbattere e sintetizzare con stile",
            "Per confrontare punti di vista usa «da un lato… dall'altro…» (por un lado… por otro…), «tuttavia / ciononostante» (sin embargo / no obstante) e «invece» (en cambio). Per concludere: «In sintesi / Per concludere».",
            [
              q("Completa: «L'idea è valida; ___, richiede più risorse.»", ["tuttavia", "dunque", "grazie a"], "tuttavia", "«Tuttavia» = sin embargo."),
              q("«Da un lato… dall'altro…» permette di:", ["bilanciare vantaggi e svantaggi", "chiedere un favore", "raccontare l'infanzia"], "bilanciare vantaggi e svantaggi", "Struttura argomentativa."),
              q("Che cosa significa «ciononostante»?", ["a pesar de ello / no obstante", "por ese motivo", "inmediatamente"], "a pesar de ello / no obstante", "Registro scritto ed elegante.")
            ],
            [
              q("«Per quanto riguarda la tempistica…» significa:", ["En lo que respecta a los plazos…", "Gracias al tiempo…", "Antes de terminar…"], "En lo que respecta a los plazos…", "Introduce un nuovo asse della discussione."),
              q("Quale formula conclude un intervento?", ["In sintesi, conviene procedere per fasi.", "All'improvviso abbiamo finito.", "Purché sia presto."], "In sintesi, conviene procedere per fasi.", "Sintesi chiara."),
              q("«Al contrario / Invece» introduce:", ["un'opposizione tra due elementi", "una premessa identica", "una data"], "un'opposizione tra due elementi", "Contrasto diretto.")
            ]
          )
        ], [
          q("Scegli l'opzione coerente:", ["Grazie al lavoro di squadra abbiamo rispettato la scadenza; tuttavia, dobbiamo migliorare i test.", "A causa del lavoro di squadra abbiamo vinto.", "Tuttavia di conseguenza grazie."], "Grazie al lavoro di squadra abbiamo rispettato la scadenza; tuttavia, dobbiamo migliorare i test.", "Uso preciso di grazie a e tuttavia."),
          q("«Pertanto» in italiano formale significa:", ["por lo tanto", "aunque", "mientras"], "por lo tanto", "Connettivo consecutivo."),
          q("«Per quanto riguarda…» corrisponde a:", ["En cuanto a… / Respecto a…", "Sin embargo…", "Por suerte…"], "En cuanto a… / Respecto a…", "Utile in riunioni e saggi.")
        ])
      ], [
        q("Completa: «Non credo che ___ possibile finire entro stasera senza aiuto.»", ["sia", "è", "sarà"], "sia", "Opinione negativa («Non credo che») → congiuntivo («sia»)."),
        q("Quale connettivo equivale a «no obstante»?", ["ciononostante / tuttavia", "pertanto", "dato che"], "ciononostante / tuttavia", "Contrasto formale."),
        q("«Affinché tutti possano partecipare…» esprime:", ["finalidad (para que)", "causa (porque)", "concesión (aunque)"], "finalidad (para que)", "Sempre seguito dal congiuntivo.")
      ])
    }
  };

  window.EXTRA_V9 = {
    fr: {
      vocab: [
        { topic: "Compras", w: "boulangerie", es: "panadería", opts: ["panadería", "farmacia", "estación"], exp: "«Je vais à la boulangerie acheter une baguette»." },
        { topic: "Compras", w: "espèces", es: "efectivo (dinero)", opts: ["efectivo (dinero)", "tarjeta", "recibo"], exp: "«Vous payez en espèces ou par carte ?»." },
        { topic: "Compras", w: "remise", es: "descuento", opts: ["descuento", "impuesto", "bolsa"], exp: "«Il y a une remise de 20 %»." },
        { topic: "Clima", w: "parapluie", es: "paraguas", opts: ["paraguas", "abrigo", "bufanda"], exp: "«Prends un parapluie, il va pleuvoir»." },
        { topic: "Clima", w: "nuageux", es: "nublado", opts: ["nublado", "soleado", "ventoso"], exp: "«Le ciel est nuageux aujourd'hui»." },
        { topic: "Clima", w: "printemps", es: "primavera", opts: ["primavera", "invierno", "otoño"], exp: "Se dice «au printemps»." },
        { topic: "Salud/Emergencias", w: "ordonnance", es: "receta médica", opts: ["receta médica", "turno", "jarabe"], exp: "Se presenta en la farmacia." },
        { topic: "Salud/Emergencias", w: "fièvre", es: "fiebre", opts: ["fiebre", "tos", "cansancio"], exp: "«J'ai de la fièvre depuis hier»." },
        { topic: "Salud/Emergencias", w: "rendez-vous", es: "turno / cita", opts: ["turno / cita", "farmacia", "remedio"], exp: "«Je voudrais prendre rendez-vous»." },
        { topic: "Opiniones", w: "néanmoins", es: "sin embargo / no obstante", opts: ["sin embargo / no obstante", "por lo tanto", "gracias a"], exp: "Conector formal de contraste (B2)." },
        { topic: "Opiniones", w: "en revanche", es: "en cambio", opts: ["en cambio", "además", "primero"], exp: "Sirve para contraponer una ventaja o idea." },
        { topic: "Opiniones", w: "par conséquent", es: "por consiguiente", opts: ["por consiguiente", "aunque", "de repente"], exp: "Conector formal de consecuencia." }
      ],
      grammar: [
        { q: "Je voudrais ___ pain et de l'eau, s'il vous plaît.", opts: ["du", "de la", "des"], ans: "du", exp: "«Pain» es masculino singular → partitivo «du»." },
        { q: "Au ___, il fait souvent doux.", opts: ["printemps", "été", "hiver"], ans: "printemps", exp: "Única estación que usa «au» en lugar de «en»." },
        { q: "Ce train est ___ rapide que le bus.", opts: ["plus", "meilleur", "mieux"], ans: "plus", exp: "Comparativo de adjetivo: «plus + adjetivo + que»." },
        { q: "Elle parle français ___ que l'année dernière.", opts: ["mieux", "meilleur", "plus bon"], ans: "mieux", exp: "El adverbio «bien» pasa a «mieux»." },
        { q: "J'ai mal ___ tête depuis ce matin.", opts: ["à la", "au", "aux"], ans: "à la", exp: "«Tête» es femenino singular → «à la tête»." },
        { q: "Si j'avais plus de temps, je ___ un roman.", opts: ["lirais", "lirai", "lis"], ans: "lirais", exp: "Si + imparfait → conditionnel présent." },
        { q: "Je dormais quand le téléphone ___.", opts: ["a sonné", "sonnait", "sonne"], ans: "a sonné", exp: "Acción puntual que interrumpe → passé composé." },
        { q: "Il faut que tu ___ à l'heure demain.", opts: ["sois", "es", "seras"], ans: "sois", exp: "«Il faut que» exige subjuntivo («sois»)." },
        { q: "Bien qu'il ___ froid, nous sortons marcher.", opts: ["fasse", "fait", "fera"], ans: "fasse", exp: "«Bien que» siempre rige subjuntivo." },
        { q: "___ vos conseils, j'ai réussi l'entretien.", opts: ["Grâce à", "À cause de", "Bien que"], ans: "Grâce à", exp: "Causa con resultado positivo → «grâce à»." }
      ],
      build: [
        { es: "Quisiera pan y agua, por favor", words: ["l'eau,", "du", "Je", "pain", "s'il", "de", "voudrais", "plaît", "et", "vous"], ans: "Je voudrais du pain et de l'eau, s'il vous plaît" },
        { es: "¿Puedo pagar con tarjeta?", words: ["carte ?", "payer", "je", "Est-ce", "par", "peux", "que"], ans: "Est-ce que je peux payer par carte ?" },
        { es: "Hoy hace frío y llueve", words: ["il", "Aujourd'hui,", "pleut", "froid", "et", "fait", "il"], ans: "Aujourd'hui, il fait froid et il pleut" },
        { es: "Este café es mejor que el otro", words: ["que", "est", "Ce", "meilleur", "café", "l'autre"], ans: "Ce café est meilleur que l'autre" },
        { es: "Me duele la espalda desde ayer", words: ["dos", "hier", "au", "mal", "depuis", "J'ai"], ans: "J'ai mal au dos depuis hier" },
        { es: "En tu lugar, saldría más temprano", words: ["tôt", "place,", "plus", "À", "je", "partirais", "ta"], ans: "À ta place, je partirais plus tôt" },
        { es: "Cuando salí, había mucho viento", words: ["suis", "du", "je", "y", "sorti,", "Quand", "avait", "il", "vent"], ans: "Quand je suis sorti, il y avait du vent" },
        { es: "Es necesario que tomemos una decisión hoy", words: ["aujourd'hui", "prenions", "faut", "que", "décision", "nous", "une", "Il"], ans: "Il faut que nous prenions une décision aujourd'hui" },
        { es: "Aunque llueva, iremos al museo", words: ["au", "pleuve,", "irons", "musée", "qu'il", "nous", "Bien"], ans: "Bien qu'il pleuve, nous irons au musée" },
        { es: "Gracias a su ayuda, terminamos a tiempo", words: ["temps", "à", "fini", "aide,", "avons", "son", "nous", "à", "Grâce"], ans: "Grâce à son aide, nous avons fini à temps" }
      ],
      dictation: [
        "Je voudrais du pain et deux croissants, s'il vous plaît.",
        "Est-ce que je peux payer par carte ou en espèces ?",
        "Aujourd'hui il pleut et il y a beaucoup de vent.",
        "Ce restaurant est meilleur et moins cher que l'autre.",
        "J'ai mal à la gorge et un peu de fièvre.",
        "Si j'avais plus de temps, j'irais en France cet été.",
        "Je lisais tranquillement quand le téléphone a sonné.",
        "Bien qu'il soit tard, nous devons finir ce rapport."
      ],
      pron: [
        { w: "boulangerie", es: "panadería", ph: "bu-lan-zhe-RÍ" },
        { w: "parapluie", es: "paraguas", ph: "pa-ra-PLUÍ" },
        { w: "meilleur", es: "mejor", ph: "me-YÉR" },
        { w: "rendez-vous", es: "turno / cita", ph: "ran-de-VÚ" },
        { w: "aujourd'hui", es: "hoy", ph: "o-zhur-DUÍ" },
        { w: "néanmoins", es: "no obstante", ph: "ne-an-MUÉN" }
      ]
    },
    it: {
      vocab: [
        { topic: "Compras", w: "scontrino", es: "ticket / recibo", opts: ["ticket / recibo", "moneda", "bolsa"], exp: "«Mi dà lo scontrino, per favore?»." },
        { topic: "Compras", w: "contanti", es: "efectivo", opts: ["efectivo", "tarjeta", "cambio"], exp: "«Preferisce pagare in contanti o con la carta?»." },
        { topic: "Compras", w: "etto", es: "100 gramos", opts: ["100 gramos", "1 kilo", "medio litro"], exp: "Unidad habitual en fiambrerías y mercados italianos." },
        { topic: "Clima", w: "ombrello", es: "paraguas", opts: ["paraguas", "abrigo", "sombrero"], exp: "«Prendi l'ombrello perché piove»." },
        { topic: "Clima", w: "nuvoloso", es: "nublado", opts: ["nublado", "caluroso", "nevado"], exp: "«Oggi il cielo è nuvoloso»." },
        { topic: "Clima", w: "primavera", es: "primavera", opts: ["primavera", "verano", "invierno"], exp: "«In primavera le giornate si allungano»." },
        { topic: "Salud/Emergencias", w: "ricetta medica", es: "receta médica", opts: ["receta médica", "turno", "dolor"], exp: "Necesaria en la farmacia." },
        { topic: "Salud/Emergencias", w: "raffreddore", es: "resfrío", opts: ["resfrío", "fiebre", "alergia"], exp: "«Ho preso un brutto raffreddore»." },
        { topic: "Salud/Emergencias", w: "appuntamento", es: "turno / cita", opts: ["turno / cita", "análisis", "jarabe"], exp: "«Vorrei fissare un appuntamento»." },
        { topic: "Opiniones", w: "tuttavia", es: "sin embargo", opts: ["sin embargo", "por lo tanto", "debido a"], exp: "Conector de contraste (B2)." },
        { topic: "Opiniones", w: "pertanto", es: "por lo tanto", opts: ["por lo tanto", "aunque", "en cambio"], exp: "Conector formal de consecuencia." },
        { topic: "Opiniones", w: "purché", es: "siempre que / con tal que", opts: ["siempre que / con tal que", "a pesar de que", "antes de que"], exp: "Introduce condición con subjuntivo." }
      ],
      grammar: [
        { q: "Vorrei due ___ di prosciutto, per favore.", opts: ["etti", "litri", "metri"], ans: "etti", exp: "2 etti = 200 gramos." },
        { q: "Oggi ___ molto freddo e nevica.", opts: ["fa", "è", "ha"], ans: "fa", exp: "Con el clima se usa «fa freddo / fa caldo»." },
        { q: "Il treno è ___ veloce dell'autobus.", opts: ["più", "meglio", "molto"], ans: "più", exp: "Comparativo regular: «più + adjetivo + di»." },
        { q: "Lei cucina ___ di tutti.", opts: ["meglio", "migliore", "più bene"], ans: "meglio", exp: "Con un verbo se usa el adverbio «meglio»." },
        { q: "Mi fanno ___ i piedi dopo la camminata.", opts: ["male", "malo", "malati"], ans: "male", exp: "«Mi fanno male + plural»." },
        { q: "Se avessi più tempo, ___ di più.", opts: ["viaggerei", "viaggerò", "viaggio"], ans: "viaggerei", exp: "Se + congiuntivo imperfetto → condizionale." },
        { q: "Mentre guardavo la TV, ___ il campanello.", opts: ["ha suonato", "suonava", "suona"], ans: "ha suonato", exp: "Hecho puntual que interrumpe → passato prossimo." },
        { q: "Penso che questa ___ la scelta migliore.", opts: ["sia", "è", "sarà"], ans: "sia", exp: "«Penso che» lleva congiuntivo («sia»)." },
        { q: "Sebbene ___ tardi, continuiamo il lavoro.", opts: ["sia", "è", "sarà"], ans: "sia", exp: "«Sebbene» siempre exige congiuntivo." },
        { q: "Il volo è in ritardo ___ maltempo.", opts: ["a causa del", "grazie al", "pertanto"], ans: "a causa del", exp: "Efecto negativo → «a causa del»." }
      ],
      build: [
        { es: "Quisiera doscientos gramos de queso, por favor", words: ["formaggio,", "due", "di", "Vorrei", "favore", "etti", "per"], ans: "Vorrei due etti di formaggio, per favore" },
        { es: "¿Puedo pagar con tarjeta?", words: ["carta?", "con", "pagare", "Posso", "la"], ans: "Posso pagare con la carta?" },
        { es: "Hoy hace frío y llueve mucho", words: ["molto", "Oggi", "piove", "freddo", "e", "fa"], ans: "Oggi fa freddo e piove molto" },
        { es: "Este restaurante es mejor que el otro", words: ["dell'altro", "è", "Questo", "migliore", "ristorante"], ans: "Questo ristorante è migliore dell'altro" },
        { es: "Me duele la espalda desde ayer", words: ["schiena", "ieri", "la", "fa", "da", "Mi", "male"], ans: "Mi fa male la schiena da ieri" },
        { es: "En tu lugar, aceptaría la propuesta", words: ["proposta", "tuo", "la", "Al", "accetterei", "posto,"], ans: "Al tuo posto, accetterei la proposta" },
        { es: "Mientras dormía, sonó el teléfono", words: ["suonato", "dormivo,", "telefono", "il", "Mentre", "ha"], ans: "Mentre dormivo, ha suonato il telefono" },
        { es: "Creo que tienen razón", words: ["abbiano", "che", "Credo", "ragione"], ans: "Credo che abbiano ragione" },
        { es: "Aunque haga frío, saldremos a caminar", words: ["usciremo", "freddo,", "Sebbene", "faccia", "camminare", "a"], ans: "Sebbene faccia freddo, usciremo a camminare" },
        { es: "Gracias a tu ayuda terminamos a tiempo", words: ["tempo", "tuo", "in", "finito", "aiuto", "al", "abbiamo", "Grazie"], ans: "Grazie al tuo aiuto abbiamo finito in tempo" }
      ],
      dictation: [
        "Vorrei mezzo chilo di pomodori e lo scontrino, per favore.",
        "Preferisce pagare in contanti o con il bancomat?",
        "Oggi c'è vento e fa piuttosto freddo.",
        "Questo treno è più veloce ed economico dell'aereo.",
        "Ho mal di gola e vorrei qualcosa per il raffreddore.",
        "Se avessimo una settimana libera, andremmo in Toscana.",
        "Da bambino giocavo sempre nel giardino con mio fratello.",
        "Penso che sia importante rispettare la scadenza."
      ],
      pron: [
        { w: "scontrino", es: "ticket", ph: "skon-TRÍ-no" },
        { w: "ombrello", es: "paraguas", ph: "om-BRÉL-lo" },
        { w: "raffreddore", es: "resfrío", ph: "raf-fred-DÓ-re" },
        { w: "appuntamento", es: "turno / cita", ph: "ap-pun-ta-MÉN-to" },
        { w: "abbiano", es: "tengan (subj.)", ph: "ÁB-bia-no" },
        { w: "ciononostante", es: "no obstante", ph: "cho-no-nos-TÁN-te" }
      ]
    }
  };

  window.DICTATION_V9 = {
    fr: [
      { text: "Je voudrais deux cents grammes de fromage, s'il vous plaît.", trans: "Quisiera doscientos gramos de queso, por favor." },
      { text: "Est-ce que je peux payer par carte sans contact ?", trans: "¿Puedo pagar con tarjeta sin contacto?" },
      { text: "N'oublie pas ton parapluie, il va pleuvoir cet après-midi.", trans: "No te olvides el paraguas, va a llover esta tarde." },
      { text: "Ce quartier est plus calme et moins cher que le centre.", trans: "Este barrio es más tranquilo y más barato que el centro." },
      { text: "J'ai mal à la gorge depuis deux jours.", trans: "Me duele la garganta desde hace dos días." },
      { text: "Si j'avais le temps, j'apprendrais aussi l'italien.", trans: "Si tuviera tiempo, también aprendería italiano." },
      { text: "Pendant que nous dînions, quelqu'un a frappé à la porte.", trans: "Mientras cenábamos, alguien golpeó la puerta." },
      { text: "Bien qu'il soit tard, nous devons envoyer ce message.", trans: "Aunque sea tarde, tenemos que enviar este mensaje." }
    ],
    it: [
      { text: "Vorrei due etti di prosciutto e una bottiglia d'acqua.", trans: "Quisiera doscientos gramos de jamón y una botella de agua." },
      { text: "Posso pagare con il bancomat o preferite in contanti?", trans: "¿Puedo pagar con débito o prefieren en efectivo?" },
      { text: "Prendi il cappotto perché oggi tira vento forte.", trans: "Agarrá el abrigo porque hoy hay viento fuerte." },
      { text: "Questo percorso è molto più comodo dell'altro.", trans: "Este recorrido es mucho más cómodo que el otro." },
      { text: "Mi fa male la schiena da ieri sera.", trans: "Me duele la espalda desde anoche." },
      { text: "Se potessi scegliere, vivrei vicino al mare.", trans: "Si pudiera elegir, viviría cerca del mar." },
      { text: "Mentre tornavo a casa, ho incontrato un vecchio amico.", trans: "Mientras volvía a casa, me encontré con un viejo amigo." },
      { text: "Credo che sia necessario confermare l'appuntamento.", trans: "Creo que es necesario confirmar el turno." }
    ]
  };
})();
