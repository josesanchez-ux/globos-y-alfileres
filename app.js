/* Globos y Alfileres — Interactive Logic, Live 3:00 Timer & Direct Music Deck */

const MODULES = [
  {
    id: 'm1',
    num: 'Módulo 1',
    title: 'Fundamentos y Contexto Metodológico',
    duration: '25 min',
    level: 'Media',
    objective: 'Identificar y explicar las 4 conversaciones limitantes que aborda la dinámica y el rol del entrenamiento complementario.',
    simple: 'Cuando un equipo trabaja en piloto automático, asume que sus creencias sobre cómo se hacen las cosas son la única verdad posible. En lugar de confiar y acelerar su creación, operan desde la sospecha mutua y la postergación ("siempre hay más tiempo"). Este módulo prepara al facilitador para golpear exactamente ese punto ciego.',
    concepts: [
      ['Verdades preconcebidas / Carriles', 'Supuestos no cuestionados desde los cuales los participantes interpretan la realidad y justifican su inacción.'],
      ['Ritmo de creación', 'Velocidad y determinación con la que el equipo asume sus metas, frenada por la falsa idea de tener tiempo ilimitado.'],
      ['Desconfianza aprendida', 'Patrón donde se asume que para cuidar lo propio es necesario vigilar o sabotear al otro.'],
      ['Entrenamiento complementario', 'Espacio vivencial a la medida del equipo que reemplaza la caída de confianza tradicional antes de Capítulo 2.'],
    ],
    steps: [
      'Calibrar la conversación real del equipo (ej. atrapados en la razón, dinero solo mediante juntas, ritmo lento).',
      'Abrir con preguntas de quiebre: "¿Cuántas veces vivimos sin saber cuál es el motor que nos direcciona? ¿Cuántas veces operamos en automático?".',
      'Desafiar la idea de que su manera habitual de relacionarse y crear es la única opción disponible.',
    ],
    errors: [
      ['Explicar intelectualmente el ejercicio antes de vivirlo.', 'No adelantar qué simboliza el globo ni qué pasará con el alfiler. Mantener la intriga intacta.'],
      ['Usar un discurso genérico desconectado del equipo.', 'Traer las observaciones reales que el equipo ha mostrado rumbo a Capítulo 2.'],
    ],
    summary: [
      'Reemplaza la caída de confianza para confrontar patrones reales del equipo.',
      'Aborda desconfianza, dilación del tiempo, ruido externo y reactividad.',
      'El contexto hace notar que operan en piloto automático sobre carriles viejos.',
      'El facilitador calibra el discurso con la conducta observada en el grupo.',
      'La intriga previa es indispensable para que la reacción sea genuina.',
    ],
  },
  {
    id: 'm2',
    num: 'Módulo 2',
    title: 'Preparación y Montaje Simbólico',
    duration: '35 min',
    level: 'Media-Alta',
    objective: 'Ejecutar con rigor metodológico el anclaje emocional (línea de vida) y la entrega secuencial de materiales.',
    simple: 'Para que un globo deje de ser látex y represente la vida real, el facilitador guía una conexión profunda con la historia del participante. Si se conduce con presencia, el participante depositará allí sus compromisos y relaciones más queridas.',
    concepts: [
      ['Línea de vida', 'Narrativa guiada desde la concepción (campeones desde el origen), niñez, adolescencia y adultez presente.'],
      ['Declaración escrita', 'Registro en un papel pequeño de lo que el participante está comprometido a crear y sus relaciones esenciales.'],
      ['Aliento de vida', 'Acto físico de inflar el globo transfiriéndole simbólicamente la energía y el compromiso de sostener lo declarado.'],
      ['Parámetro visual', 'El facilitador infla su propio globo a la vista del grupo para regular el tamaño y evitar explosiones prematuras.'],
    ],
    steps: [
      'Conducir la línea de vida con música suave: concepción, niñez, adolescencia y momento presente.',
      'Entregar papelitos pequeños y pedirles escribir qué están comprometidos a crear y qué relaciones son importantes (futuro imposible).',
      'Pedir que enrollen el papelito y lo introduzcan dentro del globo desinflado.',
      'Inflar el globo con su "aliento de vida" mientras el facilitador infla el suyo como referencia visual.',
      'Indicar que amarren el globo y cierren los ojos nuevamente.',
      'Confrontar verbalmente: "La vida no es color de rosa; la vida es como es y siempre llegan circunstancias difíciles y golpes imprevistos".',
      'Indicar: "Pon tu mano en posición de recibir" y depositar un alfiler en la palma de cada participante.',
      'Pedirles que respiren profundo y abran los ojos.',
    ],
    errors: [
      ['Dejar que inflen los globos sin referencia visual.', 'Inflar siempre un globo modelo frente a la sala para evitar roturas antes de tiempo.'],
      ['Explicar para qué sirve el alfiler.', 'Entregar el alfiler en silencio; su interpretación debe nacer 100% de cada participante.'],
    ],
    summary: [
      'La línea de vida conecta al participante con su origen y condición de campeón.',
      'Los compromisos y relaciones clave se escriben y se sellan dentro del globo.',
      'El globo del facilitador funciona como parámetro de tamaño seguro.',
      'Con ojos cerrados se confronta la realidad de las circunstancias difíciles.',
      'El alfiler se entrega en posición de recibir bajo música suave.',
    ],
  },
  {
    id: 'm3',
    num: 'Módulo 3',
    title: 'El Quiebre — Los 3 Minutos de Caos',
    duration: '20 min',
    level: 'Alta',
    objective: 'Emitir la consigna única neutra y ejecutar el cambio musical violento, observando sin intervenir durante 180 segundos.',
    simple: 'El corazón del ejercicio depende de la ambigüedad. Si dices "cuiden su globo", lo conviertes en un juego defensivo. El quiebre real ocurre cuando solo dices: "Vas a tener 3 minutos" y disparas un cambio abrupto de música.',
    concepts: [
      ['Consigna única neutra', 'La frase estricta: "Vas a tener 3 minutos", sin añadir ninguna orden de cuidar, defender ni reventar.'],
      ['Ruptura de ritmo auditivo', 'Transición violenta e instantánea de música suave/introspectiva a una pista intensa y caótica.'],
      ['Emergencia de patrones', 'Conductas espontáneas: ataque destructivo ("tengo que joder al otro"), aislamiento defensivo o parálisis.'],
    ],
    steps: [
      'Ubicarse en un punto con visión panorámica total del salón.',
      'Mirar al grupo con firmeza y pronunciar exclusivamente: "Vas a tener 3 minutos".',
      'Disparar de inmediato el cambio abrupto hacia la pista musical intensa/violenta.',
      'Observar en silencio durante 180 segundos exactos: quién ataca, quién huye solo, quién se sienta y si alguien coopera.',
      'Cortar la música y detener la sala al segundo 180 exacto.',
    ],
    errors: [
      ['Añadir frases como "¡Cuiden su globo!" si el grupo duda.', 'Sostener el silencio absoluto. Incluso la parálisis es oro puro para el debrief.'],
      ['Extender el tiempo por encima de los 3 minutos.', 'Usar el cronómetro de sala y cortar exactamente en 00:00.'],
    ],
    summary: [
      'La única frase autorizada es: "Vas a tener 3 minutos".',
      'Está prohibido ordenar cuidar el globo o atacar a otros.',
      'El cambio de música debe ser violento y simultáneo al cierre de la frase.',
      'Durante 3 minutos el facilitador observa y registra conductas sin dirigir.',
      'El cierre se ejecuta exactamente al cumplirse los 180 segundos.',
    ],
  },
  {
    id: 'm4',
    num: 'Módulo 4',
    title: 'El Debrief y la Confrontación de Resultados',
    duration: '40 min',
    level: 'Avanzada',
    objective: 'Conducir la secuencia de preguntas metodológicas para vincular la reacción en sala con la vida real, el tiempo y el equipo.',
    simple: 'El verdadero entrenamiento ocurre cuando se apaga la música. Aquí el facilitador confronta al equipo con hechos observables: nadie les ordenó destruir el globo de nadie, sin embargo muchos corrieron a reventar los sueños del compañero.',
    concepts: [
      ['Escucha ontológica', 'Distinguir desde qué conversación interna escuchó y actuó el participante ante una circunstancia neutra.'],
      ['Destrucción inconsciente', 'Reventar el "futuro imposible", los sueños y las relaciones del compañero por pura reactividad.'],
      ['Fragilidad del tiempo', 'Hoy supieron que tenían 3 minutos exactos; en la vida real nadie sabe cuánto tiempo le queda.'],
    ],
    steps: [
      'Contener el salón en silencio y preguntar: "¿Cuál fue la instrucción que les di?".',
      'Confrontar el hecho: "Solo dije: tienes 3 minutos. ¿Quién les ordenó atacar o joder al otro?".',
      'Indagar la escucha: "¿Qué escuchas en tu cabeza cuando la vida te pone una circunstancia o te cambia el ritmo de golpe?".',
      'Conectar con el símbolo: "¿Qué tenías en tus manos? ¿Qué escribiste dentro de ese globo?".',
      'Cerrar con la fragilidad del tiempo: "Hoy supiste que eran 3 minutos, pero en tu vida real no sabes cuánto tiempo vas a tener. ¿Qué estás creando hoy?".',
    ],
    errors: [
      ['Regañar al equipo desde el juicio moral.', 'Formular preguntas limpias basadas en hechos observables para que asuman responsabilidad.'],
      ['Cerrar sin conectar con el trabajo en equipo.', 'Llevar la conclusión a cómo construir una relación de equipo genuina rumbo a Capítulo 2.'],
    ],
    summary: [
      'El debrief comienza verificando la instrucción literal dada.',
      'Expone la brecha entre la consigna neutra y la interpretación reactiva.',
      'Recuerda que cada globo roto contenía relaciones y compromisos reales.',
      'Contrasta los 3 minutos conocidos con la incertidumbre del tiempo real.',
      'Cierra eligiendo una conversación consciente de equipo y cuidado mutuo.',
    ],
  },
];

