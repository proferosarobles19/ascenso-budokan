/**
 * Banco de preguntas oficial basado en "PREGUNTAS DE CONOCIMIENTO GENERAL BUDOKAN"
 * organizado por rango/cinturón a alcanzar y nivel de dificultad.
 */

window.BELT_LEVELS = [
  {
    id: 'amarillo',
    name: 'Cinturón Amarillo',
    subtitle: 'Blancos → Amarillos',
    difficulty: 'Nivel 1 · Principiante',
    beltColor: '#FACC15',
    beltAccent: '#CA8A04',
    textColor: '#1F2937',
    timePerQuestion: 30,
    lives: 3,
    multiplier: 1,
    questionCount: 9,
    description: 'Conceptos fundamentales del Dojo, vocabulario japonés básico y orígenes del Karate.'
  },
  {
    id: 'naranja',
    name: 'Cinturón Naranja',
    subtitle: 'Amarillos → Naranjas',
    difficulty: 'Nivel 2 · Básico',
    beltColor: '#F97316',
    beltAccent: '#C2410C',
    textColor: '#FFFFFF',
    timePerQuestion: 25,
    lives: 3,
    multiplier: 1.5,
    questionCount: 10,
    description: 'Estilo Shotokan, Maestro Gichin Funakoshi, simbología, Budokan y repaso inicial.'
  },
  {
    id: 'verde_morado',
    name: 'Cinturón Verde / Morado',
    subtitle: 'Naranjas → Verdes y Morados',
    difficulty: 'Nivel 3 · Intermedio',
    beltColor: '#16A34A',
    beltSecondary: '#7E22CE',
    beltAccent: '#15803D',
    textColor: '#FFFFFF',
    timePerQuestion: 22,
    lives: 3,
    multiplier: 2,
    questionCount: 11,
    description: 'Código Bushido, las 3 K, estilos principales, maestros de Funakoshi y katas Heian.'
  },
  {
    id: 'chocolate',
    name: 'Cinturón Chocolate',
    subtitle: 'Morados → Chocolates',
    difficulty: 'Nivel 4 · Avanzado',
    beltColor: '#78350F',
    beltAccent: '#451A03',
    textColor: '#FFFFFF',
    timePerQuestion: 18,
    lives: 3,
    multiplier: 2.5,
    questionCount: 12,
    description: 'Las 20 Máximas del Maestro Funakoshi (Niju Kun), fechas históricas y dominio avanzado.'
  },
  {
    id: 'shodan',
    name: 'Cinturón Negro (Shodan)',
    subtitle: 'Chocolates → Shodan',
    difficulty: 'Nivel 5 · Maestro',
    beltColor: '#111827',
    beltAccent: '#F5B82E',
    textColor: '#F5B82E',
    timePerQuestion: 15,
    lives: 2,
    multiplier: 3,
    questionCount: 14,
    description: 'Historia mundial del Karate, Karate en Panamá, filosofía Shodan y reto integral.'
  }
];

