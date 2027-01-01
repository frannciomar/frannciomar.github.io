// LISTA DE JOGOS — para adicionar um jogo novo, copie um bloco e troque os dados.
// status: 'beta' (jogável, mostra botão Jogar) | 'alpha' (em fase inicial) | 'soon' (cartão "Em breve").
// Opcionais: build (número), cta (texto do botão, no lugar de "Jogar"), shotAlt (descrição das imagens).
// Textos: { pt, en, es }. shots: até 3 imagens (retrato). url: link do jogo. platforms: lojas futuras (aparecem em "Sobre").
window.GAMES = [
  {
    id: 'everest-motor-bike',
    status: 'beta',
    build: '6.5',
    name: 'Everest Motorbike',
    url: 'everest/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    // lojas onde a versão completa vai sair (só rótulos "em breve", sem link, até existirem as páginas das lojas)
    platforms: [
      { name: 'Google Play' },
      { name: 'App Store', note: 'iPhone/iPad' },
      { name: 'Steam' },
      { name: 'Nintendo Switch' }
    ],
    shots: ['assets/img/shot-1.webp', 'assets/img/shot-2.webp', 'assets/img/shot-3.webp'],
    desc: {
      pt: 'Do pico do Everest a um vulcão em erupção: 25,9 km de descida com avalanche, queda de 650 m pelas nuvens, onda gigante, selva e surfe na lava. Moto de rally, manobras radicais, ações no ar, nitro e muita lapada seca.',
      en: 'From the peak of Everest to an erupting volcano: a 25.9 km descent with an avalanche, a 650 m drop through the clouds, a giant wave, jungle and lava surfing. A rally-style bike, big tricks, mid-air actions, nitro and hard crashes.',
      es: 'Del pico del Everest a un volcán en erupción: 25,9 km de descenso con avalancha, caída de 650 m entre las nubes, ola gigante, selva y surf en la lava. Moto estilo rally, trucos radicales, acciones en el aire, nitro y buenos porrazos.'
    },
    touch: { pt: 'dedo na tela acelera · arraste para pilotar · toque duplo = nitro · no ar: deslize = manobra, 2 toques e segure = menu de ações · com nitro: puxe ↓ = empinar, empurre ↑ = surfar', en: 'hold to accelerate · drag to steer · double tap = nitro · in the air: swipe = trick, double tap and hold = action menu · with nitro: pull ↓ = wheelie, push ↑ = surf', es: 'mantén el dedo para acelerar · arrastra para conducir · doble toque = nitro · en el aire: desliza = truco, dos toques y mantén = menú de acciones · con nitro: baja ↓ = caballito, sube ↑ = surf' },
    keys: { pt: 'W/↑ acelera · A/D pilota · Shift/N nitro · com nitro: W/↑ em sequência = empinar, S/↓ segurado = surfar · I/K/J/L: toque = manobra, segure = menu de ações', en: 'W/↑ accelerate · A/D steer · Shift/N nitro · with nitro: tap W/↑ repeatedly = wheelie, hold S/↓ = surf · I/K/J/L: tap = trick, hold = action menu', es: 'W/↑ acelera · A/D conduce · Shift/N nitro · con nitro: pulsa W/↑ varias veces = caballito, mantén S/↓ = surf · I/K/J/L: toque = truco, mantén = menú de acciones' }
  },
  {
    id: 'fly-low',
    status: 'beta',
    name: 'FLYLOW: Make Your Peace',
    build: 11,
    url: 'https://frannciomar.github.io/flylow/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/flylow-1.webp?v=11', 'assets/img/flylow-2.webp?v=11', 'assets/img/flylow-3.webp?v=11'],
    desc: {
      pt: 'Moto em primeira pessoa numa volta ao mundo de 2.000 km: nascer do sol na serra, deserto, Golden Gate, Nova York na chuva, aurora, Alpes, Paris, pirâmides, Himalaia e Japão. Sem HUD: só você, a moto e a estrada, com as suas músicas no painel se quiser.',
      en: 'First-person motorcycle on a 2,000 km trip around the world: sunrise on the mountain pass, desert, Golden Gate, rainy New York, aurora, the Alps, Paris, the pyramids, the Himalaya and Japan. No HUD: just you, the bike and the road, with your own songs on the dash if you like.',
      es: 'Moto en primera persona en una vuelta al mundo de 2.000 km: amanecer en la sierra, desierto, Golden Gate, Nueva York bajo la lluvia, aurora, los Alpes, París, las pirámides, el Himalaya y Japón. Sin HUD: solo tú, la moto y la carretera, con tus canciones en el panel si quieres.'
    },
    touch: { pt: 'toque liga a moto · segure para acelerar · arraste para pilotar · toque duplo = câmera lenta · toque no painel = menu · PT/EN/ES', en: 'tap to start · hold to accelerate · drag to steer · double tap = slow motion · tap the dash = menu · PT/EN/ES', es: 'toca para encender · mantén para acelerar · arrastra para conducir · doble toque = cámara lenta · toca el panel = menú · PT/EN/ES' },
    keys: { pt: 'Espaço/W/↑ acelera · A/D ou ←/→ pilota · S câmera lenta · Q qualidade', en: 'Space/W/↑ accelerate · A/D or ←/→ steer · S slow motion · Q quality', es: 'Espacio/W/↑ acelera · A/D o ←/→ conduce · S cámara lenta · Q calidad' }
  },
  {
    id: 'splash-run',
    status: 'beta',
    build: '1.0',
    name: 'SPLASH RUN',
    url: 'https://frannciomar.github.io/splash-run/',
    shots: ['assets/img/splash-1.webp', 'assets/img/splash-2.webp', 'assets/img/splash-3.webp'],
    desc: {
      pt: 'Cinco provas coloridas sobre a água, cada uma com um veículo e um percurso próprio: bicicleta, skate, patinete, pula-pula e patins. Chegue ao arco sem cair. Versão beta, em desenvolvimento.',
      en: 'Five colorful courses over water, each with its own vehicle and track: bicycle, skateboard, kick scooter, pogo stick and inline skates. Reach the arch without falling. Beta version, still in development.',
      es: 'Cinco pruebas llenas de color sobre el agua, cada una con su vehículo y su recorrido: bicicleta, skate, patinete, pogo saltarín y patines. Llega al arco sin caer. Versión beta, en desarrollo.'
    },
    touch: { pt: 'arraste no lado esquerdo para equilibrar · botões à direita para acelerar e agir (mudam em cada prova)', en: 'drag on the left side to balance · buttons on the right to speed up and act (they change per course)', es: 'arrastra en el lado izquierdo para equilibrar · botones a la derecha para acelerar y actuar (cambian en cada prueba)' },
    keys: { pt: 'A/D ou ←/→ equilibra · W/S ou ↑/↓ acelera e freia · Espaço = ação · patins: Z/X patinam, Espaço agacha', en: 'A/D or ←/→ balance · W/S or ↑/↓ speed up and brake · Space = action · skates: Z/X stride, Space crouches', es: 'A/D o ←/→ equilibra · W/S o ↑/↓ acelera y frena · Espacio = acción · patines: Z/X patinan, Espacio agacha' }
  },
  {
    id: 'will-it-fry',
    status: 'beta',
    build: '1.4',
    name: 'WILL IT FRY?',
    url: 'willitfry/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/fry-1.jpg', 'assets/img/fry-2.jpg', 'assets/img/fry-3.jpg'],
    desc: {
      pt: 'Um fogão industrial, uma frigideira e uma geladeira cheia de coisas que ninguém deveria fritar. Vire no ar, apague o fogo, corte, monte o prato e esfregue a frigideira queimada até brilhar. Em primeira pessoa. Versão beta.',
      en: 'One industrial burner, one pan and a fridge full of things nobody should ever fry. Flip in mid-air, put out fires, slice, plate and scrub the burnt pan until it shines. First person. Beta version.',
      es: 'Un fogón industrial, una sartén y una nevera llena de cosas que nadie debería freír. Voltea en el aire, apaga el fuego, corta, arma el plato y friega la sartén quemada hasta que brille. En primera persona. Versión beta.'
    },
    touch: { pt: 'tudo com o dedo nos utensílios · segure o cabo e dê um tranco para virar · deslize para trocar de área · PT/EN/ES', en: 'everything by finger on the utensils · hold the handle and flick to flip · swipe to change area · PT/EN/ES', es: 'todo con el dedo sobre los utensilios · sujeta el mango y da un tirón para voltear · desliza para cambiar de zona · PT/EN/ES' },
    keys: { pt: 'mouse · Espaço arremessa · setas trocam de área · rodinha regula o fogo · Esc abre o menu', en: 'mouse · Space tosses · arrows change area · wheel sets the heat · Esc opens the menu', es: 'ratón · Espacio lanza · flechas cambian de zona · la rueda regula el fuego · Esc abre el menú' }
  },
  {
    id: 'canforge',
    status: 'beta',
    build: '3.1',
    name: 'CANFORGE',
    url: 'canforge/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/canforge-1.jpg', 'assets/img/canforge-2.jpg', 'assets/img/canforge-3.jpg'],
    desc: {
      pt: 'Uma bancada de artesanato em primeira pessoa: abra latas, alise a chapa, corte, dobre e monte carros, aviões, barcos, trens e criaturas. Modos História e Criador. Versão beta.',
      en: 'A first-person craft bench: open cans, flatten the sheet, cut, fold and build cars, planes, boats, trains and creatures. Story and Creator modes. Beta version.',
      es: 'Un banco de artesanía en primera persona: abre latas, alisa la chapa, corta, dobla y arma autos, aviones, barcos, trenes y criaturas. Modos Historia y Creador. Versión beta.'
    },
    touch: { pt: 'tudo com o dedo nas latas, ferramentas e peças · deslize para trocar de bancada · PT/EN/ES', en: 'everything by finger on cans, tools and parts · swipe to change bench · PT/EN/ES', es: 'todo con el dedo sobre latas, herramientas y piezas · desliza para cambiar de banco · PT/EN/ES' },
    keys: { pt: 'mouse · A/D trocam de bancada · rodinha gira o tapete', en: 'mouse · A/D change bench · wheel turns the mat', es: 'ratón · A/D cambian de banco · la rueda gira el tapete' }
  },
  {
    id: 'jcl',
    status: 'alpha',
    build: '0.2',
    name: 'JCL',
    url: 'jcl/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['jcl/img/shot-1.jpg', 'jcl/img/shot-2.jpg', 'jcl/img/shot-3.jpg'],
    shotAlt: { pt: 'Arte conceitual', en: 'Concept art', es: 'Arte conceptual' },
    desc: {
      pt: 'Eles observam. Eles esperam. Sobrevivência furtiva numa ilha onde os predadores pensam, em visual retrô. Nome provisório, demo em preparação. Imagens: arte conceitual.',
      en: 'They watch. They wait. Stealth survival on an island where the predators think, with a retro look. Working title, demo in the works. Images: concept art.',
      es: 'Observan. Esperan. Supervivencia sigilosa en una isla donde los depredadores piensan, con estilo retro. Nombre provisional, demo en preparación. Imágenes: arte conceptual.'
    }
  },
  {
    id: 'petal-and-crumb',
    status: 'beta',
    build: '2.0',
    name: 'PETAL & CRUMB',
    url: 'petalandcrumb/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/petal-1.jpg', 'assets/img/petal-2.jpg', 'assets/img/petal-3.jpg'],
    desc: {
      pt: 'Um simulador de confeitaria em primeira pessoa: asse, confeite, modele flores de açúcar e atravesse a história dos bolos numa bancada de mestre. Modos HISTÓRIA e CRIADOR. Versão beta.',
      en: 'A first-person cake decorating simulator: bake, frost, model sugar flowers and travel through the history of cakes on a master baker\'s bench. STORY and CREATOR modes. Beta version.',
      es: 'Un simulador de repostería en primera persona: hornea, decora, modela flores de azúcar y recorre la historia de las tartas en una mesa de maestro. Modos HISTORIA y CREADOR. Versión beta.'
    },
    touch: { pt: 'tudo com o dedo nos utensílios · deslize de lado pela bancada · toque no livro para receitas · PT/EN/ES', en: 'everything by finger on the tools · swipe along the bench · tap the book for recipes · PT/EN/ES', es: 'todo con el dedo sobre los utensilios · desliza por la mesa · toca el libro para las recetas · PT/EN/ES' },
    keys: { pt: 'mouse · setas percorrem a bancada · rodinha aproxima', en: 'mouse · arrows move along the bench · wheel zooms', es: 'ratón · flechas recorren la mesa · la rueda acerca' }
  },
  {
    id: 'skyscraper-downhill',
    status: 'beta',
    build: '3.0',
    name: 'Skyscraper Extreme Downhill',
    url: 'skyscraperdownhill/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/skyscraper-1.webp', 'assets/img/skyscraper-2.webp', 'assets/img/skyscraper-3.webp'],
    desc: {
      pt: 'Salte de bike de um helicóptero e desça um arranha-céu em obra: salas, escadas, guindastes, saltos de um prédio a outro e manobras no ar. Primeira pessoa e sem HUD. Versão beta.',
      en: 'Jump your bike out of a helicopter and ride down a skyscraper under construction: rooms, stairs, cranes, building-to-building jumps and mid-air tricks. First person, no HUD. Beta version.',
      es: 'Salta en bici desde un helicóptero y baja un rascacielos en obras: salas, escaleras, grúas, saltos de un edificio a otro y trucos en el aire. Primera persona y sin HUD. Versión beta.'
    },
    touch: { pt: 'segure para pedalar · arraste para virar · solte para frear · no ar: arraste = manobra · toque no painel = menu', en: 'hold to pedal · drag to steer · release to brake · in the air: drag = trick · tap the dash = menu', es: 'mantén para pedalear · arrastra para girar · suelta para frenar · en el aire: arrastra = truco · toca el panel = menú' },
    keys: { pt: 'Espaço/W/↑ pedala · setas viram e manobram · S agacha · Esc pausa', en: 'Space/W/↑ pedal · arrows steer and trick · S crouch · Esc pause', es: 'Espacio/W/↑ pedalea · flechas giran y hacen trucos · S agacha · Esc pausa' }
  },
  {
    id: 'picnants',
    status: 'beta',
    build: '6.1',
    pill: 'v6.1', // texto do selo no lugar de "BETA 6.1"
    name: 'Picnants: Snack Spin',
    url: 'picnants/',
    cta: { pt: 'Conhecer o jogo', en: 'Discover the game', es: 'Conocer el juego' },
    shots: ['assets/img/picnants-1.webp?v=6', 'assets/img/picnants-2.webp?v=3', 'assets/img/picnants-3.webp?v=3'],
    desc: { pt: 'Um puzzle de blocos num formigueiro: as formigas trazem a comida, você gira a torre, encaixa as peças e completa os anéis. Sem fases: um jogo sem fim que vai acelerando.', en: 'A block puzzle inside an ant nest: the ants bring the food, you spin the tower, fit the pieces and clear the rings. No levels: one endless game that keeps speeding up.', es: 'Un puzle de bloques en un hormiguero: las hormigas traen la comida, tú giras la torre, encajas las piezas y completas los anillos. Sin niveles: una partida sin fin que se acelera.' },
    touch: { pt: 'arraste para girar a torre · toque gira a peça · deslize para baixo para soltar', en: 'drag to spin the tower · tap to rotate the piece · swipe down to drop', es: 'arrastra para girar la torre · toca para girar la pieza · desliza hacia abajo para soltar' }
  },
  { id: 'novo-2', status: 'soon', name: { pt: 'Em segredo', en: 'Top secret', es: 'En secreto' }, desc: { pt: 'Uma ideia maluca de cada vez.', en: 'One crazy idea at a time.', es: 'Una idea loca a la vez.' } }
];