const MUSIC_TRACKS = [
  {
    id: 'hd1',
    phase: 'Fase 1 • HD 320 kbps Directo (3:07)',
    badge: 'badge-emerald',
    title: 'Erik Satie — Gymnopédie No. 1 (HD Completo)',
    audioSrc: './audio/fase1-suave-gymnopedie.mp3',
    isFullHd: true,
    appleEmbed: 'https://embed.music.apple.com/us/album/nuvole-bianche/1440718502?i=1440718584',
    appleUrl: './audio/fase1-suave-gymnopedie.mp3',
    spotifyUrl: 'https://open.spotify.com/search/Erik%20Satie%20Gymnopedie%20No%201',
    cue: '3:07 completos • Sin cortes ni anuncios',
    note: 'Piano HD 320 kbps alojado directo en esta página. Clic en reproducir y suena al instante para toda la línea de vida.',
  },
  {
    id: 'hd2',
    phase: 'Fase 2 • Quiebre HD 320 kbps (3:15)',
    badge: 'badge-crimson',
    title: 'Action — Quiebre Intenso (HD Completo)',
    audioSrc: './audio/fase2-quiebre-action.mp3',
    isFullHd: true,
    appleEmbed: 'https://embed.music.apple.com/us/album/molossus/339335217?i=339335330',
    appleUrl: './audio/fase2-quiebre-action.mp3',
    spotifyUrl: 'https://open.spotify.com/search/Hans%20Zimmer%20Molossus',
    cue: '3:15 completos • Cubre los 3:00 sin cortes',
    note: 'Pista intensa HD 320 kbps alojada directo en esta página. Clic y suena de inmediato sin cortes ni suscripción.',
  },
  {
    id: 'hd3',
    phase: 'Fase 2 • Quiebre Alt. HD (320 kbps)',
    badge: 'badge-crimson',
    title: 'Prelude & Action — Impacto Cinematográfico (HD)',
    audioSrc: './audio/fase2-quiebre-prelude-action.mp3',
    isFullHd: true,
    appleEmbed: 'https://embed.music.apple.com/us/album/heart-of-courage/1781877502?i=1781877505',
    appleUrl: './audio/fase2-quiebre-prelude-action.mp3',
    spotifyUrl: 'https://open.spotify.com/search/Two%20Steps%20From%20Hell%20Heart%20of%20Courage',
    cue: 'Loop HD 320 kbps • Impacto inmediato',
    note: 'Alternativa cinematográfica HD 320 kbps alojada directo en la landing con reproducción instantánea.',
  },
  {
    id: 't1',
    phase: 'Fase 1 • Suave / Línea de Vida',
    badge: 'badge-emerald',
    title: 'Ludovico Einaudi — Nuvole Bianche',
    audioSrc: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0b/1e/a5/0b1ea5fb-9bd9-3695-9b04-791c99de975d/mzaf_10126848900834615297.plus.aac.p.m4a',
    appleEmbed: 'https://embed.music.apple.com/us/album/nuvole-bianche/1440718502?i=1440718584',
    appleUrl: 'https://music.apple.com/us/album/nuvole-bianche/1440718502?i=1440718584',
    spotifyUrl: 'https://open.spotify.com/search/Ludovico%20Einaudi%20Nuvole%20Bianche',
    cue: 'Usar desde 0:00',
    note: 'Piano emotivo e introspectivo. Ideal para recorrer la línea de vida (concepción, niñez, adultez), escribir compromisos y entregar el alfiler con ojos cerrados.',
  },
  {
    id: 't2',
    phase: 'Fase 1 • Solemne / Tensión Suave',
    badge: 'badge-emerald',
    title: 'Hans Zimmer — Time (Inception OST)',
    audioSrc: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/1d/a4/e01da4a2-a75f-7ebf-9971-3d49e17efc57/mzaf_10500078769097048384.plus.aac.p.m4a',
    appleEmbed: 'https://embed.music.apple.com/us/album/time/380349905?i=380350246',
    appleUrl: 'https://music.apple.com/us/album/time/380349905?i=380350246',
    spotifyUrl: 'https://open.spotify.com/search/Hans%20Zimmer%20Time%20Inception',
    cue: 'Usar entre 0:00 y 2:10',
    note: 'Construye solemnidad y peso emocional mientras inflan el globo con su "aliento de vida" y confrontas que la vida no es color de rosa.',
  },
  {
    id: 't3',
    phase: 'Fase 2 • Quiebre Violento (3:00)',
    badge: 'badge-crimson',
    title: 'Hans Zimmer & J. N. Howard — Molossus',
    audioSrc: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/92/72/f8/9272f873-1981-7bbc-6ffb-cd9d80395d36/mzaf_17662468393164174259.plus.aac.p.m4a',
    appleEmbed: 'https://embed.music.apple.com/us/album/molossus/339335217?i=339335330',
    appleUrl: 'https://music.apple.com/us/album/molossus/339335217?i=339335330',
    spotifyUrl: 'https://open.spotify.com/search/Hans%20Zimmer%20Molossus',
    cue: 'Disparar en 0:00 (Impacto inmediato)',
    note: 'Percusión agresiva y ritmo frenético instantáneo. Perfecta para disparar en el milisegundo exacto tras decir "Vas a tener 3 minutos".',
  },
  {
    id: 't4',
    phase: 'Fase 2 • Caos Industrial (3:00)',
    badge: 'badge-crimson',
    title: 'Junkie XL — Brothers in Arms (Mad Max)',
    audioSrc: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/68/89/3468897a-5b02-5779-3e4c-f4280d7cbf1f/mzaf_7053927198605704346.plus.aac.p.m4a',
    appleEmbed: 'https://embed.music.apple.com/us/album/brothers-in-arms-extended-version/1454326279?i=1454326485',
    appleUrl: 'https://music.apple.com/us/album/brothers-in-arms-extended-version/1454326279?i=1454326485',
    spotifyUrl: 'https://open.spotify.com/search/Junkie%20XL%20Brothers%20in%20Arms',
    cue: 'Disparar en 0:20 o 0:00',
    note: 'Tambores violentos de altísima urgencia. Genera sensación inmediata de caos y acelera la reacción del sistema nervioso en sala.',
  },
  {
    id: 't5',
    phase: 'Fase 2 • Urgencia Épica (3:00)',
    badge: 'badge-crimson',
    title: 'Two Steps From Hell — Heart of Courage',
    audioSrc: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/76/d9/3776d9cc-d4bd-d81e-5c5b-9f9952075f88/mzaf_9918348816061619891.plus.aac.p.m4a',
    appleEmbed: 'https://embed.music.apple.com/us/album/heart-of-courage/1781877502?i=1781877505',
    appleUrl: 'https://music.apple.com/us/album/heart-of-courage/1781877502?i=1781877505',
    spotifyUrl: 'https://open.spotify.com/search/Two%20Steps%20From%20Hell%20Heart%20of%20Courage',
    cue: 'Disparar en 0:00',
    note: 'Ruptura de tempo contundente y épica, excelente alternativa si deseas máxima intensidad sin estética oscura.',
  },
];