window.QUESTION_BANK = {
  // =========================================================================
  // NIVEL 1: BLANCOS -> AMARILLOS (Preguntas 1 a 9 del PDF)
  // =========================================================================
  amarillo: [
    {
      tag: 'Fundamentos',
      question: '¿Qué significa KARATE DO?',
      options: [
        'Camino de la mano vacía',
        'Camino de la espada fuerte',
        'Arte del golpe rápido',
        'Defensa del guerrero antiguo'
      ],
      correctIndex: 0,
      explanation: 'Kara (vacía), Te (mano) y Do (camino): "Camino de la mano vacía".'
    },
    {
      tag: 'Dojo',
      question: '¿Cómo se llama el lugar donde se practica Karate?',
      options: ['Dojo', 'Tatami', 'Katana', 'Kiai'],
      correctIndex: 0,
      explanation: 'Dojo significa literalmente "lugar del camino", el espacio sagrado de entrenamiento.'
    },
    {
      tag: 'Jerarquía',
      question: '¿Cómo se le llama al maestro que enseña Karate?',
      options: ['Sensei', 'Sempai', 'Kohai', 'Shihan-dai'],
      correctIndex: 0,
      explanation: 'Sensei significa "el que nació antes" o maestro que guía el camino.'
    },
    {
      tag: 'Jerarquía',
      question: '¿Cómo se le llama al asistente del Sensei?',
      options: ['Sempai', 'Tatami', 'Obi', 'Kumite'],
      correctIndex: 0,
      explanation: 'Sempai es el estudiante avanzado o asistente que apoya al Sensei y guía a los más nuevos.'
    },
    {
      tag: 'Dojo',
      question: '¿Cómo se le llama al piso del Dojo de Karate?',
      options: ['Tatami', 'Tamiza', 'Karategui', 'Dojo'],
      correctIndex: 0,
      explanation: 'El Tatami es la superficie o colchoneta tradicional sobre la que entrenamos en el Dojo.'
    },
    {
      tag: 'Indumentaria',
      question: '¿Cómo se le llama a la vestimenta del karateca?',
      options: ['Karategui', 'Kimono de gala', 'Obi', 'Hakama'],
      correctIndex: 0,
      explanation: 'Karategui (o Gi) es el uniforme tradicional blanco utilizado para practicar Karate.'
    },
    {
      tag: 'Indumentaria',
      question: '¿Cómo se le dice al CINTURÓN en japonés?',
      options: ['Obi', 'Rei', 'Kihon', 'Kata'],
      correctIndex: 0,
      explanation: 'Obi es el cinturón que sujeta el Karategui y representa el nivel de progreso del estudiante.'
    },
    {
      tag: 'Historia',
      question: '¿Dónde nació el Karate?',
      options: [
        'En la isla de Okinawa – Japón',
        'En la ciudad de Tokio – Japón',
        'En Pekín – China',
        'En Seúl – Corea'
      ],
      correctIndex: 0,
      explanation: 'El Karate nació en la isla de Okinawa, Japón, antes de difundirse por todo el mundo.'
    },
    {
      tag: 'Identidad',
      question: '¿Cuál es el nombre del dojo al que perteneces?',
      options: [
        'Budokan Panamá',
        'Okinawa Kai Panamá',
        'Shuri-Te Dojo',
        'Bushido Central'
      ],
      correctIndex: 0,
      explanation: '¡Orgullosamente Karate-Do Budokan Panamá!'
    }
  ],

  // =========================================================================
  // NIVEL 2: AMARILLOS -> NARANJAS (Preguntas 10 a 16 del PDF + refuerzo)
  // =========================================================================
  naranja: [
    {
      tag: 'Dojo',
      question: '¿Cómo se le llama a la pared principal del Dojo?',
      options: ['Tamiza', 'Tatami', 'Kumite', 'Karategui'],
      correctIndex: 0,
      explanation: 'En la guía Budokan se llama Tamiza (también conocida como Kamiza o Shomen), donde se saluda al iniciar y terminar la clase.'
    },
    {
      tag: 'Historia',
      question: '¿Cómo se llama el creador del estilo de karate Shotokan?',
      options: [
        'Maestro Gichin Funakoshi',
        'Maestro Jigoro Kano',
        'Maestro Morihei Ueshiba',
        'Maestro Chojun Miyagi'
      ],
      correctIndex: 0,
      explanation: 'El Maestro Gichin Funakoshi (Guishin Funakoshi) es considerado el padre del Karate moderno y creador del estilo Shotokan.'
    },
    {
      tag: 'Estilo',
      question: '¿Cómo se llama el estilo de karate que practicamos?',
      options: ['Shotokan', 'Goju Ryu', 'Kyokushin', 'Taekwondo'],
      correctIndex: 0,
      explanation: 'Practicamos el estilo Shotokan, caracterizado por posiciones firmes, técnicas potentes y desplazamientos lineales.'
    },
    {
      tag: 'Filosofía',
      question: '¿Qué significa "KARATE NI SENTE NASHI"?',
      options: [
        'Karate no tiene primer ataque',
        'Karate siempre ataca primero',
        'Karate es fuerza sin descanso',
        'Karate se entrena en silencio'
      ],
      correctIndex: 0,
      explanation: 'Es uno de los principios más importantes del Maestro Funakoshi: el Karate es un arte de defensa, nunca de agresión.'
    },
    {
      tag: 'Estilo',
      question: '¿Qué significa SHOTOKAN?',
      options: [
        'Casa del Pequeño / Casa de Shoto (Pino)',
        'Escuela del Dragón Rojo',
        'Templo de la Espada',
        'Camino del Tigre Veloz'
      ],
      correctIndex: 0,
      explanation: 'En la guía del dojo aparece como "Casa del Pequeño"; tradicionalmente Shoto (seudónimo de Funakoshi, "olas de pino") + Kan ("casa/salón").'
    },
    {
      tag: 'Simbología',
      question: '¿Cuál es el símbolo del SHOTOKAN?',
      options: [
        'Un tigre encerrado en un círculo',
        'Un dragón sobre una montaña',
        'Dos espadas cruzadas',
        'Un águila dorada en vuelo'
      ],
      correctIndex: 0,
      explanation: 'El tigre encerrado en un círculo (Tora no Maki) simboliza la fuerza controlada por la disciplina y la armonía.'
    },
    {
      tag: 'Identidad',
      question: '¿Qué significa BUDOKAN?',
      options: [
        'Casa del Guerrero',
        'Camino de la Mano Vacía',
        'Piso de Entrenamiento',
        'Espíritu del Maestro'
      ],
      correctIndex: 0,
      explanation: 'Budokan significa "Casa del Guerrero" (o Salón de las Artes Marciales).'
    },
    {
      tag: 'Repaso',
      question: '¿Qué significan las palabras OBI y KARATEGUI respectivamente?',
      options: [
        'Cinturón y vestimenta del karateca',
        'Piso del dojo y pared principal',
        'Maestro y asistente del maestro',
        'Saludo y combate libre'
      ],
      correctIndex: 0,
      explanation: 'Obi es el cinturón y Karategui es la vestimenta blanca del karateca.'
    },
    {
      tag: 'Repaso',
      question: '¿En qué lugar geográfico nació el Karate?',
      options: [
        'En la isla de Okinawa, Japón',
        'En la isla de Hokkaido, Japón',
        'En Kioto, Japón',
        'En Osaka, Japón'
      ],
      correctIndex: 0,
      explanation: 'Okinawa, en el archipiélago de Ryukyu (Japón), es la cuna del Karate.'
    },
    {
      tag: 'Etiqueta',
      question: 'En el Dojo, ¿quién asiste al Sensei durante la enseñanza?',
      options: ['El Sempai', 'El Tatami', 'El Bushido', 'El Kihon'],
      correctIndex: 0,
      explanation: 'El Sempai es el asistente del Sensei y ejemplo para los estudiantes de menor grado.'
    }
  ],

  // =========================================================================
  // NIVEL 3: VERDES Y MORADOS (Preguntas 17 a 22 del PDF + Katas Heian)
  // =========================================================================
  verde_morado: [
    {
      tag: 'Bushido',
      question: '¿Qué significa BUSHIDO?',
      options: [
        'El Camino del Guerrero',
        'La Casa del Guerrero',
        'El Camino de la Mano Vacía',
        'El Arte de la Defensa'
      ],
      correctIndex: 0,
      explanation: 'Bushido significa "El Camino del Guerrero", el código ético tradicional japonés.'
    },
    {
      tag: 'Bushido',
      question: '¿Cuáles son los 7 Principios del Código Bushido?',
      options: [
        'Justicia, Respeto, Valor, Honor, Compasión, Honestidad y Lealtad',
        'Fuerza, Velocidad, Equilibrio, Técnica, Potencia, Agilidad y Coraje',
        'Respeto, Silencio, Fuerza, Victoria, Orgullo, Disciplina y Calma',
        'Justicia, Paciencia, Poder, Humildad, Combate, Honor y Fe'
      ],
      correctIndex: 0,
      explanation: 'Las 7 virtudes del Bushido: Justicia (Gi), Respeto (Rei), Valor (Yu), Honor (Meiyo), Compasión (Jin), Honestidad (Makoto) y Lealtad (Chugi).'
    },
    {
      tag: 'Pilares',
      question: '¿Cuáles son las 3 K fundamentales del Karate?',
      options: [
        'Kihon, Kata y Kumite',
        'Karate, Kiai y Kimono',
        'Kamae, Kokutsu y Kiba',
        'Kihon, Kiai y Kohai'
      ],
      correctIndex: 0,
      explanation: 'Las 3 K son: Kihon (técnica básica), Kata (formas preestablecidas) y Kumite (combate).'
    },
    {
      tag: 'Estilos',
      question: '¿Cuáles son los 4 estilos principales de Karate?',
      options: [
        'Shotokan, Shito Ryu, Goju Ryu y Wado Ryu',
        'Shotokan, Judo, Aikido y Kendo',
        'Shotokan, Taekwondo, Kung Fu y Muay Thai',
        'Shotokan, Shito Ryu, Tang Soo Do y Hapkido'
      ],
      correctIndex: 0,
      explanation: 'Los 4 grandes estilos reconocidos del Karate japonés son Shotokan, Shito Ryu, Goju Ryu y Wado Ryu.'
    },
    {
      tag: 'Historia',
      question: '¿Cuáles son los nombres de los dos maestros principales que tuvo el Sensei Funakoshi?',
      options: [
        'El Maestro Asato y el Maestro Itosu',
        'El Maestro Miyagi y el Maestro Mabuni',
        'El Maestro Kano y el Maestro Otsuka',
        'El Maestro Nakayama y el Maestro Nishiyama'
      ],
      correctIndex: 0,
      explanation: 'Gichin Funakoshi se formó bajo la tutela del Maestro Yasutsune (Anko) Asato y el Maestro Anko Itosu.'
    },
    {
      tag: 'Katas',
      question: 'En Shotokan, ¿cuántos pasos (movimientos) tiene el kata HEIAN SHODAN?',
      options: ['21 pasos', '15 pasos', '27 pasos', '32 pasos'],
      correctIndex: 0,
      explanation: 'Heian Shodan tiene 21 movimientos y es el primer kata de la serie Heian ("Mente en Paz").'
    },
    {
      tag: 'Katas',
      question: '¿Cuántos pasos (movimientos) tiene el kata HEIAN NIDAN?',
      options: ['26 pasos', '20 pasos', '18 pasos', '30 pasos'],
      correctIndex: 0,
      explanation: 'Heian Nidan cuenta con 26 movimientos e introduce técnicas como Haiwan-uke y Yoko-geri keage.'
    },
    {
      tag: 'Katas',
      question: '¿Cuántos pasos (movimientos) tiene el kata HEIAN SANDAN?',
      options: ['20 pasos', '26 pasos', '23 pasos', '29 pasos'],
      correctIndex: 0,
      explanation: 'Heian Sandan tiene 20 movimientos y trabaja especialmente la postura Kiba-dachi y los bloqueos dobles.'
    },
    {
      tag: 'Katas',
      question: '¿Cuántos pasos (movimientos) tiene el kata HEIAN YONDAN?',
      options: ['27 pasos', '21 pasos', '20 pasos', '35 pasos'],
      correctIndex: 0,
      explanation: 'Heian Yondan tiene 27 movimientos e incorpora patadas laterales y frontales con cambios de ritmo.'
    },
    {
      tag: 'Katas',
      question: '¿Cuántos pasos (movimientos) tiene el kata HEIAN GODAN?',
      options: ['23 pasos', '19 pasos', '28 pasos', '21 pasos'],
      correctIndex: 0,
      explanation: 'Heian Godan tiene 23 movimientos y es el quinto kata de la serie Heian, famoso por su salto (Tobi).'
    },
    {
      tag: 'Filosofía',
      question: '¿Cuál es la diferencia de significado entre BUDOKAN y BUSHIDO?',
      options: [
        'Budokan es "Casa del Guerrero" y Bushido es "El Camino del Guerrero"',
        'Budokan es "El Camino del Guerrero" y Bushido es "Casa del Guerrero"',
        'Ambos significan "Camino de la Mano Vacía"',
        'Budokan es un estilo y Bushido es un kata'
      ],
      correctIndex: 0,
      explanation: 'Kan significa casa/salón y Do significa camino. Por eso Budokan = Casa del Guerrero y Bushido = Camino del Guerrero.'
    }
  ],

  // =========================================================================
  // NIVEL 4: MORADOS -> CHOCOLATES (20 Máximas de Funakoshi + Fechas)
  // =========================================================================
  chocolate: [
    {
      tag: 'Biografía',
      question: '¿Cuál fue la fecha de nacimiento del Maestro Gichin Funakoshi?',
      options: [
        '10 de noviembre de 1868',
        '26 de abril de 1888',
        '15 de mayo de 1850',
        '1 de enero de 1901'
      ],
      correctIndex: 0,
      explanation: 'El Maestro Gichin Funakoshi nació el 10 de noviembre de 1868 en Shuri, Okinawa.'
    },
    {
      tag: 'Biografía',
      question: '¿Cuál fue la fecha de fallecimiento del Maestro Gichin Funakoshi?',
      options: [
        '26 de abril de 1957',
        '10 de noviembre de 1945',
        '12 de marzo de 1968',
        '30 de agosto de 1939'
      ],
      correctIndex: 0,
      explanation: 'El Maestro Gichin Funakoshi falleció el 26 de abril de 1957 en Tokio, a los 88 años.'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #1 del Maestro Funakoshi, ¿con qué empieza y termina el Karate-Do?',
      options: [
        'Con cortesía (respeto / Rei)',
        'Con un combate libre',
        'Con fuerza física',
        'Con velocidad extrema'
      ],
      correctIndex: 0,
      explanation: 'Máxima #1: "No olvides que el Karate-Do empieza con cortesía y termina con cortesía".'
    },
    {
      tag: '20 Máximas',
      question: '¿Cuál es la Máxima #2 del Maestro Funakoshi (Karate ni sente nashi)?',
      options: [
        'En el Karate no existe el primer ataque',
        'El Karate solo se practica en el Dojo',
        'La técnica es más importante que el espíritu',
        'Siempre ataca antes que tu oponente'
      ],
      correctIndex: 0,
      explanation: 'Máxima #2: "En el Karate no existe el primer ataque" (Karate ni sente nashi).'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #3 de Funakoshi, el Karate es un aliado de...',
      options: ['La justicia', 'La fama', 'La agresividad', 'La competencia'],
      correctIndex: 0,
      explanation: 'Máxima #3: "El Karate es un aliado de la justicia" (Karate wa gi no tasuke).'
    },
    {
      tag: '20 Máximas',
      question: 'Completa la Máxima #4 de Funakoshi: "Primero conócete a ti mismo, y luego..."',
      options: [
        'Conoce a los demás',
        'Vence a tu oponente',
        'Aprende todos los katas',
        'Busca un cinturón negro'
      ],
      correctIndex: 0,
      explanation: 'Máxima #4: "Primero conócete a ti mismo, luego conoce a los demás".'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #5 de Funakoshi, ¿qué viene primero: la técnica física o el espíritu (la mente)?',
      options: [
        'El espíritu (la mente) es primero; la técnica física es segunda',
        'La técnica física es siempre más importante que el espíritu',
        'Solo importa la fuerza muscular',
        'Ninguna de las dos, solo la velocidad'
      ],
      correctIndex: 0,
      explanation: 'Máxima #5: "El espíritu (técnica mental) es primero, la técnica física es segunda".'
    },
    {
      tag: '20 Máximas',
      question: '¿Qué enseña la Máxima #7 del Maestro Funakoshi sobre la desgracia o los accidentes?',
      options: [
        'La desgracia surge de la negligencia (descuido)',
        'La desgracia es cuestión de mala suerte',
        'La desgracia solo ocurre en los torneos',
        'La desgracia se evita con fuerza bruta'
      ],
      correctIndex: 0,
      explanation: 'Máxima #7: "La desgracia surge de la negligencia". Mantener la atención evita errores y peligros.'
    },
    {
      tag: '20 Máximas',
      question: '¿Qué nos recuerda la Máxima #8 sobre el lugar donde se practica el Karate?',
      options: [
        'No pienses que el Karate solo se practica en el Dojo',
        'El Karate únicamente debe practicarse sobre el tatami',
        'Fuera del Dojo no se debe recordar el Bushido',
        'Solo el Sensei practica fuera del Dojo'
      ],
      correctIndex: 0,
      explanation: 'Máxima #8: "No pienses que el Karate solo se practica en el Dojo". Sus valores se viven cada día.'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #9 de Funakoshi, ¿cuánto tiempo toma el aprendizaje del Karate?',
      options: [
        'Toda la vida',
        'Hasta llegar a cinturón negro',
        'Exactamente cinco años',
        'Hasta memorizar 5 katas'
      ],
      correctIndex: 0,
      explanation: 'Máxima #9: "El entrenamiento del Karate toma toda la vida".'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #15 de Funakoshi, ¿como qué debes pensar en las manos y los pies del oponente?',
      options: [
        'Como espadas',
        'Como escudos',
        'Como agua tranquila',
        'Como sombras'
      ],
      correctIndex: 0,
      explanation: 'Máxima #15: "Piensa en las manos y pies del oponente como espadas" — mantén siempre respeto y guardia.'
    },
    {
      tag: '20 Máximas',
      question: '¿Cómo se llaman en japonés las 20 Máximas del Maestro Gichin Funakoshi?',
      options: ['Niju Kun', 'Dojo Kun', 'Bushido', 'Bunkai'],
      correctIndex: 0,
      explanation: 'Niju Kun significa literalmente "Veinte Preceptos" o "Las 20 Máximas" legadas por el Maestro Funakoshi.'
    }
  ],

  // =========================================================================
  // NIVEL 5: CHOCOLATES -> SHODAN (Historia Mundial, Panamá, Filosofía Shodan)
  // =========================================================================
  shodan: [
    {
      tag: 'Filosofía Shodan',
      question: '¿Qué significa literalmente la palabra japonesa "SHODAN" (1er Dan)?',
      options: [
        'Primer nivel o nivel inicial',
        'Maestro invencible',
        'Fin del aprendizaje',
        'Guerrero supremo'
      ],
      correctIndex: 0,
      explanation: 'Shodan significa "primer paso" o "nivel inicial": alcanzar el cinturón negro no es el final, sino el verdadero comienzo del camino.'
    },
    {
      tag: 'Historia Mundial',
      question: '¿Qué hecho histórico en Okinawa impulsó el desarrollo de la defensa sin armas (Tode / Karate)?',
      options: [
        'La prohibición del porte de armas decretada en el reino de Ryukyu',
        'La creación de los Juegos Olímpicos modernos',
        'La invención de las armaduras de acero en Europa',
        'La prohibición de la agricultura en Okinawa'
      ],
      correctIndex: 0,
      explanation: 'Las prohibiciones de armas en Okinawa (siglos XV y XVII) llevaron a perfeccionar el combate a mano vacía (Te / Tode).'
    },
    {
      tag: 'Historia Mundial',
      question: '¿Qué dos grandes tradiciones se fusionaron en Okinawa para dar origen al Karate?',
      options: [
        'El arte nativo de Okinawa (Te) y las artes marciales chinas (Kenpo / Kung Fu)',
        'La esgrima europea y el boxeo griego',
        'El sumo japonés y la lucha libre romana',
        'El taekwondo coreano y el capoeira brasileño'
      ],
      correctIndex: 0,
      explanation: 'El intercambio cultural y comercial entre Okinawa y China (Fujian) fusionó el Te nativo con el Kenpo chino.'
    },
    {
      tag: 'Historia Mundial',
      question: '¿En qué año realizó el Maestro Gichin Funakoshi la famosa demostración en Tokio que introdujo el Karate al Japón continental?',
      options: ['1922', '1868', '1957', '1975'],
      correctIndex: 0,
      explanation: 'En 1922, invitado por el Ministerio de Educación de Japón, Funakoshi presentó el Karate en Tokio, iniciando su expansión mundial.'
    },
    {
      tag: 'Historia Mundial',
      question: '¿Qué significaba originalmente el ideograma "Kara" antes de que Funakoshi lo cambiara a "Vacío"?',
      options: [
        'China (Dinastía Tang)',
        'Espada de madera',
        'Isla del sur',
        'Fuerza del viento'
      ],
      correctIndex: 0,
      explanation: 'Originalmente "Kara-te" se escribía con el kanji de "Mano de China (Tang)". Funakoshi adoptó el kanji de "Vacío" para reflejar su dimensión filosófica y japonesa.'
    },
    {
      tag: 'Historia Mundial',
      question: '¿En qué Juegos Olímpicos debutó el Karate como deporte olímpico?',
      options: ['Tokio 2020 (celebrados en 2021)', 'Río 2016', 'Londres 2012', 'Pekín 2008'],
      correctIndex: 0,
      explanation: 'El Karate tuvo su histórico debut olímpico en Tokio 2020 (disputados en 2021), en la cuna del Karate moderno, precisamente en el Nippon Budokan.'
    },
    {
      tag: 'Historia en Panamá',
      question: '¿En qué década comenzó a difundirse formalmente la práctica organizada del Karate en Panamá?',
      options: [
        'Décadas de 1960 y 1970',
        'Década de 1910',
        'Década de 1990',
        'Después del año 2010'
      ],
      correctIndex: 0,
      explanation: 'Entre los años 60 y 70 llegaron a Panamá los primeros instructores y escuelas tradicionales que sembraron el Karate en el país.'
    },
    {
      tag: 'Historia en Panamá',
      question: '¿Cómo se llama el ente rector oficial del Karate deportivo federado en la República de Panamá?',
      options: [
        'Federación Panameña de Karate (FPK)',
        'Asociación de Artes del Canal',
        'Liga de Combate del Istmo',
        'Comité Nacional de Tatami'
      ],
      correctIndex: 0,
      explanation: 'La Federación Panameña de Karate (FPK) organiza y representa oficialmente al Karate panameño a nivel nacional e internacional.'
    },
    {
      tag: '20 Máximas',
      question: 'Según la Máxima #17 del Maestro Funakoshi, ¿para quiénes son las posturas formales (Kamae)?',
      options: [
        'Para principiantes; después se adopta una postura natural (Shizentai)',
        'Exclusivamente para los cinturones negros',
        'Solo para los jueces de torneo',
        'Únicamente para el saludo inicial'
      ],
      correctIndex: 0,
      explanation: 'Máxima #17: "Las posturas (Kamae) son para principiantes; más adelante se busca la postura natural".'
    },
    {
      tag: '20 Máximas',
      question: '¿Qué propone la Máxima #20 (última máxima) del Maestro Gichin Funakoshi?',
      options: [
        'Sé siempre creativo, constante e ingenioso en tu práctica',
        'Memoriza las técnicas sin cuestionarlas jamás',
        'Entrena únicamente para ganar medallas',
        'Deja de entrenar al obtener el cinturón negro'
      ],
      correctIndex: 0,
      explanation: 'Máxima #20: "Piensa e inventa constantemente" — el verdadero karateca nunca deja de perfeccionar y reflexionar sobre su arte.'
    },
    {
      tag: 'Biografía',
      question: '¿Cuántos años vivió el Maestro Gichin Funakoshi (1868 – 1957)?',
      options: ['88 años', '72 años', '65 años', '95 años'],
      correctIndex: 0,
      explanation: 'Nacido el 10 de noviembre de 1868 y fallecido el 26 de abril de 1957, dedicó 88 años de vida al Karate-Do.'
    },
    {
      tag: 'Historia Mundial',
      question: '¿Cuál fue el nombre de la primera gran organización fundada en 1949 para difundir el Karate Shotokan a nivel mundial?',
      options: [
        'Japan Karate Association (JKA)',
        'World Boxing Council',
        'Okinawa Judo Federation',
        'Tokyo Sumo Union'
      ],
      correctIndex: 0,
      explanation: 'La Japan Karate Association (JKA) fue fundada en 1949 con Gichin Funakoshi como instructor jefe honorario.'
    },
    {
      tag: 'Bushido',
      question: '¿Cuál de los siguientes valores NO forma parte de los 7 principios del Código Bushido?',
      options: ['Soberbia', 'Compasión', 'Honestidad', 'Lealtad'],
      correctIndex: 0,
      explanation: 'La soberbia es contraria al Karate-Do y al Bushido, que exigen humildad, respeto, honor y compasión.'
    },
    {
      tag: 'Filosofía Shodan',
      question: 'Según el espíritu del Karate-Do Budokan, ¿cuál es el objetivo último de convertirse en Cinturón Negro?',
      options: [
        'Perfeccionar el carácter, servir de ejemplo y continuar aprendiendo con humildad',
        'Demostrar superioridad física sobre los demás',
        'Dejar de practicar Kihon y Kata',
        'Ganar peleas callejeras'
      ],
      correctIndex: 0,
      explanation: 'Como enseñaba el Maestro Funakoshi: "El objetivo último del Karate no radica en la victoria o la derrota, sino en la perfección del carácter de sus participantes".'
    }
  ]
};