const QUIZZES = [
  {
    id: 'q1',
    tag: 'Diagnóstico',
    question: '¿Cuál es el propósito central de "Globos y alfileres" frente a la caída de confianza tradicional?',
    options: [
      'Medir la rapidez física y reflejos del equipo en sala.',
      'Confrontar patrones automáticos, desconfianza, ritmo de creación y sentido de urgencia.',
      'Generar una competencia individual para premiar al último globo intacto.',
    ],
    correct: 1,
    feedback: 'Correcto: rompe carriles preconcebidos, confronta la desconfianza y evidencia cómo operan ante el tiempo y las circunstancias.',
  },
  {
    id: 'q2',
    tag: 'Módulo 2 • Mecánica',
    question: '¿Por qué el facilitador infla su propio globo a la vista de todos?',
    options: [
      'Para competir luego en los 3 minutos.',
      'Para mostrar cómo amarrar un globo rápido.',
      'Para dar un parámetro visual de tamaño seguro y evitar explosiones prematuras.',
    ],
    correct: 2,
    feedback: 'Exacto: el globo del facilitador regula el tamaño para que nadie reviente su globo antes del ejercicio.',
  },
  {
    id: 'q3',
    tag: 'Módulo 3 • El Quiebre',
    question: '¿Cuál es la única instrucción verbal autorizada justo antes del cambio abrupto de música?',
    options: [
      '"Vas a tener 3 minutos."',
      '"Tienen 3 minutos para cuidar su globo a toda costa."',
      '"En sus marcas, listos, protejan sus sueños durante 3 minutos."',
    ],
    correct: 0,
    feedback: 'Correcto: no se debe decir "cuiden su globo" ni ordenar atacar. Solo "Vas a tener 3 minutos".',
  },
  {
    id: 'q4',
    tag: 'Módulo 4 • Debrief',
    question: '¿Qué simboliza el contraste de los 3 minutos en el cierre reflexivo?',
    options: [
      'Que las reuniones de equipo deben durar exactamente 3 minutos.',
      'Que hoy supieron cuánto tiempo tenían, pero en la vida real no sabes cuánto tiempo te queda para crear lo importante.',
      'Que en 3 minutos es imposible coordinar a un grupo.',
    ],
    correct: 1,
    feedback: 'Exacto: confronta la ilusión de tener tiempo infinito y despierta sentido de urgencia real.',
  },
];

const FLASHCARDS = [
  ['Aliento de vida', 'Acto físico de inflar el globo transfiriéndole simbólicamente la energía y el compromiso de sostener lo declarado.'],
  ['El Alfiler', 'Circunstancias difíciles e imprevistas de la vida ("putazos"). No es una orden de ataque, sino una condición recibida.'],
  ['Consigna Única', '"Vas a tener 3 minutos". Frase estrictamente neutra para observar qué proyecta el participante ante la presión.'],
  ['Línea de vida', 'Narrativa previa al globo desde la concepción (campeones desde el origen), niñez, adolescencia y adultez.'],
  ['Fragilidad del tiempo', 'En el ejercicio sabes que tienes 3 minutos; en la vida real no sabes cuánto tiempo te queda para honrar lo importante.'],
  ['Destrucción inconsciente', 'Reventar el globo del compañero (sus sueños y futuro imposible) desde la creencia de "tengo que joder al otro".'],
];

const SCENARIOS = [
  {
    id: 's1',
    title: 'Escenario 1: Parálisis total en sala',
    prompt: 'Pronuncias "Vas a tener 3 minutos" y disparas la música violenta. Pasan 45 segundos y nadie se mueve; varios se miran confundidos. ¿Qué haces?',
    options: [
      { text: 'Tomas el micrófono y dices: "¡Recuerden que tienen un alfiler y un globo, actúen!".', ok: false, note: 'Rompe el experimento: si diriges su acción pierdes la evidencia real de su pasividad.' },
      { text: 'Te mantienes en silencio absoluto, sostienes la mirada y dejas correr los 3 minutos observando.', ok: true, note: 'Correcto: la parálisis es un patrón sumamente confrontable en el debrief.' },
      { text: 'Cortas la música al minuto y repites la explicación.', ok: false, note: 'Interrumpir antes del minuto 3 invalida el marco temporal.' },
    ],
  },
  {
    id: 's2',
    title: 'Escenario 2: El atacante orgulloso',
    prompt: 'Al terminar los 3 minutos, un participante que reventó 6 globos sonríe y dice: "Gané, fui el más rápido". ¿Cómo conduces la confrontación?',
    options: [
      { text: 'Le señalas frente a todos que actuó de manera egoísta e incorrecta.', ok: false, note: 'El juicio moral lo pone a la defensiva y bloquea el aprendizaje.' },
      { text: 'Preguntas: "¿Cuál fue la instrucción? ¿Quién dijo que había un ganador? ¿Qué había dentro de los 6 globos que reventaste?".', ok: true, note: 'Correcto: las preguntas limpias devuelven la responsabilidad y le permiten verse destruyendo sueños de su equipo.' },
      { text: 'Lo felicitas por su iniciativa y pasas al siguiente participante.', ok: false, note: 'Valida la creencia limitante de destruir al otro para ganar.' },
    ],
  },
];

const CHECKLIST_ITEMS = [
  'Papelitos pequeños cortados uniformemente (1 por participante + repuestos)',
  'Bolígrafos o marcadores suficientes para todo el salón',
  'Globos desinflados (1 por participante + 20% extra)',
  'Globo propio del facilitador listo como parámetro visual',
  'Alfileres contados y revisados para entrega segura en mano',
  'Pista 1 cargada: música suave / introspectiva',
  'Pista 2 cargada: música abrupta / violenta lista para disparo inmediato',
  'Salón despejado de sillas u obstáculos físicos',
  'Cronómetro de 3:00 minutos listo en consola',
  'Alineación previa del staff para no dar indicaciones extra',
];

const RUBRIC_CRITERIA = [
  { id: 'r1', name: 'Alineación del Contexto', levels: ['Explica teoría general sin conectar con el grupo.', 'Conecta con la desconfianza y el ritmo de creación.', 'Provoca quiebre inmediato con línea de vida y casos del equipo.'] },
  { id: 'r2', name: 'Rigor en Mecánica y Consigna', levels: ['Añade palabras extra o insinúa cuidar/atacar.', 'Emite "Vas a tener 3 minutos" y cambia la música.', 'Controla parámetro visual, seguridad, silencio 180s y corte exacto.'] },
  { id: 'r3', name: 'Conducción del Debrief', levels: ['Emite juicios morales o regaña al grupo.', 'Formula las 4 preguntas clave del debrief.', 'Desmonta justificaciones logrando compromiso consciente de equipo.'] },
];

const STUDY_PLAN = [
  { id: 'd1', m: '24 Horas', t: 'Recuperación Activa Pura', d: 'Sin mirar el manual, escribe los 8 pasos mecánicos y la consigna exacta. Compara y corrige.' },
  { id: 'd3', m: 'Día 3', t: 'Autoexplicación de Neutralidad', d: 'Graba un audio explicando por qué está prohibido decir "cuiden su globo" antes del cambio musical.' },
  { id: 'd7', m: 'Día 7', t: 'Práctica Intercalada', d: 'Redacta 2 repreguntas ontológicas para cada perfil: atacante, defensor aislado y paralizado.' },
  { id: 'd21', m: 'Día 21', t: 'Simulacro con Música Directa', d: 'Ejecuta el cronómetro 3:00 en vivo disparando la transición musical y la primera pregunta del debrief.' },
  { id: 'd30', m: 'Día 30', t: 'Transferencia y Sala Lima', d: 'Completa la rúbrica de autoevaluación y verifica el checklist físico antes de facilitar.' },
];

const FAQS = [
  ['¿Por qué reemplazar la caída de confianza tradicional por Globos y alfileres?', 'Porque los formatos tradicionales ya son conocidos y previsibles. Globos y alfileres rompe el piloto automático y expone en vivo la desconfianza, el manejo del tiempo y el individualismo reactivo.'],
  ['¿Qué pasa si a alguien se le revienta el globo al inflarlo?', 'Se le entrega inmediatamente un globo de repuesto, vuelve a meter su papelito y toma como parámetro visual el tamaño del globo del facilitador.'],
  ['¿El ejercicio fomenta la agresividad?', 'No. El facilitador jamás ordena atacar ni reventar nada. Precisamente cuando alguien ataca por iniciativa propia, el debrief evidencia cómo la mente reactiva interpreta que debe destruir al otro para sobrevivir.'],
  ['¿Cuándo se aplica en el proceso formativo?', 'Como entrenamiento complementario para equipos que culminaron su primer fin de semana (Capítulo 1) y se preparan para su segundo fin de semana (Capítulo 2).'],
];

const HD_AUDIO_CALM = './audio/fase1-suave-gymnopedie.mp3';
const HD_AUDIO_BREAK = './audio/fase2-quiebre-action.mp3';
const HD_AUDIO_BREAK_ALT = './audio/fase2-quiebre-prelude-action.mp3';

// ---- State ----
let activeModuleId = 'm1';
let activeTrackId = 'hd1';
let secondsLeft = 180;
let timerInterval = null;
let playbackMode = 'loop'; // 'loop' | 'playlist'
let playlistQueue = ['hd1', 'hd2', 'hd3'];
let queueIndex = 0;
const liveAudio = document.getElementById('hdAudioPlayer');
liveAudio.src = HD_AUDIO_CALM;
liveAudio.loop = true;

const loadStore = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch { return {}; } };
const saveStore = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let checkedItems = loadStore('gya_chk_v1');
let rubricScores = loadStore('gya_rub_v1');
let planDone = loadStore('gya_plan_v1');
let quizAnswers = {};
let scenarioAnswers = {};

// ---- Tabs & Theme ----
function switchTab(tabId) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.pill[data-tab]').forEach((b) => b.classList.remove('active'));
  document.getElementById(`tab-${tabId}`)?.classList.add('active');
  document.querySelector(`.pill[data-tab="${tabId}"]`)?.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.pill[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.goto));
});

const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  themeBtn.textContent = next === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
});

// ---- Direct HD 320kbps MP3 Studio Audio Controls (Zero Interruptions) ----
const hdNowPlaying = document.getElementById('hdNowPlaying');

function stopRealAudio() {
  liveAudio.pause();
  liveAudio.currentTime = 0;
}

function playRealAudio(src, label, volume = 0.9) {
  liveAudio.pause();
  liveAudio.src = src;
  liveAudio.currentTime = 0;
  liveAudio.volume = volume;
  if (hdNowPlaying) hdNowPlaying.textContent = `🎧 Reproduciendo HD 320 kbps: ${label}`;
  liveAudio.play().catch(() => {});
}

// ---- 3:00 Timer ----
const timerDisplay = document.getElementById('timerDisplay');
const timerBadge = document.getElementById('timerPhaseBadge');

function renderTimer() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');
  timerDisplay.textContent = `${m}:${s}`;
  timerDisplay.classList.toggle('urgent', secondsLeft <= 30 && timerInterval !== null);
}

function launchBreakWithTrack(src, label) {
  if (secondsLeft <= 0) secondsLeft = 180;
  if (timerInterval) clearInterval(timerInterval);
  timerBadge.textContent = 'EN VIVO: Quiebre 3:00 HD • Observar en Silencio';
  playRealAudio(src, label, 1.0);
  renderTimer();
  timerInterval = setInterval(() => {
    secondsLeft -= 1;
    renderTimer();
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      stopRealAudio();
      timerBadge.textContent = 'TIEMPO CUMPLIDO (00:00) • Silencio Total e Iniciar Debrief';
      if (hdNowPlaying) hdNowPlaying.textContent = '🔇 Tiempo cumplido (00:00) — Silencio total para Debrief';
    }
  }, 1000);
}

document.getElementById('playCalmRealBtn').addEventListener('click', () => {
  timerBadge.textContent = 'Fase 1: Música Suave HD (Gymnopédie No. 1 • 3:07)';
  playRealAudio(HD_AUDIO_CALM, 'Erik Satie — Gymnopédie No. 1 (320 kbps HD)', 0.78);
});

document.getElementById('startBreakBtn').addEventListener('click', () => {
  launchBreakWithTrack(HD_AUDIO_BREAK, 'Action — Quiebre Intenso (3:15 • 320 kbps HD)');
});

document.getElementById('playAltBreakBtn').addEventListener('click', () => {
  launchBreakWithTrack(HD_AUDIO_BREAK_ALT, 'Prelude & Action — Quiebre Cinematográfico (320 kbps HD)');
});

document.getElementById('customAudioInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const blobUrl = URL.createObjectURL(file);
  timerBadge.textContent = `Pista local HD cargada: ${file.name}`;
  playRealAudio(blobUrl, `${file.name} (Archivo local HD)`, 0.95);
});

document.getElementById('pauseTimerBtn').addEventListener('click', () => {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  liveAudio.pause();
  timerBadge.textContent = 'Cronómetro en pausa';
});

document.getElementById('resetTimerBtn').addEventListener('click', () => {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  stopRealAudio();
  secondsLeft = 180;
  timerBadge.textContent = 'Fase: Música Suave HD (320 kbps)';
  if (hdNowPlaying) hdNowPlaying.textContent = '🎧 Reproductor HD 320 kbps listo (sin cortes ni anuncios)';
  renderTimer();
});

document.getElementById('stopAudioBtn').addEventListener('click', () => {
  stopRealAudio();
  if (hdNowPlaying) hdNowPlaying.textContent = '🔇 Audio detenido';
});

document.getElementById('copyConsignaBtn').addEventListener('click', (e) => {
  navigator.clipboard?.writeText('Vas a tener 3 minutos.');
  e.target.textContent = '✓ Copiada';
  setTimeout(() => { e.target.textContent = '📋 Copiar consigna'; }, 1800);
});

// ---- Render Music Deck (Inline Direct Audio + Loop / Continuous Playlist Hands-Free Mode) ----
function pauseAllCardAudios(exceptId = null) {
  document.querySelectorAll('audio.card-audio').forEach((a) => {
    if (a.dataset.audioId !== exceptId) {
      a.pause();
    }
  });
}

function setPlaybackMode(mode) {
  playbackMode = mode;
  liveAudio.loop = mode === 'loop';
  document.querySelectorAll('audio.card-audio').forEach((a) => {
    a.loop = mode === 'loop';
  });
  document.getElementById('modeLoopBtn')?.classList.toggle('active', mode === 'loop');
  document.getElementById('modePlaylistBtn')?.classList.toggle('active', mode === 'playlist');
  const statusEl = document.getElementById('playbackModeStatus');
  if (statusEl) {
    statusEl.textContent = mode === 'loop'
      ? 'Modo activo: 🔁 Repetición infinita (ideal para estar al frente)'
      : 'Modo activo: 📜 Lista continua automática (pasa sola a la siguiente pista y repite la lista)';
  }
}

function playNextInQueue() {
  if (playbackMode !== 'playlist' || playlistQueue.length === 0) return;
  queueIndex = (queueIndex + 1) % playlistQueue.length;
  const nextId = playlistQueue[queueIndex];
  selectTrack(nextId, true);
}

liveAudio.addEventListener('ended', () => {
  if (playbackMode === 'playlist') {
    playNextInQueue();
  }
});

function renderQueueBar() {
  const bar = document.getElementById('playlistQueueBar');
  if (!bar) return;
  if (playlistQueue.length === 0) {
    bar.innerHTML = '<span>Tu lista de sala está vacía. Haz clic en <strong>+ Lista</strong> en cualquier pista.</span>';
    return;
  }
  bar.innerHTML = `<strong>Cola de sala (${playlistQueue.length}):</strong> ` + playlistQueue.map((id, idx) => {
    const t = MUSIC_TRACKS.find((x) => x.id === id);
    if (!t) return '';
    return `
      <span class="queue-chip ${id === activeTrackId ? 'playing' : ''}">
        ${idx + 1}. ${t.title.split('—')[0].trim()}
        <button type="button" data-rm-q="${idx}" title="Quitar de la lista">×</button>
      </span>
    `;
  }).join('');
  bar.querySelectorAll('[data-rm-q]').forEach((b) => {
    b.addEventListener('click', () => {
      playlistQueue.splice(Number(b.dataset.rmQ), 1);
      if (queueIndex >= playlistQueue.length) queueIndex = 0;
      renderQueueBar();
    });
  });
}

function selectTrack(id, playNow = false) {
  activeTrackId = id;
  const t = MUSIC_TRACKS.find((x) => x.id === id) || MUSIC_TRACKS[0];
  const qIdx = playlistQueue.indexOf(id);
  if (qIdx !== -1) queueIndex = qIdx;

  document.getElementById('activeTrackPhase').textContent = t.phase;
  document.getElementById('activeTrackTitle').textContent = t.title;
  document.getElementById('activeTrackNote').textContent = `${t.cue} — ${t.note}`;
  document.getElementById('musicPlayer').src = t.appleEmbed;
  document.getElementById('activeTrackLinks').innerHTML = t.isFullHd
    ? `
      <a class="track-link" href="${t.audioSrc}" download>⬇ Descargar MP3 HD 320 kbps</a>
      <a class="track-link" href="${t.spotifyUrl}" target="_blank" rel="noopener noreferrer">🎧 Abrir en Spotify</a>
    `
    : `
      <a class="track-link" href="${t.appleUrl}" target="_blank" rel="noopener noreferrer">🍎 Abrir en Apple Music</a>
      <a class="track-link" href="${t.spotifyUrl}" target="_blank" rel="noopener noreferrer">🎧 Abrir en Spotify</a>
    `;
  if (playNow && t.audioSrc) {
    pauseAllCardAudios();
    liveAudio.loop = playbackMode === 'loop';
    playRealAudio(t.audioSrc, t.title, 0.92);
  }
  renderQueueBar();
  renderMusicCatalog();
}

function renderMusicCatalog() {
  const wrap = document.getElementById('musicCatalog');
  wrap.innerHTML = MUSIC_TRACKS.map((t) => `
    <div class="card track-card ${t.id === activeTrackId ? 'selected' : ''}" data-track="${t.id}">
      <span class="badge ${t.badge}">${t.phase}</span>
      <h3>${t.title}</h3>
      <p>${t.note}</p>
      <div style="font-size:0.78rem; color:var(--amber); font-weight:700;">⏱ ${t.cue}</div>
      <audio
        class="card-audio"
        data-audio-id="${t.id}"
        controls
        preload="none"
        ${playbackMode === 'loop' ? 'loop' : ''}
        src="${t.audioSrc}"
        onclick="event.stopPropagation()"
      ></audio>
      <div class="player-links" style="margin-top:auto;">
        <button type="button" class="mini-btn" style="background:var(--accent); color:#fff; border-color:var(--accent);" data-play-track="${t.id}">▶ Consola + Bucle</button>
        <button type="button" class="mini-btn" data-add-q="${t.id}">+ Lista</button>
        ${t.isFullHd
          ? `<a class="track-link" href="${t.audioSrc}" download onclick="event.stopPropagation()">⬇ MP3 HD</a>`
          : `<a class="track-link" href="${t.appleUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">🍎 Apple</a>`
        }
        <a class="track-link" href="${t.spotifyUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">🎧 Spotify</a>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('audio.card-audio').forEach((audioEl) => {
    audioEl.addEventListener('play', () => {
      stopRealAudio();
      pauseAllCardAudios(audioEl.dataset.audioId);
      audioEl.loop = playbackMode === 'loop';
    });
    audioEl.addEventListener('ended', () => {
      if (playbackMode === 'playlist') {
        playNextInQueue();
      }
    });
  });

  wrap.querySelectorAll('[data-play-track]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectTrack(btn.dataset.playTrack, true);
    });
  });

  wrap.querySelectorAll('[data-add-q]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.addQ;
      if (!playlistQueue.includes(id)) {
        playlistQueue.push(id);
        renderQueueBar();
      }
      btn.textContent = '✓ En lista';
      setTimeout(() => { btn.textContent = '+ Lista'; }, 1200);
    });
  });
}

document.getElementById('modeLoopBtn')?.addEventListener('click', () => setPlaybackMode('loop'));
document.getElementById('modePlaylistBtn')?.addEventListener('click', () => setPlaybackMode('playlist'));
document.getElementById('playQueueBtn')?.addEventListener('click', () => {
  setPlaybackMode('playlist');
  if (playlistQueue.length === 0) playlistQueue = ['hd1', 'hd2', 'hd3'];
  queueIndex = 0;
  selectTrack(playlistQueue[0], true);
});
document.getElementById('stopAllCatalogBtn')?.addEventListener('click', () => {
  stopRealAudio();
  pauseAllCardAudios();
  if (hdNowPlaying) hdNowPlaying.textContent = '🔇 Toda la música detenida';
});

// ---- Render Landing Route & FAQs ----
function renderLandingExtras() {
  document.getElementById('landingRouteCards').innerHTML = MODULES.map((m, i) => `
    <div class="card">
      <span class="badge badge-amber">Paso 0${i + 1} • ${m.duration}</span>
      <h3>${m.title}</h3>
      <p>${m.objective}</p>
      <button type="button" class="mini-btn" style="margin-top:auto;" data-open-mod="${m.id}">Ver módulo →</button>
    </div>
  `).join('');
  document.querySelectorAll('[data-open-mod]').forEach((b) => {
    b.addEventListener('click', () => {
      activeModuleId = b.dataset.openMod;
      renderManual();
      switchTab('manual');
    });
  });

  const faqWrap = document.getElementById('faqList');
  faqWrap.innerHTML = FAQS.map(([q, a], idx) => `
    <div class="faq-item">
      <button type="button" class="faq-btn" data-faq="${idx}">
        <span>${q}</span><span>${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-body" style="display:${idx === 0 ? 'block' : 'none'}">${a}</div>
    </div>
  `).join('');
  faqWrap.querySelectorAll('[data-faq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const open = body.style.display === 'block';
      body.style.display = open ? 'none' : 'block';
      btn.lastElementChild.textContent = open ? '+' : '−';
    });
  });
}

// ---- Render Manual ----
function renderManual() {
  const sel = document.getElementById('moduleSelector');
  sel.innerHTML = MODULES.map((m) => `
    <button type="button" class="card mod-btn ${m.id === activeModuleId ? 'active' : ''}" data-mod="${m.id}">
      <span class="badge badge-amber">${m.num} • ${m.duration}</span>
      <strong style="color:var(--text); font-size:0.93rem;">${m.title}</strong>
      <span style="font-size:0.78rem; color:var(--text-subtle);">Dificultad: ${m.level}</span>
    </button>
  `).join('');
  sel.querySelectorAll('[data-mod]').forEach((b) => {
    b.addEventListener('click', () => { activeModuleId = b.dataset.mod; renderManual(); });
  });

  const m = MODULES.find((x) => x.id === activeModuleId) || MODULES[0];
  document.getElementById('moduleDetail').innerHTML = `
    <div>
      <div class="badge-row">
        <span class="badge badge-crimson">${m.num}</span>
        <span class="badge badge-emerald">${m.duration}</span>
        <span class="badge badge-amber">Dificultad: ${m.level}</span>
      </div>
      <h2 style="margin:0 0 0.65rem;">${m.title}</h2>
      <div class="callout emerald"><strong>Objetivo medible:</strong> ${m.objective}</div>
    </div>
    <div><h3>Explicación en lenguaje simple</h3><p>${m.simple}</p></div>
    <div>
      <h3>Conceptos clave</h3>
      <div class="grid-2" style="margin-top:0.6rem;">
        ${m.concepts.map(([t, d]) => `<div class="callout amber"><strong style="display:block; margin-bottom:0.2rem;">${t}</strong>${d}</div>`).join('')}
      </div>
    </div>
    <div>
      <h3>Procedimiento paso a paso</h3>
      <ol class="clean-list" style="margin-top:0.5rem;">${m.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    </div>
    <div>
      <h3>Errores frecuentes y cómo evitarlos</h3>
      <div class="grid-2" style="margin-top:0.6rem;">
        ${m.errors.map(([e, f]) => `<div class="callout"><strong style="display:block; margin-bottom:0.2rem;">Error: ${e}</strong>Cómo evitarlo: ${f}</div>`).join('')}
      </div>
    </div>
    <div class="callout emerald">
      <strong style="display:block; margin-bottom:0.4rem;">Resumen accionable (5 puntos clave)</strong>
      <ol class="clean-list">${m.summary.map((s) => `<li>${s}</li>`).join('')}</ol>
    </div>
  `;
}

// ---- Render Checklist ----
function renderChecklist() {
  const doneCount = CHECKLIST_ITEMS.filter((_, i) => checkedItems[i]).length;
  document.getElementById('checklistCount').textContent = `${doneCount}/${CHECKLIST_ITEMS.length}`;
  const wrap = document.getElementById('checklistWrap');
  wrap.innerHTML = CHECKLIST_ITEMS.map((item, i) => `
    <label class="check-item ${checkedItems[i] ? 'done' : ''}">
      <input type="checkbox" data-chk="${i}" ${checkedItems[i] ? 'checked' : ''} />
      <span>${item}</span>
    </label>
  `).join('');
  wrap.querySelectorAll('[data-chk]').forEach((inp) => {
    inp.addEventListener('change', () => {
      checkedItems[inp.dataset.chk] = inp.checked;
      saveStore('gya_chk_v1', checkedItems);
      renderChecklist();
    });
  });
}
document.getElementById('clearChecklistBtn').addEventListener('click', () => {
  checkedItems = {};
  saveStore('gya_chk_v1', checkedItems);
  renderChecklist();
});

// ---- Render Quizzes, Flashcards, Scenarios, Rubric, Plan ----
function renderQuizzes() {
  const score = QUIZZES.filter((q) => quizAnswers[q.id] === q.correct).length;
  document.getElementById('quizScore').textContent = `${score}/${QUIZZES.length}`;
  const wrap = document.getElementById('quizContainer');
  wrap.innerHTML = QUIZZES.map((q) => {
    const sel = quizAnswers[q.id];
    const ans = sel !== undefined;
    return `
      <div class="card">
        <span class="badge badge-amber">${q.tag}</span>
        <strong>${q.question}</strong>
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          ${q.options.map((op, i) => {
            let c = 'quiz-opt';
            if (ans && i === q.correct) c += ' correct';
            else if (ans && i === sel) c += ' wrong';
            return `<button type="button" class="${c}" data-q="${q.id}" data-i="${i}">${op}</button>`;
          }).join('')}
        </div>
        ${ans ? `<div class="callout ${sel === q.correct ? 'emerald' : ''}">${q.feedback}</div>` : ''}
      </div>
    `;
  }).join('');
  wrap.querySelectorAll('[data-q]').forEach((b) => {
    b.addEventListener('click', () => {
      quizAnswers[b.dataset.q] = Number(b.dataset.i);
      renderQuizzes();
    });
  });
}

function renderFlashcards() {
  const wrap = document.getElementById('flashcardsContainer');
  wrap.innerHTML = FLASHCARDS.map(([front, back], i) => `
    <button type="button" class="flashcard" data-fc="${i}">
      <span class="badge badge-crimson">Concepto</span>
      <strong style="font-size:1.05rem;">${front}</strong>
      <span style="font-size:0.76rem; color:var(--text-subtle);">Clic para voltear</span>
    </button>
  `).join('');
  wrap.querySelectorAll('[data-fc]').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.fc);
      const flipped = card.classList.toggle('flipped');
      card.innerHTML = `
        <span class="badge ${flipped ? 'badge-emerald' : 'badge-crimson'}">${flipped ? 'Definición' : 'Concepto'}</span>
        <div style="font-size:${flipped ? '0.9rem' : '1.05rem'}; font-weight:${flipped ? '500' : '800'};">${flipped ? FLASHCARDS[idx][1] : FLASHCARDS[idx][0]}</div>
        <span style="font-size:0.76rem; color:var(--text-subtle);">Clic para voltear</span>
      `;
    });
  });
}

function renderScenarios() {
  const wrap = document.getElementById('scenariosContainer');
  wrap.innerHTML = SCENARIOS.map((sc) => {
    const ch = scenarioAnswers[sc.id];
    return `
      <div class="card">
        <h3>${sc.title}</h3>
        <p>${sc.prompt}</p>
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          ${sc.options.map((op, i) => {
            let c = 'quiz-opt';
            if (ch === i) c += op.ok ? ' correct' : ' wrong';
            return `<button type="button" class="${c}" data-sc="${sc.id}" data-i="${i}">${op.text}</button>`;
          }).join('')}
        </div>
        ${ch !== undefined ? `<div class="callout ${sc.options[ch].ok ? 'emerald' : ''}">${sc.options[ch].note}</div>` : ''}
      </div>
    `;
  }).join('');
  wrap.querySelectorAll('[data-sc]').forEach((b) => {
    b.addEventListener('click', () => {
      scenarioAnswers[b.dataset.sc] = Number(b.dataset.i);
      renderScenarios();
    });
  });
}

function renderRubric() {
  const total = Object.values(rubricScores).reduce((a, b) => a + Number(b || 0), 0);
  const lvl = total >= 8 ? 'Nivel Maestro' : total >= 5 ? 'Nivel Competente' : 'En Entrenamiento';
  document.getElementById('rubricSummary').textContent = `${total}/9 pts • ${lvl}`;
  const wrap = document.getElementById('rubricContainer');
  const labels = ['1 • Principiante', '2 • Competente', '3 • Maestro'];
  wrap.innerHTML = RUBRIC_CRITERIA.map((c) => `
    <div style="padding-bottom:0.85rem; border-bottom:1px solid var(--border);">
      <strong style="display:block; margin-bottom:0.45rem;">${c.name}</strong>
      <div class="grid-3">
        ${c.levels.map((txt, i) => `
          <button type="button" class="quiz-opt ${rubricScores[c.id] === i + 1 ? 'correct' : ''}" data-rub="${c.id}" data-val="${i + 1}">
            <strong style="display:block; font-size:0.78rem; margin-bottom:0.2rem;">${labels[i]}</strong>
            <span style="font-size:0.84rem; color:var(--text-muted);">${txt}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');
  wrap.querySelectorAll('[data-rub]').forEach((b) => {
    b.addEventListener('click', () => {
      rubricScores[b.dataset.rub] = Number(b.dataset.val);
      saveStore('gya_rub_v1', rubricScores);
      renderRubric();
    });
  });
}

function renderStudyPlan() {
  const wrap = document.getElementById('studyPlanContainer');
  wrap.innerHTML = STUDY_PLAN.map((s) => `
    <div class="card" style="${planDone[s.id] ? 'border-color:var(--emerald); background:var(--emerald-soft);' : ''}">
      <div class="row-between">
        <span class="badge badge-amber">📅 ${s.m}</span>
        <input type="checkbox" data-plan="${s.id}" ${planDone[s.id] ? 'checked' : ''} aria-label="Completar ${s.m}" />
      </div>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
    </div>
  `).join('');
  wrap.querySelectorAll('[data-plan]').forEach((inp) => {
    inp.addEventListener('change', () => {
      planDone[inp.dataset.plan] = inp.checked;
      saveStore('gya_plan_v1', planDone);
      renderStudyPlan();
    });
  });
}

// Init
renderLandingExtras();
renderManual();
selectTrack('hd1', false);
setPlaybackMode('loop');
renderChecklist();
renderQuizzes();
renderFlashcards();
renderScenarios();
renderRubric();
renderStudyPlan();
renderTimer();
