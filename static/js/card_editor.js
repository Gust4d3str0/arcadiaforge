(() => {
  const CARD_W = 744;
  const CARD_H = 1039;
  const CARD_CORNER_RADIUS = 52;
  const MAX_PROJECT_CARDS = 100;
  const MAX_CARD_LAYERS = 80;
  const MAX_PROJECT_STRING_CHARS = 10000;
  const MAX_PROJECT_DATA_URL_CHARS = 12 * 1024 * 1024;
  const STORAGE_KEY = "rpgForge.cards.v2";
  const OLD_STORAGE_KEY = "rpgForge.cards.v1";
  const STICKERS = ["⚔", "🛡", "🔥", "❄", "💀", "⭐", "⚡", "❤️", "👑"];

  const NPC_LAYOUT = {
    hp: { x: 86, y: 82, w: 108, h: 108, scale: 1, rotation: 0, visible: true, locked: false },
    shield: { x: 658, y: 82, w: 108, h: 108, scale: 1, rotation: 0, visible: true, locked: false },
    name: { x: 372, y: 609, w: 580, h: 70, scale: 1, rotation: 0, visible: true, locked: false },
    type: { x: 372, y: 675, w: 524, h: 42, scale: 1, rotation: 0, visible: true, locked: false },
    action: { x: 372, y: 728, w: 524, h: 42, scale: 1, rotation: 0, visible: false, locked: false },
    description: { x: 372, y: 840, w: 580, h: 248, scale: 1, rotation: 0, visible: true, locked: false },
    upgrades: { x: 372, y: 918, w: 580, h: 104, scale: 1, rotation: 0, visible: false, locked: false },
    tags: { x: 372, y: 980, w: 580, h: 38, scale: 1, rotation: 0, visible: false, locked: false },
    mainImage: { x: 372, y: 327, w: 616, h: 446, scale: 1, rotation: 0, visible: true, locked: false },
    background: { x: CARD_W / 2, y: CARD_H / 2, w: CARD_W, h: CARD_H, scale: 1, rotation: 0, visible: true, locked: false },
    frame: { x: CARD_W / 2, y: CARD_H / 2, w: CARD_W - 36, h: CARD_H - 36, scale: 1, rotation: 0, visible: true, locked: true },
  };

  const ABILITY_LAYOUT = {
    hp: { x: 86, y: 82, w: 108, h: 108, scale: 1, rotation: 0, visible: true, locked: false },
    shield: { x: 658, y: 82, w: 108, h: 108, scale: 1, rotation: 0, visible: false, locked: false },
    name: { x: 372, y: 127, w: 510, h: 76, scale: 1, rotation: 0, visible: true, locked: false },
    type: { x: 372, y: 196, w: 520, h: 42, scale: 1, rotation: 0, visible: true, locked: false },
    action: { x: 372, y: 259, w: 560, h: 48, scale: 1, rotation: 0, visible: true, locked: false },
    description: { x: 372, y: 548, w: 596, h: 420, scale: 1, rotation: 0, visible: true, locked: false },
    upgrades: { x: 372, y: 839, w: 596, h: 170, scale: 1, rotation: 0, visible: true, locked: false },
    tags: { x: 372, y: 967, w: 596, h: 44, scale: 1, rotation: 0, visible: true, locked: false },
    mainImage: { x: 372, y: 342, w: 596, h: 176, scale: 1, rotation: 0, visible: false, locked: false },
    background: { x: CARD_W / 2, y: CARD_H / 2, w: CARD_W, h: CARD_H, scale: 1, rotation: 0, visible: true, locked: false },
    frame: { x: CARD_W / 2, y: CARD_H / 2, w: CARD_W - 36, h: CARD_H - 36, scale: 1, rotation: 0, visible: true, locked: true },
  };

  const CARD_TEMPLATES = [
    {
      id: "adventurer",
      label: "Aventureiro verde",
      detail: "Madeira, folhas",
      type: "npc",
      swatch: "linear-gradient(135deg, #173923, #4f8f4f 52%, #d1b46b)",
      bg: ["#0f1712", "#254a31", "#151d15"],
      frame: "#84aa60",
      accent: "#e1c06d",
      panel: "rgba(18, 34, 24, 0.9)",
      text: "#f7efd8",
      hpStyle: "gold",
      frameStyle: "fantasy",
      texture: "nature",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "warrior",
      label: "Guerreiro vermelho",
      detail: "Metal, fogo",
      type: "npc",
      swatch: "linear-gradient(135deg, #4d1215, #b4422d 52%, #d79b51)",
      bg: ["#1d1414", "#5a2321", "#251b1a"],
      frame: "#b65b42",
      accent: "#f0c16d",
      panel: "rgba(42, 24, 21, 0.9)",
      text: "#fff2dd",
      hpStyle: "red",
      frameStyle: "medieval",
      texture: "forge",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "mage",
      label: "Mago azul",
      detail: "Runas e energia",
      type: "npc",
      swatch: "linear-gradient(135deg, #142a55, #2d80ac 55%, #a6f2ff)",
      bg: ["#101923", "#183e68", "#111827"],
      frame: "#65b8d1",
      accent: "#d8f0ff",
      panel: "rgba(16, 31, 48, 0.9)",
      text: "#eef8ff",
      hpStyle: "blue",
      frameStyle: "magic",
      texture: "arcane",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "necromancer",
      label: "Necromante roxo",
      detail: "Névoa e ossos",
      type: "npc",
      swatch: "linear-gradient(135deg, #111016, #432251 55%, #b57bd4)",
      bg: ["#15111b", "#352148", "#111016"],
      frame: "#9a6ac4",
      accent: "#d8b2ff",
      panel: "rgba(29, 20, 39, 0.91)",
      text: "#f2eaff",
      hpStyle: "purple",
      frameStyle: "dark",
      texture: "smoke",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "legendary",
      label: "Lendario dourado",
      detail: "Ouro e luz",
      type: "npc",
      swatch: "linear-gradient(135deg, #2f220d, #d1a345 58%, #fff3b6)",
      bg: ["#19140b", "#5b3b16", "#221b10"],
      frame: "#d7aa4b",
      accent: "#fff0a8",
      panel: "rgba(41, 29, 14, 0.92)",
      text: "#fff8dc",
      hpStyle: "gold",
      frameStyle: "fantasy",
      texture: "light",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "cthulhu",
      label: "Call of Cthulhu",
      detail: "Horror cósmico",
      type: "npc",
      swatch: "linear-gradient(135deg, #17231c, #2d513c 56%, #b4b579)",
      bg: ["#17231c", "#2d513c", "#1d1a12"],
      frame: "#6d7650",
      accent: "#b4b579",
      panel: "rgba(27, 31, 23, 0.92)",
      text: "#ece6cc",
      hpStyle: "scroll",
      frameStyle: "dark",
      texture: "paper",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "tormenta",
      label: "Tormenta 20",
      detail: "Fantasia épica",
      type: "npc",
      swatch: "linear-gradient(135deg, #241216, #8d2630 55%, #f0cc7d)",
      bg: ["#241216", "#7a1f29", "#2c1518"],
      frame: "#c93f3e",
      accent: "#f0cc7d",
      panel: "rgba(43, 19, 22, 0.92)",
      text: "#fff0d6",
      hpStyle: "red",
      frameStyle: "medieval",
      texture: "storm",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "boss_shadow",
      label: "Boss sombrio",
      detail: "Borda agressiva",
      type: "npc",
      swatch: "linear-gradient(135deg, #060508, #4b0b12 55%, #e14b43)",
      bg: ["#0b080b", "#3a0b12", "#12070a"],
      frame: "#d23f3a",
      accent: "#ffb0a5",
      panel: "rgba(27, 10, 14, 0.94)",
      text: "#ffe9e4",
      hpStyle: "skull",
      frameStyle: "dark",
      texture: "boss",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "celestial",
      label: "Celestial",
      detail: "Branco e dourado",
      type: "npc",
      swatch: "linear-gradient(135deg, #eaf6ff, #7ab6dc 45%, #f3d581)",
      bg: ["#10202d", "#e7f5ff", "#f5d984"],
      frame: "#f0d283",
      accent: "#f9fbff",
      panel: "rgba(19, 39, 54, 0.84)",
      text: "#f9fbff",
      hpStyle: "gold",
      frameStyle: "fantasy",
      texture: "celestial",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "vibranium",
      label: "Tecnológico / Vibranium",
      detail: "Metal e neon",
      type: "npc",
      swatch: "linear-gradient(135deg, #070b10, #27313c 48%, #22c7ff)",
      bg: ["#080c12", "#172633", "#10161f"],
      frame: "#2ed3ff",
      accent: "#8de8ff",
      panel: "rgba(8, 16, 24, 0.92)",
      text: "#e7fbff",
      hpStyle: "metal",
      frameStyle: "scifi",
      texture: "tech",
      fields: ["hp", "shield", "name", "type", "image", "description"],
      layout: NPC_LAYOUT,
    },
    {
      id: "ability_arcane",
      label: "Habilidade arcana",
      detail: "Runas e foco em texto",
      type: "ability",
      swatch: "linear-gradient(135deg, #151829, #315eb5 52%, #7df1ff)",
      bg: ["#111421", "#253e7a", "#151829"],
      frame: "#6fc9f0",
      accent: "#d9f7ff",
      panel: "rgba(13, 23, 45, 0.9)",
      text: "#edf9ff",
      hpStyle: "blue",
      frameStyle: "magic",
      texture: "arcane",
      fields: ["hp", "name", "type", "action", "description", "upgrades", "tags"],
      layout: ABILITY_LAYOUT,
    },
    {
      id: "ability_scroll",
      label: "Habilidade pergaminho",
      detail: "Papel antigo",
      type: "ability",
      swatch: "linear-gradient(135deg, #362614, #b88f54 55%, #f5ddb0)",
      bg: ["#1e160d", "#7d5b31", "#2c2114"],
      frame: "#caa06b",
      accent: "#ffe7b5",
      panel: "rgba(48, 34, 19, 0.9)",
      text: "#fff1d3",
      hpStyle: "scroll",
      frameStyle: "fantasy",
      texture: "paper",
      fields: ["hp", "name", "type", "action", "description", "upgrades", "tags"],
      layout: ABILITY_LAYOUT,
    },
  ];

  const templates = Object.fromEntries(CARD_TEMPLATES.map((template) => [template.id, template]));
  const templateIds = CARD_TEMPLATES.map((template) => template.id);

  const CARD_THEME_PACKS = [
    {
      id: "cthulhu_pack",
      label: "Call of Cthulhu",
      detail: "Investigação",
      template: "cthulhu",
      defaultType: "Investigador",
    },
    {
      id: "tormenta_pack",
      label: "Tormenta 20",
      detail: "Herói épico",
      template: "tormenta",
      defaultType: "Herói",
    },
    {
      id: "boss_pack",
      label: "Boss sombrio",
      detail: "Ameaça",
      template: "boss_shadow",
      defaultType: "Chefe",
    },
    {
      id: "ability_pack",
      label: "Habilidade",
      detail: "Carta de efeito",
      template: "ability_arcane",
      defaultType: "Habilidade",
    },
  ];

  const themePacks = Object.fromEntries(CARD_THEME_PACKS.map((pack) => [pack.id, pack]));
  const themePackIds = CARD_THEME_PACKS.map((pack) => pack.id);

  const CARD_SAMPLE_PRESETS = [
    {
      id: "npc_common",
      category: "NPC",
      name: "NPC comum",
      summary: "Encontro rápido",
      data: {
        template: "warrior",
        kind: "npc",
        name: "Kael, o Errante",
        hp: "12",
        shield: "16",
        type: "Guerreiro humano",
        description: "Disparo de Má Vontade:\n\nTeste 1d6:\n\n1, 2 ou 3: falha.\n\n4, 5 ou 6: ataque certeiro.\n\n+5 dano.",
        backLayout: "free_text",
        backTitle: "Notas de encontro",
        backText: "Kael evita duelos justos e usa o cenário a favor. Ele tenta derrubar tochas, cortar pontes improvisadas e forçar os heróis a se moverem.",
      },
    },
    {
      id: "ally_important",
      category: "NPC",
      name: "Aliado importante",
      summary: "Apoio memorável",
      data: {
        template: "celestial",
        kind: "npc",
        name: "Serena Valdora",
        hp: "9",
        shield: "15",
        type: "Aliada diplomata",
        description: "Uma presença firme em cenas sociais. Ajuda o grupo com informação, proteção e favores cobrados depois.",
        backLayout: "detailed",
        backTitle: "Serena Valdora",
        backSubtitle: "Contato importante",
        backText: "Pode abrir portas políticas, conseguir audiência ou acalmar uma multidão. Ela evita combate direto, mas protege inocentes sem hesitar.",
        backAbilities: "Palavra de autoridade: concede vantagem narrativa em uma negociação.\n\nRede de contatos: revela um rumor confiável por sessão.",
        backNotes: "Boa para missões urbanas, intriga e cenas de consequência.",
      },
    },
    {
      id: "boss",
      category: "NPC",
      name: "Boss",
      summary: "Fases e reações",
      data: {
        template: "boss_shadow",
        kind: "npc",
        name: "Morthak, o Quebrajuramentos",
        hp: "20",
        shield: "19",
        type: "Boss sombrio",
        description: "A presença dele pesa como ferro frio. Na frente, use apenas o resumo. O verso guarda as fases e reações.",
        backLayout: "abilities",
        backTitle: "Fases e reações",
        backAbilities: "Fúria juramentada: ao sofrer dano crítico, recebe +2 no próximo ataque.\n\nComando cruel: um aliado sombrio faz um movimento imediato.\n\nSegunda fase: quando fica abaixo da metade do vigor narrativo, o campo escurece e suas reações dobram.",
        backNotes: "Use o verso para registrar condições, fases e gatilhos sem poluir a frente.",
      },
    },
    {
      id: "dark_creature",
      category: "NPC",
      name: "Criatura sombria",
      summary: "Horror e névoa",
      data: {
        template: "necromancer",
        kind: "npc",
        name: "Vulto do Ossário",
        hp: "14",
        shield: "17",
        type: "Morto-vivo sombrio",
        description: "Aparece onde houve juramentos quebrados. A frente resume a ameaça; o verso guarda a aura e os gatilhos.",
        backLayout: "abilities",
        backTitle: "Aura do Ossário",
        backAbilities: "Névoa sepulcral: criaturas próximas têm a visão reduzida.\n\nToque frio: em acerto, reduz o próximo deslocamento do alvo.\n\nEco dos mortos: quando derrotado, deixa uma pista ou maldição curta.",
      },
    },
    {
      id: "elemental_monster",
      category: "NPC",
      name: "Monstro elemental",
      summary: "Energia instável",
      data: {
        template: "mage",
        kind: "npc",
        name: "Fragmento de Geada Viva",
        hp: "15",
        shield: "18",
        type: "Elemental de gelo",
        description: "Cristal inquieto que altera terreno e pune quem fica parado por tempo demais.",
        backLayout: "columns",
        backTitle: "Instinto elemental",
        backText: "Campo gelado:\nO chão próximo fica difícil até o fim da cena.\n\nEstilhaço:\nAo sofrer dano, causa dano leve em quem estiver adjacente.\n\nNúcleo instável:\nQuando derrotado, pode congelar uma passagem, objeto ou pista.",
      },
    },
    {
      id: "legendary_character",
      category: "NPC",
      name: "Personagem lendário",
      summary: "Carta premium",
      data: {
        template: "legendary",
        kind: "npc",
        name: "Aurelion, Última Luz",
        hp: "18",
        shield: "20",
        type: "Campeão lendário",
        description: "Uma figura rara, feita para cenas decisivas. Mantenha a frente limpa e use o verso para feitos, votos e limites.",
        backLayout: "detailed",
        backTitle: "Feitos lendários",
        backSubtitle: "Luz antiga • Juramento",
        backText: "Aurelion inspira aliados e confronta ameaças impossíveis. Ele deve entrar em cena como ponto de virada, não como recurso comum.",
        backAbilities: "Juramento de aurora: uma vez por cena, impede que um aliado caia.\n\nGolpe solar: rompe defesa sombria ou barreira profana.",
        backNotes: "Use com parcimônia para preservar impacto.",
      },
    },
    {
      id: "ability_offense",
      category: "Habilidade",
      name: "Habilidade ofensiva",
      summary: "Dano e pressão",
      data: {
        template: "ability_arcane",
        kind: "ability",
        name: "Lança Astral",
        hp: "3",
        type: "Ataque arcano",
        action: "Ação padrão",
        description: "Dispare energia concentrada contra um alvo em alcance médio.",
        upgrades: "+1 custo: atinge um segundo alvo próximo.\n+2 custo: empurra o alvo 3m.",
        tags: "Arcano, Ofensivo",
        backLayout: "detailed",
        backTitle: "Lança Astral",
        backSubtitle: "Ação padrão • Arcano",
        backText: "Faça um teste contra a defesa do alvo. Em sucesso, causa dano arcano e revela rastros mágicos invisíveis por alguns instantes.",
        backAbilities: "Aprimoramentos:\n+1 custo: segundo alvo.\n+2 custo: empurrão.\n+3 custo: atravessa cobertura leve.",
      },
    },
    {
      id: "ability_defense",
      category: "Habilidade",
      name: "Habilidade defensiva",
      summary: "Reação protetora",
      data: {
        template: "ability_scroll",
        kind: "ability",
        name: "Égide Serena",
        hp: "2",
        type: "Defesa",
        action: "Reação",
        description: "Erga uma proteção breve contra um golpe ou magia.",
        upgrades: "+1 custo: proteja um aliado adjacente.",
        tags: "Defensivo, Reação",
        backLayout: "scroll",
        backTitle: "Égide Serena",
        backText: "A proteção dura apenas um instante, mas pode mudar o ritmo de uma cena. Descreva o símbolo, juramento ou foco usado para ativá-la.",
      },
    },
    {
      id: "ability_utility",
      category: "Habilidade",
      name: "Habilidade utilitária",
      summary: "Exploração",
      data: {
        template: "ability_arcane",
        kind: "ability",
        name: "Passagem Oculta",
        hp: "1",
        type: "Utilidade",
        action: "Cena",
        description: "Abra uma rota curta por sombra, reflexo ou fresta arcana.",
        upgrades: "+1 custo: leve um aliado.\n+2 custo: apague rastros recentes.",
        tags: "Exploração, Movimento",
        backLayout: "columns",
        backTitle: "Usos criativos",
        backText: "Infiltração em fortalezas.\nFuga de becos bloqueados.\nAtravessar uma sala vigiada.\nCriar entrada dramática.\n\nLimites:\nNão atravessa barreiras sagradas.\nNão substitui viagem longa.\nExige uma sombra, reflexo ou fresta.",
      },
    },
    {
      id: "ability_passive",
      category: "Habilidade",
      name: "Habilidade passiva",
      summary: "Sempre ativa",
      data: {
        template: "ability_scroll",
        kind: "ability",
        name: "Instinto de Sobrevivência",
        hp: "0",
        type: "Passiva",
        action: "Sempre ativa",
        description: "Quando entrar em uma cena perigosa, perceba um detalhe útil antes da primeira ação.",
        upgrades: "Não possui custo. Aplique uma vez por cena.",
        tags: "Passiva, Percepção",
        backLayout: "free_text",
        backTitle: "Instinto de Sobrevivência",
        backText: "Use para destacar sinais de emboscada, armadilhas, terreno instável ou tensão social. A informação deve ser útil, mas não resolver a cena sozinha.",
      },
    },
    {
      id: "ability_legendary",
      category: "Habilidade",
      name: "Habilidade lendária",
      summary: "Momento decisivo",
      data: {
        template: "ability_arcane",
        kind: "ability",
        name: "Veredito dos Astros",
        hp: "5",
        type: "Lendária",
        action: "Ação completa",
        description: "Declare um presságio e force a cena a responder com poder raro.",
        upgrades: "+2 custo: escolha um segundo efeito menor.\n+3 custo: afeta todos os inimigos no cenário.",
        tags: "Lendária, Arcano",
        backLayout: "detailed",
        backTitle: "Veredito dos Astros",
        backSubtitle: "Poder lendário",
        backText: "Use apenas em momentos decisivos. A habilidade deve mudar o campo, revelar uma verdade ou encerrar uma ameaça secundária.",
        backAbilities: "Efeitos sugeridos:\nCegar uma criatura sombria.\nRomper um ritual.\nSalvar um aliado de consequência fatal.\nAbrir passagem impossível.",
      },
    },
    {
      id: "ability_arcane_spell",
      category: "Habilidade",
      name: "Magia arcana",
      summary: "Runas e controle",
      data: {
        template: "ability_arcane",
        kind: "ability",
        name: "Selo de Gravidade",
        hp: "2",
        type: "Magia arcana",
        action: "Ação padrão",
        description: "Crie um selo no chão que puxa criaturas para o centro da área.",
        upgrades: "+1 custo: aumenta a área.\n+2 custo: prende alvos leves por uma rodada.",
        tags: "Arcano, Controle",
        backLayout: "abilities",
        backTitle: "Selo de Gravidade",
        backAbilities: "Ativação: escolha um ponto visível em alcance médio.\n\nEfeito: criaturas próximas são puxadas e têm deslocamento reduzido.\n\nAprimoramento: com custo extra, o selo permanece até o fim da rodada seguinte.",
      },
    },
  ];

  const hpStyles = {
    blue: ["#f5ffff", "#54c7ec", "#1e4c8d"],
    red: ["#ffe0c0", "#d85b3e", "#6d1f25"],
    gold: ["#fff6b8", "#d7aa4b", "#6f4c1f"],
    skull: ["#f3efe4", "#8d8d88", "#252525"],
    purple: ["#f3d3ff", "#8b4fd1", "#2b1b3f"],
    metal: ["#f6f7f8", "#8d969a", "#2a2d30"],
    scroll: ["#fff4cf", "#c5a36d", "#6b4a28"],
  };

  const frameStyles = {
    fantasy: { label: "Fantasia", color: "#d7aa4b", pattern: "runes" },
    medieval: { label: "Medieval", color: "#9a6b44", pattern: "rivets" },
    dark: { label: "Sombria", color: "#5a5266", pattern: "smoke" },
    magic: { label: "Mágica", color: "#5aaed2", pattern: "runes" },
    scifi: { label: "Sci-fi", color: "#76d8d7", pattern: "circuit" },
  };

  const builtinDefaults = clonePlain(NPC_LAYOUT);

  const state = {
    cards: [],
    activeId: null,
    side: "front",
    selected: "mainImage",
    dragging: null,
    history: [],
    redo: [],
    clipboard: null,
  };

  let canvas;
  let ctx;
  let textEditor = null;
  const els = {};
  const imageCache = new Map();

  function init() {
    canvas = document.getElementById("cardCanvas");
    ctx = canvas.getContext("2d");

    [
      "cardGallery", "cardPresetGallery", "cardExamplePreset", "cardNew", "cardExample", "cardDuplicate", "cardDelete", "cardSideFront", "cardSideBack",
      "cardKind", "cardHp", "cardShield", "cardType", "cardName", "cardAction", "cardDescription",
      "cardUpgrades", "cardTags", "cardTextColor", "cardPanelColor", "cardImageInput",
      "cardBgColor", "cardBgAccent", "cardBgImageInput", "cardStatus", "cardDuplicateLayer", "cardExportBack",
      "cardExportFront", "cardExportScale", "cardExportAll", "cardTemplates", "cardThemePacks", "cardHpStyle",
      "cardHpColor", "cardFrameStyle", "cardFrameColor", "cardFrameInput", "cardBackModeDefault",
      "cardBackModeFree", "cardBackLayout", "cardBackTitle", "cardBackSubtitle", "cardBackText",
      "cardBackAbilities", "cardBackNotes", "cardBackFontSize", "cardBackLineHeight", "cardBackAlign",
      "cardBackAddAbility", "cardBackAddBlock", "cardBackAddSeparator", "cardBackContinue", "cardBackClear",
      "cardLayers",
      "cardAddText", "cardAddShape", "cardExtraImageInput", "cardLayerText", "cardStickerGallery",
      "cardObjectSize", "cardObjectRotation", "cardObjectColor", "cardTextSmaller", "cardTextBigger",
      "cardLayerForward", "cardLayerBackward", "cardDeleteLayer", "cardPrintPerPage", "cardPrint",
      "cardDropZone",
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });

    buildTemplates();
    buildThemePacks();
    buildCardPresetGallery();
    buildStickers();
    loadCards();
    bindEvents();
    syncControls();
    renderGallery();
    renderLayers();
    renderCard();
    pushHistory();
  }

  function bindEvents() {
    els.cardNew.addEventListener("click", newCard);
    els.cardExample.addEventListener("click", createExampleCard);
    els.cardDuplicate.addEventListener("click", duplicateCard);
    els.cardDelete.addEventListener("click", deleteCard);
    els.cardGallery.addEventListener("change", () => {
      state.activeId = els.cardGallery.value;
      state.selected = "mainImage";
      syncControls();
      renderGallery();
      renderLayers();
      renderCard();
    });
    els.cardSideFront.addEventListener("click", () => setSide("front"));
    els.cardSideBack.addEventListener("click", () => setSide("back"));
    els.cardBackModeDefault.addEventListener("click", () => setBackMode("default"));
    els.cardBackModeFree.addEventListener("click", () => setBackMode("free"));

    [
      ["cardKind", "kind"],
      ["cardHp", "hp"],
      ["cardShield", "shield"],
      ["cardType", "type"],
      ["cardName", "name"],
      ["cardAction", "action"],
      ["cardDescription", "description"],
      ["cardUpgrades", "upgrades"],
      ["cardTags", "tags"],
      ["cardBackLayout", "backLayout"],
      ["cardBackTitle", "backTitle"],
      ["cardBackSubtitle", "backSubtitle"],
      ["cardBackText", "backText"],
      ["cardBackAbilities", "backAbilities"],
      ["cardBackNotes", "backNotes"],
      ["cardBackFontSize", "backFontSize"],
      ["cardBackLineHeight", "backLineHeight"],
      ["cardBackAlign", "backAlign"],
    ].forEach(([id, key]) => {
      els[id].addEventListener(["cardKind", "cardBackLayout", "cardBackAlign"].includes(id) ? "change" : "input", () => {
        activeCard()[key] = ["cardBackFontSize", "cardBackLineHeight"].includes(id) ? Number(els[id].value) : els[id].value;
        if (id === "cardKind") applyKind(activeCard(), els[id].value);
        saveAndRender();
      });
    });

    els.cardBackAddAbility.addEventListener("click", addBackAbility);
    els.cardBackAddBlock.addEventListener("click", addBackBlock);
    els.cardBackAddSeparator.addEventListener("click", addBackSeparator);
    els.cardBackContinue.addEventListener("click", continueOnBack);
    els.cardBackClear.addEventListener("click", clearBackContent);

    [
      ["cardBgColor", "bgColor"],
      ["cardBgAccent", "bgAccent"],
      ["cardTextColor", "textColor"],
      ["cardPanelColor", "panelColor"],
      ["cardHpStyle", "hpStyle"],
      ["cardHpColor", "hpColor"],
      ["cardFrameStyle", "frameStyle"],
      ["cardFrameColor", "frameColor"],
    ].forEach(([id, key]) => {
      els[id].addEventListener("input", () => {
        activeCard()[key] = els[id].value;
        saveAndRender();
      });
    });

    els.cardImageInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      readFile(file).then((src) => {
        const side = activeSide();
        side.imageSrc = src;
        side.imageProps = { x: 0, y: 0, scale: 1, rotation: 0 };
        state.selected = "mainImage";
        saveAndRender("Imagem carregada");
      });
    });

    els.cardBgImageInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      readFile(file).then((src) => {
        activeCard().bgImageSrc = src;
        activeCard().bgImageProps = { x: 0, y: 0, scale: 1, rotation: 0 };
        state.selected = "background";
        saveAndRender("Fundo personalizado carregado");
      });
    });

    els.cardFrameInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      readFile(file).then((src) => {
        activeCard().customFrameSrc = src;
        state.selected = "frame";
        saveAndRender("Moldura personalizada carregada");
      });
    });

    els.cardAddText.addEventListener("click", addTextLayer);
    els.cardAddShape.addEventListener("click", addShapeLayer);
    els.cardExtraImageInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      readFile(file).then((src) => addImageLayer(src, "Imagem extra"));
    });
    els.cardLayerText.addEventListener("input", updateSelectedText);
    els.cardObjectSize.addEventListener("input", () => {
      const target = selectedTransform();
      if (!target) return;
      target.scale = Number(els.cardObjectSize.value);
      saveAndRender();
    });
    els.cardObjectRotation.addEventListener("input", () => {
      const target = selectedTransform();
      if (!target) return;
      target.rotation = degreesToRadians(Number(els.cardObjectRotation.value));
      saveAndRender();
    });
    els.cardObjectColor.addEventListener("input", () => {
      const layer = selectedLayer();
      if (!layer) return;
      layer.color = els.cardObjectColor.value;
      saveAndRender();
    });

    els.cardTextSmaller.addEventListener("click", () => nudgeTextSize(-4));
    els.cardTextBigger.addEventListener("click", () => nudgeTextSize(4));
    els.cardLayerForward.addEventListener("click", () => moveSelectedLayer(1));
    els.cardLayerBackward.addEventListener("click", () => moveSelectedLayer(-1));
    els.cardDuplicateLayer.addEventListener("click", duplicateSelectedLayer);
    els.cardDeleteLayer.addEventListener("click", deleteSelectedLayer);
    els.cardExportFront.addEventListener("click", () => exportSide("front"));
    els.cardExportBack.addEventListener("click", () => exportSide("back"));
    els.cardExportAll.addEventListener("click", exportAll);
    els.cardPrint.addEventListener("click", exportPrint);

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKeyDown);
    els.cardLayers.addEventListener("click", onLayerClick);
    setupDropZone();
  }

  function buildTemplates() {
    CARD_TEMPLATES.forEach((template) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "template-button";
      button.style.setProperty("--template-gradient", template.swatch);
      button.innerHTML = `<span>${template.label}</span><small>${template.type === "ability" ? "Habilidade" : template.detail}</small>`;
      button.addEventListener("click", () => {
        const card = activeCard();
        card.themePack = "";
        applyTemplate(card, template, true);
        saveAndRender(`Preset: ${template.label}`);
      });
      els.cardTemplates.appendChild(button);
    });
  }

  function buildThemePacks() {
    CARD_THEME_PACKS.forEach((pack) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "template-button";
      const template = templates[pack.template] || templates.warrior;
      button.style.setProperty("--template-gradient", template.swatch);
      button.innerHTML = `<span>${pack.label}</span><small>${pack.detail}</small>`;
      button.addEventListener("click", () => {
        const card = activeCard();
        card.themePack = pack.id;
        applyTemplate(card, template, true);
        if (!card.type || ["Guerreiro", "Personagem", "Habilidade"].includes(card.type)) card.type = pack.defaultType;
        saveAndRender(`Tema: ${pack.label}`);
      });
      els.cardThemePacks.appendChild(button);
    });
  }

  function buildCardPresetGallery() {
    if (!els.cardPresetGallery) return;
    CARD_SAMPLE_PRESETS.forEach((preset) => {
      const template = templates[preset.data.template] || templates.adventurer;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "preset-card card-preset-card";
      button.dataset.cardPreset = preset.id;
      button.style.setProperty("--preset-gradient", template.swatch);
      button.innerHTML = `
        <span class="preset-preview card-mini-preview">
          <span class="mini-card-frame"></span>
          <span class="mini-card-art"></span>
          <span class="mini-card-panel"></span>
        </span>
        <span class="preset-meta">
          <strong>${escapeHtml(preset.name)}</strong>
          <small>${escapeHtml(preset.category)} • ${escapeHtml(preset.summary)}</small>
        </span>
        <span class="preset-action">Aplicar</span>
      `;
      button.addEventListener("click", () => createPresetCard(preset.id));
      els.cardPresetGallery.appendChild(button);
    });
  }

  function buildStickers() {
    STICKERS.forEach((sticker) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = sticker;
      button.addEventListener("click", () => addStickerLayer(sticker));
      els.cardStickerGallery.appendChild(button);
    });
  }

  function setupDropZone() {
    ["dragenter", "dragover"].forEach((eventName) => {
      els.cardDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        els.cardDropZone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach((eventName) => {
      els.cardDropZone.addEventListener(eventName, () => els.cardDropZone.classList.remove("drag-over"));
    });
    els.cardDropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      const files = Array.from(event.dataTransfer.files || []).filter((file) => file.type.startsWith("image/"));
      if (!files.length) return;
      readFile(files[0]).then((src) => {
        if (state.selected === "background") {
          activeCard().bgImageSrc = src;
          saveAndRender("Fundo adicionado");
        } else if (state.selected === "mainImage" && !activeSide().imageSrc) {
          activeSide().imageSrc = src;
          saveAndRender("Imagem principal adicionada");
        } else {
          addImageLayer(src, "Imagem solta");
        }
      });
    });
  }

  function loadCards() {
    clearLegacyStorage();
    state.cards = [createCard()];
    state.activeId = state.cards[0].id;
  }

  function saveCards() {
    clearLegacyStorage();
  }

  function clearLegacyStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(OLD_STORAGE_KEY);
    } catch {
      // Sessao temporaria: armazenamento local indisponivel nao deve bloquear o editor.
    }
  }

  function createCard(overrides = {}) {
    const template = templates[overrides.template] || templates.adventurer;
    return normalizeCard({
      id: makeId(),
      kind: template.type,
      name: "",
      hp: "",
      shield: "",
      type: "",
      action: "",
      description: "",
      upgrades: "",
      tags: "",
      template: template.id,
      front: createSide(),
      back: createSide(),
      ...overrides,
    });
  }

  function createSampleCard() {
    const preset = els.cardExamplePreset ? els.cardExamplePreset.value : "npc";
    const aliases = {
      npc: "npc_common",
      npc_skills: "ally_important",
    };
    const id = aliases[preset] || preset;
    const sample = CARD_SAMPLE_PRESETS.find((item) => item.id === id) || CARD_SAMPLE_PRESETS[0];
    return createCard(sample.data);
  }

  function normalizeCard(card) {
    const source = card && typeof card === "object" ? card : {};
    const template = templates[source.template] || templates.adventurer;
    const kind = ["npc", "ability"].includes(source.kind) ? source.kind : template.type || "npc";
    const hpStyle = hpStyles[source.hpStyle] ? source.hpStyle : (template.hpStyle || "gold");
    const hpColor = parseHexColor(source.hpColor) ? source.hpColor : hpStyles[hpStyle][1];
    const panelSource = textValue(source.panel || template.panel, template.panel, 120);
    const normalized = {
      id: textValue(source.id || makeId(), makeId(), 120),
      kind,
      template: templates[source.template] ? source.template : template.id,
      themePack: textValue(source.themePack, "", 120),
      name: textValue(source.name),
      hp: textValue(source.hp, "", 80),
      shield: textValue(source.shield, "", 80),
      type: textValue(source.type, "", 160),
      action: textValue(source.action, "", 160),
      description: textValue(source.description),
      upgrades: textValue(source.upgrades),
      tags: textValue(source.tags),
      backLayout: ["free_text", "abilities", "ability_detail", "two_columns", "scroll"].includes(source.backLayout) ? source.backLayout : "free_text",
      backTitle: textValue(source.backTitle, "", 180),
      backSubtitle: textValue(source.backSubtitle, "", 180),
      backText: textValue(source.backText),
      backAbilities: textValue(source.backAbilities),
      backNotes: textValue(source.backNotes),
      backFontSize: clampNumber(source.backFontSize, 21, 8, 80),
      backLineHeight: clampNumber(source.backLineHeight, 1.28, 0.8, 2.5),
      backAlign: ["left", "center", "right"].includes(source.backAlign) ? source.backAlign : "left",
      bgColor: parseHexColor(source.bgColor) ? source.bgColor : template.bg[0],
      bgAccent: parseHexColor(source.bgAccent) ? source.bgAccent : template.bg[1],
      bgImageSrc: safeDataUrl(source.bgImageSrc),
      bgImageProps: normalizeLayerTransform(source.bgImageProps, { x: 0, y: 0, scale: 1, rotation: 0 }),
      frameColor: parseHexColor(source.frameColor) ? source.frameColor : template.frame,
      accent: parseHexColor(source.accent) ? source.accent : template.accent,
      panel: panelSource,
      panelColor: parseHexColor(source.panelColor) ? source.panelColor : cssColorToHex(panelSource),
      panelOpacity: normalizeOpacity(source.panelOpacity, cssColorAlpha(panelSource)),
      textColor: parseHexColor(source.textColor) ? source.textColor : template.text,
      hpStyle,
      hpColor,
      frameStyle: textValue(source.frameStyle || template.frameStyle || "fantasy", "fantasy", 80),
      customFrameSrc: safeDataUrl(source.customFrameSrc),
      backMode: source.backMode === "custom" ? "custom" : "default",
      builtins: normalizeBuiltins(source.builtins, template, kind),
      front: normalizeSide(source.front),
      back: normalizeSide(source.back),
    };

    normalized.back.layers = normalized.back.layers.filter((layer) => !isLegacyBackDecoration(layer));
    return normalized;
  }

  function isLegacyBackDecoration(layer) {
    if (!layer) return false;
    const legacyForgeText = layer.type === "text" && String(layer.text || layer.label || "").trim().toUpperCase() === "RPG FORGE";
    const legacySeal = layer.type === "shape" && layer.label === "Selo" && layer.shape === "diamond";
    return legacyForgeText || legacySeal;
  }

  function normalizeSide(side) {
    const value = side && typeof side === "object" ? side : createSide();
    return {
      imageSrc: safeDataUrl(value.imageSrc),
      imageProps: normalizeLayerTransform(value.imageProps, { x: 0, y: 0, scale: 1, rotation: 0 }),
      layers: Array.isArray(value.layers) ? value.layers.slice(0, MAX_CARD_LAYERS).map(normalizeImportedCardLayer).filter(Boolean) : [],
    };
  }

  function createSide() {
    return {
      imageSrc: "",
      imageProps: { x: 0, y: 0, scale: 1, rotation: 0 },
      layers: [],
    };
  }

  function applyTemplate(card, template, updateLayout = false) {
    card.template = template.id;
    card.kind = template.type || "npc";
    card.bgColor = template.bg[0];
    card.bgAccent = template.bg[1];
    card.frameColor = template.frame;
    card.accent = template.accent;
    card.panel = template.panel;
    card.panelColor = cssColorToHex(template.panel);
    card.panelOpacity = cssColorAlpha(template.panel);
    card.textColor = template.text;
    card.hpStyle = template.hpStyle;
    card.hpColor = hpStyles[template.hpStyle][1];
    card.frameStyle = template.frameStyle;
    if (updateLayout) applyTemplateLayout(card, template);
  }

  function applyKind(card, kind) {
    const current = templates[card.template] || templates.adventurer;
    if (current.type === kind) {
      card.kind = kind;
      applyTemplateLayout(card, current);
      return;
    }
    const next = CARD_TEMPLATES.find((template) => template.type === kind) || CARD_TEMPLATES[0];
    card.themePack = "";
    applyTemplate(card, next, true);
  }

  function applyTemplateLayout(card, template) {
    const layout = template.layout || (template.type === "ability" ? ABILITY_LAYOUT : NPC_LAYOUT);
    const previous = card.builtins || {};
    card.builtins = clonePlain(layout);
    Object.entries(previous).forEach(([id, value]) => {
      if (!card.builtins[id]) card.builtins[id] = clonePlain(value);
    });
  }

  function normalizeBuiltins(existing, template, kind) {
    const layout = template.layout || (kind === "ability" ? ABILITY_LAYOUT : NPC_LAYOUT);
    const builtins = clonePlain(layout);
    Object.entries(existing || {}).forEach(([id, value]) => {
      if (builtins[id] && value && typeof value === "object") builtins[id] = normalizeLayerTransform(value, builtins[id]);
    });
    return builtins;
  }

  function textValue(value, fallback = "", limit = MAX_PROJECT_STRING_CHARS) {
    return value === undefined || value === null ? fallback : String(value).slice(0, limit);
  }

  function clonePlain(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function activeCard() {
    return state.cards.find((card) => card.id === state.activeId) || state.cards[0];
  }

  function activeSide() {
    return activeCard()[state.side];
  }

  function setSide(side) {
    state.side = side;
    state.selected = side === "back" && activeCard().backMode === "default" ? "background" : "mainImage";
    syncControls();
    renderLayers();
    renderCard();
  }

  function setBackMode(mode) {
    activeCard().backMode = mode;
    saveAndRender(mode === "default" ? "Verso padrão" : "Verso livre");
  }

  function newCard() {
    const card = createCard();
    state.cards.push(card);
    state.activeId = card.id;
    state.side = "front";
    state.selected = "mainImage";
    saveAndRender("Novo card limpo criado");
  }

  function createExampleCard() {
    const card = createSampleCard();
    state.cards.push(card);
    state.activeId = card.id;
    state.side = "front";
    state.selected = "mainImage";
    saveAndRender("Card de exemplo criado");
  }

  function createPresetCard(presetId) {
    const preset = CARD_SAMPLE_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    const card = createCard(preset.data);
    state.cards.push(card);
    state.activeId = card.id;
    state.side = "front";
    state.selected = "mainImage";
    saveAndRender(`Preset criado: ${preset.name}`);
  }

  function duplicateCard() {
    const clone = JSON.parse(JSON.stringify(activeCard()));
    clone.id = makeId();
    clone.name = clone.name ? `${clone.name} copia` : "";
    state.cards.push(clone);
    state.activeId = clone.id;
    state.selected = "mainImage";
    saveAndRender("Card duplicado");
  }

  function deleteCard() {
    if (state.cards.length <= 1) state.cards = [createCard()];
    else state.cards = state.cards.filter((card) => card.id !== state.activeId);
    state.activeId = state.cards[0].id;
    state.selected = "mainImage";
    saveAndRender("Card excluido");
  }

  function addTextLayer() {
    const text = els.cardLayerText.value.trim() || "Novo texto";
    const layer = {
      id: makeId(),
      type: "text",
      label: text,
      text,
      x: CARD_W / 2,
      y: state.side === "front" ? 828 : 650,
      size: 42,
      scale: 1,
      rotation: 0,
      color: els.cardObjectColor.value,
      font: "Georgia, serif",
      align: "center",
      visible: true,
      locked: false,
    };
    activeSide().layers.push(layer);
    state.selected = layer.id;
    saveAndRender("Texto adicionado");
  }

  function addShapeLayer() {
    const layer = {
      id: makeId(),
      type: "shape",
      label: "Forma",
      x: CARD_W / 2,
      y: state.side === "front" ? 800 : 520,
      width: 180,
      height: 96,
      scale: 1,
      rotation: 0,
      color: els.cardObjectColor.value,
      shape: "rect",
      visible: true,
      locked: false,
    };
    activeSide().layers.push(layer);
    state.selected = layer.id;
    saveAndRender("Forma adicionada");
  }

  function addStickerLayer(sticker) {
    const layer = {
      id: makeId(),
      type: "sticker",
      label: `Sticker ${sticker}`,
      sticker,
      x: CARD_W / 2,
      y: state.side === "front" ? 230 : 520,
      size: 70,
      scale: 1,
      rotation: 0,
      color: "#ffffff",
      visible: true,
      locked: false,
    };
    activeSide().layers.push(layer);
    state.selected = layer.id;
    saveAndRender("Sticker adicionado");
  }

  function addImageLayer(src, label) {
    const layer = {
      id: makeId(),
      type: "image",
      label,
      src,
      x: CARD_W / 2,
      y: CARD_H / 2,
      width: 220,
      height: 220,
      scale: 1,
      rotation: 0,
      color: "#ffffff",
      visible: true,
      locked: false,
    };
    ensureImage(src).then(() => {
      const image = getCachedImage(src);
      if (image) layer.height = Math.max(70, layer.width * (image.height / image.width));
      activeSide().layers.push(layer);
      state.selected = layer.id;
      saveAndRender(`${label} adicionada`);
    });
  }

  function updateSelectedText() {
    const layer = selectedLayer();
    if (!layer || layer.type !== "text") return;
    layer.text = els.cardLayerText.value;
    layer.label = layer.text || "Texto";
    saveAndRender();
  }

  function nudgeTextSize(delta) {
    const layer = selectedLayer();
    if (!layer || layer.type !== "text") return;
    layer.size = clamp(layer.size + delta, 12, 160);
    saveAndRender();
  }

  function duplicateSelectedLayer() {
    const layer = selectedLayer();
    if (!layer) return;
    const clone = cloneLayer(layer);
    clone.id = makeId();
    clone.x += 28;
    clone.y += 28;
    clone.label = `${clone.label || layerName(clone)} copia`;
    activeSide().layers.push(clone);
    state.selected = clone.id;
    saveAndRender("Camada duplicada");
  }

  function deleteSelectedLayer() {
    const card = activeCard();
    if (isBuiltin(state.selected)) {
      if (card.builtins[state.selected].locked) return;
      card.builtins[state.selected].visible = false;
      saveAndRender("Camada escondida");
      return;
    }
    const side = activeSide();
    side.layers = side.layers.filter((layer) => layer.id !== state.selected || layer.locked);
    state.selected = "mainImage";
    saveAndRender("Camada excluida");
  }

  function moveSelectedLayer(direction) {
    const layers = activeSide().layers;
    const index = layers.findIndex((layer) => layer.id === state.selected);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= layers.length) return;
    const [layer] = layers.splice(index, 1);
    layers.splice(target, 0, layer);
    saveAndRender();
  }

  function onLayerClick(event) {
    const button = event.target.closest("button");
    const row = event.target.closest(".layer-item");
    if (!row) return;
    const id = row.dataset.layerId;
    const action = button ? button.dataset.layerAction : "";
    if (!action) {
      state.selected = id;
      syncLayerControls();
      renderLayers();
      renderCard();
      return;
    }

    const target = layerState(id);
    if (!target) return;
    if (action === "visible") target.visible = !target.visible;
    if (action === "lock") target.locked = !target.locked;
    if (action === "delete") {
      state.selected = id;
      deleteSelectedLayer();
      return;
    }
    if (action === "duplicate") {
      state.selected = id;
      duplicateSelectedLayer();
      return;
    }
    saveAndRender();
  }

  function selectedLayer() {
    return activeSide().layers.find((layer) => layer.id === state.selected) || null;
  }

  function selectedTransform() {
    const card = activeCard();
    if (state.selected === "mainImage") return activeSide().imageProps;
    if (state.selected === "background") return card.bgImageProps;
    if (isBuiltin(state.selected)) return card.builtins[state.selected];
    const layer = selectedLayer();
    if (layer) return layer;
    return null;
  }

  function layerState(id) {
    const card = activeCard();
    if (isBuiltin(id)) return card.builtins[id];
    return activeSide().layers.find((layer) => layer.id === id);
  }

  function isBuiltin(id) {
    return Object.prototype.hasOwnProperty.call(builtinDefaults, id);
  }

  function saveAndRender(message) {
    saveCards();
    pushHistory();
    syncControls();
    renderGallery();
    renderTemplates();
    renderThemePacks();
    renderLayers();
    renderCard();
    if (message) setStatus(message);
  }

  function syncControls() {
    const card = activeCard();
    els.cardKind.value = card.kind || "npc";
    els.cardHp.value = card.hp;
    els.cardShield.value = card.shield;
    els.cardType.value = card.type;
    els.cardName.value = card.name;
    els.cardAction.value = card.action;
    els.cardDescription.value = card.description;
    els.cardUpgrades.value = card.upgrades;
    els.cardTags.value = card.tags;
    els.cardBackLayout.value = card.backLayout || "free_text";
    els.cardBackTitle.value = card.backTitle;
    els.cardBackSubtitle.value = card.backSubtitle;
    els.cardBackText.value = card.backText;
    els.cardBackAbilities.value = card.backAbilities;
    els.cardBackNotes.value = card.backNotes;
    els.cardBackFontSize.value = card.backFontSize;
    els.cardBackLineHeight.value = card.backLineHeight;
    els.cardBackAlign.value = card.backAlign;
    els.cardTextColor.value = card.textColor;
    els.cardPanelColor.value = card.panelColor;
    els.cardBgColor.value = card.bgColor;
    els.cardBgAccent.value = card.bgAccent;
    els.cardHpStyle.value = card.hpStyle;
    els.cardHpColor.value = card.hpColor;
    els.cardFrameStyle.value = card.frameStyle;
    els.cardFrameColor.value = card.frameColor;
    els.cardSideFront.classList.toggle("active", state.side === "front");
    els.cardSideBack.classList.toggle("active", state.side === "back");
    els.cardBackModeDefault.classList.toggle("active", card.backMode === "default");
    els.cardBackModeFree.classList.toggle("active", card.backMode === "free");
    syncFieldVisibility(card);
    syncLayerControls();
  }

  function addBackAbility() {
    const card = activeCard();
    const addition = "Nova habilidade: descreva gatilho, alcance e efeito.";
    card.backLayout = card.backLayout === "free_text" ? "abilities" : card.backLayout;
    card.backAbilities = appendBlock(card.backAbilities, addition);
    card.backTitle = card.backTitle || "Habilidades";
    saveAndRender("Habilidade adicionada ao verso");
  }

  function addBackBlock() {
    const card = activeCard();
    card.backText = appendBlock(card.backText, "Novo bloco de texto.");
    saveAndRender("Bloco adicionado ao verso");
  }

  function addBackSeparator() {
    const card = activeCard();
    card.backText = `${card.backText || ""}${card.backText ? "\n" : ""}---\n`;
    saveAndRender("Separador adicionado");
  }

  function continueOnBack() {
    const card = activeCard();
    const text = card.description.trim();
    if (!text) {
      setSide("back");
      setStatus("Verso pronto para continuar");
      return;
    }
    card.backLayout = card.backLayout || "free_text";
    card.backTitle = card.backTitle || "Continuação";
    card.backText = appendBlock(card.backText, `Continuação:\n${text}`);
    state.side = "back";
    state.selected = "background";
    saveAndRender("Texto copiado para o verso");
  }

  function clearBackContent() {
    const card = activeCard();
    card.backTitle = "";
    card.backSubtitle = "";
    card.backText = "";
    card.backAbilities = "";
    card.backNotes = "";
    saveAndRender("Verso limpo");
  }

  function appendBlock(current, addition) {
    return current ? `${current.trim()}\n\n${addition}` : addition;
  }

  function syncFieldVisibility(card) {
    const template = templates[card.template] || templates.adventurer;
    const fields = new Set(template.fields || []);
    document.querySelectorAll("[data-card-field]").forEach((element) => {
      const field = element.dataset.cardField;
      element.classList.toggle("field-hidden", !fields.has(field));
    });
  }

  function syncLayerControls() {
    const target = selectedTransform();
    if (target) {
      els.cardObjectSize.value = target.scale || 1;
      els.cardObjectRotation.value = Math.round(radiansToDegrees(target.rotation || 0));
    }
    const layer = selectedLayer();
    if (layer) {
      els.cardObjectColor.value = layer.color || activeCard().accent;
      els.cardLayerText.value = layer.type === "text" ? layer.text : "";
    } else {
      els.cardLayerText.value = "";
    }
  }

  function renderGallery() {
    els.cardGallery.innerHTML = "";
    if (els.cardGallery.tagName === "SELECT") {
      state.cards.forEach((card, index) => {
        const option = document.createElement("option");
        option.value = card.id;
        option.textContent = `${card.name || `Card ${index + 1}`} — ${(templates[card.template] || templates.adventurer).label}`;
        option.selected = card.id === state.activeId;
        els.cardGallery.appendChild(option);
      });
      return;
    }
    state.cards.forEach((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `gallery-item${card.id === state.activeId ? " active" : ""}`;
      button.innerHTML = `<span>${escapeHtml(card.name || `Card ${index + 1}`)}</span><small>${escapeHtml((templates[card.template] || templates.adventurer).label)}</small>`;
      button.addEventListener("click", () => {
        state.activeId = card.id;
        state.selected = "mainImage";
        syncControls();
        renderGallery();
        renderLayers();
        renderCard();
      });
      els.cardGallery.appendChild(button);
    });
  }

  function renderTemplates() {
    const current = activeCard().template;
    Array.from(els.cardTemplates.children).forEach((button, index) => {
      const id = templateIds[index];
      button.classList.toggle("active", id === current);
    });
  }

  function renderThemePacks() {
    const current = activeCard().themePack;
    Array.from(els.cardThemePacks.children).forEach((button, index) => {
      const id = themePackIds[index];
      button.classList.toggle("active", id === current);
    });
  }

  function renderLayers() {
    els.cardLayers.innerHTML = "";
    const builtinIds =
      state.side === "front"
        ? activeFrontBuiltinIds()
        : activeCard().backMode === "default"
          ? ["frame", "background"]
          : ["frame", "mainImage", "background"];

    const rows = builtinIds.map((id) => ({ id, label: builtinLabel(id), type: "Campo", state: activeCard().builtins[id] }));
    activeSide().layers.slice().reverse().forEach((layer) => rows.push({ id: layer.id, label: layer.label || layerName(layer), type: layerName(layer), state: layer }));

    rows.forEach((row) => {
      const layerStateValue = row.state || { visible: true, locked: false };
      const item = document.createElement("div");
      item.className = `layer-item${row.id === state.selected ? " active" : ""}${layerStateValue.visible === false ? " hidden" : ""}${layerStateValue.locked ? " locked" : ""}`;
      item.dataset.layerId = row.id;
      item.innerHTML = `
        <div class="layer-title"><span>${escapeHtml(row.label)}</span><small>${escapeHtml(row.type)}</small></div>
        <div class="layer-actions">
          <button type="button" data-layer-action="visible">${layerStateValue.visible === false ? "–" : "👁"}</button>
          <button type="button" data-layer-action="lock">${layerStateValue.locked ? "🔒" : "🔓"}</button>
          <button type="button" data-layer-action="duplicate">⧉</button>
          <button type="button" data-layer-action="delete">×</button>
        </div>
      `;
      els.cardLayers.appendChild(item);
    });
  }

  function activeFrontBuiltinIds() {
    const template = templates[activeCard().template] || templates.adventurer;
    const fieldMap = {
      hp: "hp",
      shield: "shield",
      image: "mainImage",
      name: "name",
      type: "type",
      action: "action",
      description: "description",
      upgrades: "upgrades",
      tags: "tags",
    };
    const ids = ["frame"];
    (template.fields || []).forEach((field) => {
      const id = fieldMap[field];
      if (id && !ids.includes(id)) ids.push(id);
    });
    ids.push("background");
    return ids;
  }

  function hitFrontBuiltinIds() {
    const visibleIds = new Set(activeFrontBuiltinIds());
    const priority = ["hp", "shield", "name", "type", "action", "description", "upgrades", "tags", "mainImage"];
    return priority.filter((id) => visibleIds.has(id)).concat(["background", "frame"]);
  }

  function renderCard(options = {}) {
    const selection = options.selection !== false;
    const card = activeCard();
    ctx.clearRect(0, 0, CARD_W, CARD_H);
    drawBackground(card);
    drawFrame(card);

    if (state.side === "front") drawFront(card);
    else drawBack(card);

    activeSide().layers.forEach((layer) => {
      if (layer.visible !== false) drawLayer(layer);
    });
    if (selection) drawSelectionOverlay();
  }

  function drawBackground(card) {
    if (card.builtins.background.visible === false) return;
    ctx.save();
    roundedPath(18, 18, CARD_W - 36, CARD_H - 36, 38);
    ctx.clip();

    const gradient = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    gradient.addColorStop(0, card.bgColor);
    gradient.addColorStop(0.54, card.bgAccent);
    gradient.addColorStop(1, "#101116");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    const bg = getCachedImage(card.bgImageSrc);
    if (bg) drawImageCover(bg, card.bgImageProps, { x: 18, y: 18, w: CARD_W - 36, h: CARD_H - 36 }, 0.72);

    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let x = -CARD_H; x < CARD_W; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + CARD_H, CARD_H);
      ctx.stroke();
    }
    drawTemplateTexture(card);
    ctx.restore();
  }

  function drawFrame(card) {
    if (card.builtins.frame.visible === false) return;
    const frame = frameStyles[card.frameStyle] || frameStyles.fantasy;
    const color = card.frameColor || frame.color;
    ctx.save();
    const frameGradient = ctx.createLinearGradient(18, 18, CARD_W - 18, CARD_H - 18);
    frameGradient.addColorStop(0, mixHexColor(color, "#ffffff", 0.34));
    frameGradient.addColorStop(0.48, color);
    frameGradient.addColorStop(1, mixHexColor(color, "#000000", 0.48));
    roundedPath(18, 18, CARD_W - 36, CARD_H - 36, 38);
    ctx.lineWidth = 18;
    ctx.strokeStyle = frameGradient;
    ctx.shadowColor = color;
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 8;
    ctx.stroke();
    ctx.shadowOffsetY = 0;

    roundedPath(28, 28, CARD_W - 56, CARD_H - 56, 32);
    ctx.lineWidth = 7;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = hexToRgba(card.accent, 0.52);
    ctx.stroke();

    roundedPath(38, 38, CARD_W - 76, CARD_H - 76, 26);
    ctx.lineWidth = 4;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.stroke();

    roundedPath(48, 48, CARD_W - 96, CARD_H - 96, 22);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(0,0,0,0.38)";
    ctx.stroke();

    if (frame.pattern === "rivets") drawRivets(color);
    if (frame.pattern === "circuit") drawCircuitFrame();
    if (frame.pattern === "runes") drawRunicFrame(card.accent);
    drawCornerOrnaments(card);

    const custom = getCachedImage(card.customFrameSrc);
    if (custom) ctx.drawImage(custom, 0, 0, CARD_W, CARD_H);
    ctx.restore();
  }

  function drawFront(card) {
    if (card.kind === "ability") {
      drawAbilityFront(card);
      return;
    }
    drawNpcFront(card);
  }

  function drawNpcFront(card) {
    if (card.builtins.mainImage.visible !== false) drawArtBox(card);
    if (card.builtins.hp.visible !== false) drawGem(card);
    if (card.builtins.shield.visible !== false) drawShieldGem(card);
    if (card.builtins.name.visible !== false) drawNamePlate(card);
    if (card.builtins.type.visible !== false) drawTypePlate(card);
    if (card.builtins.description.visible !== false) drawDescription(card);
  }

  function drawAbilityFront(card) {
    drawAbilitySigil(card);
    if (card.builtins.hp.visible !== false) drawGem(card);
    if (card.builtins.name.visible !== false) drawNamePlate(card);
    if (card.builtins.type.visible !== false) drawTypePlate(card);
    if (card.builtins.action.visible !== false) drawActionPlate(card);
    if (card.builtins.mainImage.visible !== false) drawArtBox(card);
    if (card.builtins.description.visible !== false) drawDescription(card);
    if (card.builtins.upgrades.visible !== false) drawUpgrades(card);
    if (card.builtins.tags.visible !== false) drawTags(card);
  }

  function drawBack(card) {
    if (card.backMode === "free") {
      if (card.builtins.mainImage.visible !== false && activeSide().imageSrc) {
        drawImageCover(getCachedImage(activeSide().imageSrc), activeSide().imageProps, { x: 54, y: 54, w: CARD_W - 108, h: CARD_H - 108 }, 1);
      }
      return;
    }

    drawBackTheme(card);
    let overflow = false;
    if (card.backLayout === "abilities") overflow = drawBackAbilitiesLayout(card);
    else if (card.backLayout === "detailed") overflow = drawBackDetailedLayout(card);
    else if (card.backLayout === "columns") overflow = drawBackColumnsLayout(card);
    else if (card.backLayout === "scroll") overflow = drawBackScrollLayout(card);
    else overflow = drawBackFreeTextLayout(card);

    if (overflow && state.side === "back") {
      drawBackOverflowWarning(card);
      setStatus("Conteúdo muito grande para este verso. Reduza a fonte ou use layout em duas colunas.");
    }
  }

  function drawBackTheme(card) {
    ctx.save();
    roundedPath(54, 54, CARD_W - 108, CARD_H - 108, 30);
    ctx.clip();
    const gradient = ctx.createRadialGradient(CARD_W / 2, CARD_H / 2, 20, CARD_W / 2, CARD_H / 2, 470);
    gradient.addColorStop(0, card.bgAccent);
    gradient.addColorStop(0.65, card.bgColor);
    gradient.addColorStop(1, "#09090d");
    ctx.fillStyle = gradient;
    ctx.fillRect(54, 54, CARD_W - 108, CARD_H - 108);
    const image = getCachedImage(activeSide().imageSrc);
    if (image) drawImageCover(image, activeSide().imageProps, { x: 54, y: 54, w: CARD_W - 108, h: CARD_H - 108 }, 0.72);
    drawTemplateTexture(card);
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = card.accent;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.46;
    for (let radius = 105; radius <= 325; radius += 74) {
      ctx.beginPath();
      ctx.arc(CARD_W / 2, CARD_H / 2, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBackFreeTextLayout(card) {
    drawBackHeading(card, 96);
    return drawBackTextPanel(card, { x: 72, y: 168, w: 600, h: 780 }, card.backText || card.description || "");
  }

  function drawBackAbilitiesLayout(card) {
    drawBackHeading(card, 88);
    const abilities = parseAbilityBlocks(card.backAbilities || card.backText || "");
    const blocks = abilities.length ? abilities : [{ title: "Habilidade", body: "" }];
    const startY = 158;
    const gap = 14;
    const cols = blocks.length > 4 ? 2 : 1;
    const rows = Math.ceil(Math.min(blocks.length, 8) / cols);
    const boxW = cols === 2 ? 286 : 600;
    const boxH = Math.min(174, Math.floor((812 - gap * (rows - 1)) / rows));
    let overflow = blocks.length > 8;

    blocks.slice(0, 8).forEach((block, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const rect = { x: 72 + col * (boxW + 28), y: startY + row * (boxH + gap), w: boxW, h: boxH };
      drawBackPanel(rect, card, 16);
      ctx.save();
      ctx.fillStyle = card.accent;
      ctx.font = "900 21px Georgia, serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(block.title || "Habilidade", rect.x + 18, rect.y + 16, rect.w - 36);
      ctx.restore();
      overflow = drawWrappedTextAuto(block.body, { x: rect.x + 18, y: rect.y + 48, w: rect.w - 36, h: rect.h - 62 }, card, { size: card.backFontSize - 2, minSize: 14 }) || overflow;
    });
    return overflow;
  }

  function drawBackDetailedLayout(card) {
    drawBackHeading(card, 84);
    const effectOverflow = drawBackTextPanel(card, { x: 72, y: 168, w: 600, h: 426 }, card.backText || card.description || "", "Efeito");
    const upgradeOverflow = drawBackTextPanel(card, { x: 72, y: 616, w: 600, h: 198 }, card.backAbilities || card.upgrades || "", "Aprimoramentos");
    const noteOverflow = drawBackTextPanel(card, { x: 72, y: 836, w: 600, h: 118 }, card.backNotes || "", "Observações");
    return effectOverflow || upgradeOverflow || noteOverflow;
  }

  function drawBackColumnsLayout(card) {
    drawBackHeading(card, 88);
    const rect = { x: 72, y: 168, w: 600, h: 790 };
    drawBackPanel(rect, card, 18);
    const left = { x: rect.x + 24, y: rect.y + 28, w: 262, h: rect.h - 56 };
    const right = { x: rect.x + 314, y: rect.y + 28, w: 262, h: rect.h - 56 };
    ctx.save();
    ctx.strokeStyle = hexToRgba(card.accent, 0.38);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rect.x + rect.w / 2, rect.y + 26);
    ctx.lineTo(rect.x + rect.w / 2, rect.y + rect.h - 26);
    ctx.stroke();
    ctx.restore();
    const parts = splitTextForColumns(card.backText || card.description || "");
    const leftOverflow = drawWrappedTextAuto(parts[0], left, card, { size: card.backFontSize - 1, minSize: 13 });
    const rightOverflow = drawWrappedTextAuto(parts[1], right, card, { size: card.backFontSize - 1, minSize: 13 });
    return leftOverflow || rightOverflow;
  }

  function drawBackScrollLayout(card) {
    drawBackHeading(card, 88);
    const rect = { x: 76, y: 158, w: 592, h: 806 };
    ctx.save();
    roundedPath(rect.x, rect.y, rect.w, rect.h, 26);
    const parchment = ctx.createLinearGradient(rect.x, rect.y, rect.x + rect.w, rect.y + rect.h);
    parchment.addColorStop(0, "rgba(255,236,184,0.86)");
    parchment.addColorStop(0.5, "rgba(130,91,47,0.78)");
    parchment.addColorStop(1, "rgba(48,34,19,0.84)");
    ctx.fillStyle = parchment;
    ctx.fill();
    ctx.strokeStyle = hexToRgba(card.accent, 0.62);
    ctx.lineWidth = 4;
    ctx.stroke();
    for (let y = rect.y + 44; y < rect.y + rect.h - 30; y += 36) {
      ctx.strokeStyle = "rgba(78,50,24,0.16)";
      ctx.beginPath();
      ctx.moveTo(rect.x + 34, y);
      ctx.lineTo(rect.x + rect.w - 34, y);
      ctx.stroke();
    }
    ctx.restore();
    return drawWrappedTextAuto(card.backText || card.description || "", { x: rect.x + 42, y: rect.y + 46, w: rect.w - 84, h: rect.h - 92 }, card, { color: "#24160c", size: card.backFontSize, minSize: 14 });
  }

  function drawBackHeading(card, y) {
    const title = card.backTitle || card.name || "";
    const subtitle = card.backSubtitle || card.type || card.action || "";
    ctx.save();
    ctx.fillStyle = card.textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.72)";
    ctx.shadowBlur = 12;
    if (title) fitText(title, CARD_W / 2, y, 40, 560, card.textColor, "900", "Georgia, serif");
    if (subtitle) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = hexToRgba(card.textColor, 0.82);
      ctx.font = "800 18px system-ui, sans-serif";
      ctx.fillText(subtitle, CARD_W / 2, y + 42);
    }
    ctx.restore();
  }

  function drawBackTextPanel(card, rect, text, label = "") {
    drawBackPanel(rect, card, 18);
    let offsetY = 28;
    if (label) {
      ctx.save();
      ctx.fillStyle = card.accent;
      ctx.font = "900 18px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(label, rect.x + 24, rect.y + 20);
      ctx.restore();
      offsetY = 54;
    }
    return drawWrappedTextAuto(text, { x: rect.x + 26, y: rect.y + offsetY, w: rect.w - 52, h: rect.h - offsetY - 24 }, card);
  }

  function drawBackPanel(rect, card, radius) {
    ctx.save();
    roundedPath(rect.x, rect.y, rect.w, rect.h, radius);
    ctx.shadowColor = "rgba(0,0,0,0.42)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = hexToRgba(card.panelColor, Math.min(0.94, card.panelOpacity + 0.04));
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    const sheen = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
    sheen.addColorStop(0, "rgba(255,255,255,0.08)");
    sheen.addColorStop(0.52, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(0,0,0,0.2)");
    ctx.fillStyle = sheen;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = hexToRgba(card.accent, 0.44);
    ctx.stroke();
    ctx.restore();
  }

  function drawBackOverflowWarning(card) {
    ctx.save();
    const rect = { x: 76, y: CARD_H - 96, w: CARD_W - 152, h: 54 };
    roundedPath(rect.x, rect.y, rect.w, rect.h, 12);
    ctx.fillStyle = "rgba(120, 32, 32, 0.9)";
    ctx.fill();
    ctx.strokeStyle = hexToRgba(card.accent, 0.5);
    ctx.stroke();
    ctx.fillStyle = "#fff3df";
    ctx.font = "800 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Conteúdo muito grande para este verso.", CARD_W / 2, rect.y + 20);
    ctx.fillText("Reduza a fonte ou use layout em duas colunas.", CARD_W / 2, rect.y + 38);
    ctx.restore();
  }

  function drawArtBox(card) {
    const rect = builtinRect("mainImage");
    ctx.save();
    roundedPath(rect.x - 12, rect.y - 12, rect.w + 24, rect.h + 24, 22);
    const outer = ctx.createLinearGradient(rect.x, rect.y - 12, rect.x + rect.w, rect.y + rect.h + 12);
    outer.addColorStop(0, mixHexColor(card.frameColor, "#ffffff", 0.24));
    outer.addColorStop(0.55, card.frameColor);
    outer.addColorStop(1, mixHexColor(card.frameColor, "#000000", 0.38));
    ctx.fillStyle = outer;
    ctx.shadowColor = card.frameColor;
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 8;
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundedPath(rect.x, rect.y, rect.w, rect.h, 18);
    ctx.clip();
    ctx.fillStyle = "#11151b";
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    const image = getCachedImage(activeSide().imageSrc);
    if (image) drawImageCover(image, activeSide().imageProps, rect, 1);
    else {
      const gradient = ctx.createLinearGradient(rect.x, rect.y, rect.x + rect.w, rect.y + rect.h);
      gradient.addColorStop(0, "rgba(255,255,255,0.06)");
      gradient.addColorStop(0.5, hexToRgba(card.accent, 0.16));
      gradient.addColorStop(1, "rgba(79,147,184,0.16)");
      ctx.fillStyle = gradient;
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      ctx.strokeStyle = hexToRgba(card.accent, 0.2);
      ctx.lineWidth = 2;
      for (let radius = 46; radius <= 176; radius += 44) {
        ctx.beginPath();
        ctx.arc(rect.x + rect.w / 2, rect.y + rect.h / 2, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    ctx.save();
    roundedPath(rect.x + 4, rect.y + 4, rect.w - 8, rect.h - 8, 14);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.24)";
    ctx.stroke();
    roundedPath(rect.x, rect.y, rect.w, rect.h, 18);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(0,0,0,0.32)";
    ctx.stroke();
    ctx.restore();
  }

  function drawImageCover(image, props, rect, alpha) {
    if (!image) return;
    const baseScale = Math.max(rect.w / image.width, rect.h / image.height);
    const scale = baseScale * (props.scale || 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(rect.x + rect.w / 2 + (props.x || 0), rect.y + rect.h / 2 + (props.y || 0));
    ctx.rotate(props.rotation || 0);
    ctx.scale(scale, scale);
    ctx.drawImage(image, -image.width / 2, -image.height / 2);
    ctx.restore();
  }

  function drawGem(card) {
    const transform = card.builtins.hp;
    const presetColors = hpStyles[card.hpStyle] || hpStyles.gold;
    const colors = colorRamp(card.hpColor, presetColors);
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.rotate(transform.rotation || 0);
    ctx.scale(transform.scale || 1, transform.scale || 1);
    const gradient = ctx.createRadialGradient(-14, -18, 8, 0, 0, 58);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.42, colors[1]);
    gradient.addColorStop(1, colors[2]);
    ctx.shadowColor = colors[1];
    ctx.shadowBlur = 22;
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(0,0,0,0.42)";
    ctx.stroke();
    drawBadgePolish(colors);
    if (card.hpStyle === "skull") {
      ctx.fillStyle = "rgba(20,20,20,0.65)";
      ctx.beginPath();
      ctx.arc(-16, -12, 7, 0, Math.PI * 2);
      ctx.arc(16, -12, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    fitText(String(card.hp || ""), 0, 1, 58, 68, contrastingTextColor(colors[1]), "900", "Georgia, serif");
    ctx.restore();
  }

  function drawShieldGem(card) {
    const transform = card.builtins.shield;
    const colors = colorRamp(card.frameColor, hpStyles.metal);
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.rotate(transform.rotation || 0);
    ctx.scale(transform.scale || 1, transform.scale || 1);
    const gradient = ctx.createRadialGradient(-12, -20, 8, 0, 0, 58);
    gradient.addColorStop(0, mixHexColor(colors[0], "#ffffff", 0.28));
    gradient.addColorStop(0.45, colors[1]);
    gradient.addColorStop(1, mixHexColor(colors[2], "#000000", 0.18));
    ctx.shadowColor = card.frameColor;
    ctx.shadowBlur = 22;
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(0,0,0,0.42)";
    ctx.stroke();
    drawBadgePolish(colors);
    drawShieldIcon(card.shield ? -18 : 0, card.shield ? 27 : 38, contrastingTextColor(colors[1]));
    if (card.shield) fitText(String(card.shield), 0, 23, 36, 58, contrastingTextColor(colors[1]), "900", "Georgia, serif");
    ctx.restore();
  }

  function drawShieldIcon(y, size, color) {
    const half = size / 2;
    ctx.save();
    ctx.translate(0, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = "rgba(0,0,0,0.34)";
    ctx.lineWidth = Math.max(2, size * 0.08);
    ctx.beginPath();
    ctx.moveTo(0, -half);
    ctx.quadraticCurveTo(half * 0.78, -half * 0.36, half * 0.68, half * 0.18);
    ctx.quadraticCurveTo(half * 0.52, half * 0.78, 0, half);
    ctx.quadraticCurveTo(-half * 0.52, half * 0.78, -half * 0.68, half * 0.18);
    ctx.quadraticCurveTo(-half * 0.78, -half * 0.36, 0, -half);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawBadgePolish(colors) {
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.36)";
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.stroke();
    const gloss = ctx.createRadialGradient(-18, -22, 2, -16, -20, 28);
    gloss.addColorStop(0, "rgba(255,255,255,0.72)");
    gloss.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(-16, -21, 20, 12, -0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(colors[2], 0.35);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 51, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    ctx.restore();
  }

  function drawNamePlate(card) {
    withBuiltin("name", (rect) => {
      drawPanel(rect, card, 18);
      if (card.name) fitText(card.name, 0, 1, 40, rect.w - 52, card.textColor, "900", "Georgia, serif");
    });
  }

  function drawTypePlate(card) {
    withBuiltin("type", (rect) => {
      ctx.save();
      roundedPath(rect.x, rect.y, rect.w, rect.h, 12);
      ctx.fillStyle = hexToRgba(card.panelColor, card.panelOpacity * 0.58);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.stroke();
      ctx.restore();
      if (card.type) fitText(card.type, 0, 0, 24, rect.w - 40, card.textColor, "800", "system-ui, sans-serif");
    });
  }

  function drawActionPlate(card) {
    withBuiltin("action", (rect) => {
      ctx.save();
      roundedPath(rect.x, rect.y, rect.w, rect.h, 16);
      ctx.fillStyle = hexToRgba(card.accent, 0.16);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(card.accent, 0.62);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      if (card.action) fitText(card.action, 0, 0, 24, rect.w - 42, card.textColor, "800", "system-ui, sans-serif");
    });
  }

  function drawDescription(card) {
    withBuiltin("description", (rect) => {
      drawPanel(rect, card, 18);
      drawWrappedText(card.description || "", rect.x + 28, rect.y + 30, rect.w - 56, rect.h - 50, card.textColor);
    });
  }

  function drawUpgrades(card) {
    withBuiltin("upgrades", (rect) => {
      drawPanel(rect, card, 18);
      drawWrappedText(card.upgrades || "", rect.x + 24, rect.y + 28, rect.w - 48, rect.h - 44, card.textColor);
    });
  }

  function drawTags(card) {
    withBuiltin("tags", (rect) => {
      ctx.save();
      roundedPath(rect.x, rect.y, rect.w, rect.h, 14);
      ctx.fillStyle = hexToRgba(card.panelColor, card.panelOpacity * 0.62);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(card.accent, 0.42);
      ctx.stroke();
      if (card.tags) {
        ctx.fillStyle = card.textColor;
        ctx.font = "800 18px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(card.tags, 0, 0);
      }
      ctx.restore();
    });
  }

  function withBuiltin(id, draw) {
    const transform = activeCard().builtins[id];
    const rect = { x: -transform.w / 2, y: -transform.h / 2, w: transform.w, h: transform.h };
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.rotate(transform.rotation || 0);
    ctx.scale(transform.scale || 1, transform.scale || 1);
    draw(rect);
    ctx.restore();
  }

  function drawPanel(rect, card, radius) {
    ctx.save();
    roundedPath(rect.x, rect.y, rect.w, rect.h, radius);
    ctx.shadowColor = "rgba(0,0,0,0.38)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = hexToRgba(card.panelColor, card.panelOpacity);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    const sheen = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
    sheen.addColorStop(0, "rgba(255,255,255,0.08)");
    sheen.addColorStop(0.55, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(0,0,0,0.16)");
    ctx.fillStyle = sheen;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = hexToRgba(card.accent, 0.34);
    ctx.stroke();
    ctx.restore();
  }

  function drawLayer(layer) {
    ctx.save();
    ctx.translate(layer.x, layer.y);
    ctx.rotate(layer.rotation || 0);

    if (layer.type === "text") {
      const size = layer.size * (layer.scale || 1);
      ctx.font = `800 ${size}px ${layer.font || "Georgia, serif"}`;
      ctx.textAlign = layer.align || "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(3, size * 0.08);
      ctx.strokeStyle = "rgba(0,0,0,0.78)";
      ctx.fillStyle = layer.color || activeCard().accent;
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 12;
      ctx.strokeText(layer.text || "", 0, 0);
      ctx.fillText(layer.text || "", 0, 0);
    }

    if (layer.type === "sticker") {
      const size = layer.size * (layer.scale || 1);
      ctx.font = `${size}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 12;
      ctx.fillText(layer.sticker, 0, 0);
    }

    if (layer.type === "shape") {
      const width = layer.width * (layer.scale || 1);
      const height = layer.height * (layer.scale || 1);
      ctx.fillStyle = hexToRgba(layer.color || activeCard().accent, 0.62);
      ctx.strokeStyle = "rgba(255,255,255,0.26)";
      ctx.lineWidth = 4;
      if (layer.shape === "diamond") {
        ctx.beginPath();
        ctx.moveTo(0, -height / 2);
        ctx.lineTo(width / 2, 0);
        ctx.lineTo(0, height / 2);
        ctx.lineTo(-width / 2, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        roundedPath(-width / 2, -height / 2, width, height, 16);
        ctx.fill();
        ctx.stroke();
      }
    }

    if (layer.type === "image") {
      const image = getCachedImage(layer.src);
      const bounds = layerBounds(layer);
      if (image) ctx.drawImage(image, -bounds.w / 2, -bounds.h / 2, bounds.w, bounds.h);
    }

    ctx.restore();
  }

  function drawSelectionOverlay() {
    const bounds = selectedBounds();
    if (!bounds) return;
    ctx.save();
    ctx.translate(bounds.cx, bounds.cy);
    ctx.rotate(bounds.rotation);
    ctx.setLineDash([12, 8]);
    ctx.strokeStyle = "#f3d77a";
    ctx.lineWidth = 3;
    ctx.strokeRect(-bounds.w / 2, -bounds.h / 2, bounds.w, bounds.h);
    ctx.setLineDash([]);
    drawHandle(-bounds.w / 2, -bounds.h / 2, "×", "#b94d56");
    drawHandle(bounds.w / 2, -bounds.h / 2, "⧉", "#5e9f79");
    drawHandle(-bounds.w / 2, bounds.h / 2, "", "#f3d77a");
    drawHandle(bounds.w / 2, bounds.h / 2, "", "#f3d77a");
    ctx.beginPath();
    ctx.moveTo(0, -bounds.h / 2);
    ctx.lineTo(0, -bounds.h / 2 - 54);
    ctx.strokeStyle = "#f3d77a";
    ctx.stroke();
    drawHandle(0, -bounds.h / 2 - 62, "↻", "#4f93b8");
    ctx.restore();
  }

  function drawHandle(x, y, label, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = "rgba(0,0,0,0.62)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (label) {
      ctx.fillStyle = "#111";
      ctx.font = "900 19px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x, y - 1);
    }
    ctx.restore();
  }

  function onPointerDown(event) {
    const point = canvasPoint(event);
    const handleHit = hitHandle(point);
    const hit = handleHit ? state.selected : hitTest(point);
    state.selected = hit || state.selected;
    syncLayerControls();
    renderLayers();
    renderCard();
    if (isLocked(state.selected)) return;

    if (handleHit === "delete") {
      event.preventDefault();
      deleteSelectedLayer();
      return;
    }
    if (handleHit === "duplicate") {
      event.preventDefault();
      duplicateSelectedLayer();
      return;
    }

    state.dragging = {
      mode: handleHit || "move",
      start: point,
      bounds: selectedBounds(),
      transform: JSON.parse(JSON.stringify(selectedTransform() || {})),
      sideImage: JSON.parse(JSON.stringify(activeSide().imageProps)),
      bgImage: JSON.parse(JSON.stringify(activeCard().bgImageProps)),
    };
    canvas.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (!state.dragging) return;
    const point = canvasPoint(event);
    const dx = point.x - state.dragging.start.x;
    const dy = point.y - state.dragging.start.y;
    if (state.selected === "mainImage") {
      activeSide().imageProps.x = state.dragging.sideImage.x + dx;
      activeSide().imageProps.y = state.dragging.sideImage.y + dy;
      if (state.dragging.mode === "rotate") activeSide().imageProps.rotation = angleFromCenter(point, state.dragging.bounds);
      if (state.dragging.mode.startsWith("resize")) activeSide().imageProps.scale = resizedScale(point);
    } else if (state.selected === "background") {
      activeCard().bgImageProps.x = state.dragging.bgImage.x + dx;
      activeCard().bgImageProps.y = state.dragging.bgImage.y + dy;
      if (state.dragging.mode === "rotate") activeCard().bgImageProps.rotation = angleFromCenter(point, state.dragging.bounds);
      if (state.dragging.mode.startsWith("resize")) activeCard().bgImageProps.scale = resizedScale(point);
    } else {
      const target = selectedTransform();
      if (target) {
        if (state.dragging.mode === "move") {
          target.x = state.dragging.transform.x + dx;
          target.y = state.dragging.transform.y + dy;
        }
        if (state.dragging.mode === "rotate") target.rotation = angleFromCenter(point, state.dragging.bounds);
        if (state.dragging.mode.startsWith("resize")) target.scale = resizedScale(point);
      }
    }
    syncLayerControls();
    renderCard();
  }

  function onPointerUp() {
    if (state.dragging) {
      state.dragging = null;
      saveCards();
      pushHistory();
      renderLayers();
    }
  }

  function onWheel(event) {
    event.preventDefault();
    const factor = event.deltaY > 0 ? 0.94 : 1.06;
    if (state.selected === "mainImage") {
      activeSide().imageProps.scale = clamp(activeSide().imageProps.scale * factor, 0.2, 3.5);
    } else if (state.selected === "background") {
      activeCard().bgImageProps.scale = clamp(activeCard().bgImageProps.scale * factor, 0.2, 3.5);
    } else {
      const target = selectedTransform();
      if (target) target.scale = clamp((target.scale || 1) * factor, 0.2, 4);
    }
    syncLayerControls();
    saveAndRender();
  }

  function onDoubleClick(event) {
    const point = canvasPoint(event);
    state.selected = hitTest(point) || state.selected;
    if (["hp", "shield", "name", "type", "action", "description", "upgrades", "tags"].includes(state.selected)) openBuiltinEditor(state.selected);
    else {
      const layer = selectedLayer();
      if (layer && layer.type === "text") openLayerTextEditor(layer);
    }
  }

  function onKeyDown(event) {
    if (isTypingTarget(event.target)) return;
    const ctrl = event.ctrlKey || event.metaKey;
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      deleteSelectedLayer();
    }
    if (ctrl && event.key.toLowerCase() === "c") {
      const layer = selectedLayer();
      if (layer) state.clipboard = cloneLayer(layer);
    }
    if (ctrl && event.key.toLowerCase() === "v" && state.clipboard) {
      event.preventDefault();
      const clone = cloneLayer(state.clipboard);
      clone.id = makeId();
      clone.x += 26;
      clone.y += 26;
      activeSide().layers.push(clone);
      state.selected = clone.id;
      saveAndRender("Camada colada");
    }
    if (ctrl && event.key.toLowerCase() === "z") {
      event.preventDefault();
      undo();
    }
    if (ctrl && event.key.toLowerCase() === "y") {
      event.preventDefault();
      redo();
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      nudgeSelected(event.key, event.shiftKey ? 12 : 2);
    }
  }

  function hitTest(point) {
    const layers = activeSide().layers;
    for (let index = layers.length - 1; index >= 0; index -= 1) {
      const layer = layers[index];
      if (layer.visible === false || layer.locked) continue;
      const local = rotatePoint(point.x - layer.x, point.y - layer.y, -(layer.rotation || 0));
      const bounds = layerBounds(layer);
      if (Math.abs(local.x) <= bounds.w / 2 && Math.abs(local.y) <= bounds.h / 2) return layer.id;
    }

    const builtins = state.side === "front" ? hitFrontBuiltinIds() : ["mainImage", "background", "frame"];
    for (const id of builtins) {
      const target = activeCard().builtins[id];
      if (!target || target.visible === false || target.locked) continue;
      const bounds = selectedBoundsFor(id);
      const local = rotatePoint(point.x - bounds.cx, point.y - bounds.cy, -bounds.rotation);
      if (Math.abs(local.x) <= bounds.w / 2 && Math.abs(local.y) <= bounds.h / 2) return id;
    }
    return null;
  }

  function hitHandle(point) {
    const bounds = selectedBounds();
    if (!bounds) return null;
    const local = rotatePoint(point.x - bounds.cx, point.y - bounds.cy, -bounds.rotation);
    const handles = [
      { name: "delete", x: -bounds.w / 2, y: -bounds.h / 2 },
      { name: "duplicate", x: bounds.w / 2, y: -bounds.h / 2 },
      { name: "resize-sw", x: -bounds.w / 2, y: bounds.h / 2 },
      { name: "resize-se", x: bounds.w / 2, y: bounds.h / 2 },
      { name: "rotate", x: 0, y: -bounds.h / 2 - 62 },
    ];
    const hit = handles.find((handle) => Math.hypot(local.x - handle.x, local.y - handle.y) <= 32);
    return hit ? hit.name : null;
  }

  function selectedBounds() {
    if (state.selected === "mainImage") return { ...builtinRect("mainImage", true), rotation: activeSide().imageProps.rotation || 0 };
    if (state.selected === "background") return { ...builtinRect("background", true), rotation: activeCard().bgImageProps.rotation || 0 };
    if (isBuiltin(state.selected)) return builtinRect(state.selected, true);
    const layer = selectedLayer();
    if (!layer) return null;
    const bounds = layerBounds(layer);
    return { cx: layer.x, cy: layer.y, w: bounds.w, h: bounds.h, rotation: layer.rotation || 0 };
  }

  function selectedBoundsFor(id) {
    const previous = state.selected;
    state.selected = id;
    const bounds = selectedBounds();
    state.selected = previous;
    return bounds;
  }

  function builtinRect(id, asBounds = false) {
    const value = activeCard().builtins[id] || builtinDefaults[id];
    const w = value.w * (value.scale || 1);
    const h = value.h * (value.scale || 1);
    if (asBounds) return { cx: value.x, cy: value.y, w, h, rotation: value.rotation || 0 };
    return { x: value.x - w / 2, y: value.y - h / 2, w, h, rotation: value.rotation || 0 };
  }

  function layerBounds(layer) {
    const scale = layer.scale || 1;
    if (layer.type === "text") {
      ctx.save();
      ctx.font = `800 ${layer.size * scale}px ${layer.font || "Georgia, serif"}`;
      const width = Math.max(ctx.measureText(layer.text || "").width, 40);
      ctx.restore();
      return { w: width + 24, h: layer.size * scale + 24 };
    }
    if (layer.type === "sticker") {
      const size = layer.size * scale;
      return { w: size * 1.12, h: size * 1.12 };
    }
    if (layer.type === "image") {
      const image = getCachedImage(layer.src);
      const ratio = image ? image.height / image.width : layer.height / layer.width || 1;
      const width = layer.width * scale;
      return { w: width, h: width * ratio };
    }
    return { w: layer.width * scale, h: layer.height * scale };
  }

  function angleFromCenter(point, bounds) {
    return Math.atan2(point.y - bounds.cy, point.x - bounds.cx) + Math.PI / 2;
  }

  function resizedScale(point) {
    const bounds = state.dragging.bounds;
    const startDistance = Math.max(12, Math.hypot(state.dragging.start.x - bounds.cx, state.dragging.start.y - bounds.cy));
    const currentDistance = Math.max(12, Math.hypot(point.x - bounds.cx, point.y - bounds.cy));
    const baseScale =
      state.selected === "mainImage"
        ? state.dragging.sideImage.scale || 1
        : state.selected === "background"
          ? state.dragging.bgImage.scale || 1
          : state.dragging.transform.scale || 1;
    return clamp(baseScale * (currentDistance / startDistance), 0.15, 5);
  }

  function nudgeSelected(key, amount) {
    const target = selectedTransform();
    if (!target || target.locked) return;
    if (key === "ArrowLeft") target.x -= amount;
    if (key === "ArrowRight") target.x += amount;
    if (key === "ArrowUp") target.y -= amount;
    if (key === "ArrowDown") target.y += amount;
    saveAndRender();
  }

  function isLocked(id) {
    const target = layerState(id);
    return !!(target && target.locked);
  }

  function openBuiltinEditor(id) {
    const fieldMap = {
      hp: "hp",
      shield: "shield",
      name: "name",
      type: "type",
      action: "action",
      description: "description",
      upgrades: "upgrades",
      tags: "tags",
    };
    const card = activeCard();
    openTextEditor({
      value: card[fieldMap[id]],
      bounds: selectedBoundsFor(id),
      multiline: ["description", "upgrades"].includes(id),
      onCommit: (value) => {
        card[fieldMap[id]] = value;
        saveAndRender();
      },
    });
  }

  function openLayerTextEditor(layer) {
    openTextEditor({
      value: layer.text,
      bounds: selectedBounds(),
      multiline: false,
      onCommit: (value) => {
        layer.text = value || "Texto";
        layer.label = layer.text;
        saveAndRender();
      },
    });
  }

  function openTextEditor(config) {
    closeTextEditor(false);
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width / CARD_W;
    const scaleY = rect.height / CARD_H;
    textEditor = document.createElement(config.multiline ? "textarea" : "input");
    textEditor.className = "canvas-text-editor";
    textEditor.value = config.value || "";
    textEditor.style.left = `${rect.left + (config.bounds.cx - config.bounds.w / 2) * scaleX}px`;
    textEditor.style.top = `${rect.top + (config.bounds.cy - config.bounds.h / 2) * scaleY}px`;
    textEditor.style.width = `${Math.max(120, config.bounds.w * scaleX)}px`;
    textEditor.style.height = `${Math.max(40, config.bounds.h * scaleY)}px`;
    textEditor.__onCommit = config.onCommit;
    textEditor.addEventListener("blur", () => closeTextEditor(true));
    textEditor.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey && !config.multiline) {
        event.preventDefault();
        closeTextEditor(true);
      }
    });
    document.body.appendChild(textEditor);
    textEditor.focus();
    textEditor.select();
  }

  function closeTextEditor(commit) {
    if (!textEditor) return;
    if (commit && textEditor.__onCommit) textEditor.__onCommit(textEditor.value);
    textEditor.remove();
    textEditor = null;
  }

  function pushHistory() {
    const snapshot = JSON.stringify(state.cards);
    if (state.history[state.history.length - 1] === snapshot) return;
    state.history.push(snapshot);
    if (state.history.length > 60) state.history.shift();
    state.redo = [];
  }

  function undo() {
    if (state.history.length <= 1) return;
    const current = state.history.pop();
    state.redo.push(current);
    state.cards = JSON.parse(state.history[state.history.length - 1]).map(normalizeCard);
    if (!state.cards.find((card) => card.id === state.activeId)) state.activeId = state.cards[0].id;
    syncControls();
    renderGallery();
    renderLayers();
    renderCard();
    setStatus("Desfeito");
  }

  function redo() {
    if (!state.redo.length) return;
    const snapshot = state.redo.pop();
    state.history.push(snapshot);
    state.cards = JSON.parse(snapshot).map(normalizeCard);
    syncControls();
    renderGallery();
    renderLayers();
    renderCard();
    setStatus("Refeito");
  }

  async function exportSide(side) {
    const exportScale = Number(els.cardExportScale.value || 1);
    const dataUrl = await captureCard(activeCard().id, side, true, exportScale);
    const filename = `rpg-forge-${slug(activeCard().name)}-${side}.png`;
    const outputName = exportScale > 1 ? filename.replace(".png", `-${exportScale}x.png`) : filename;
    downloadDataUrl(dataUrl, outputName);
    setStatus("PNG exportado");
  }

  async function exportAll() {
    setStatus("Exportando frente e verso...");
    await exportSide("front");
    await exportSide("back");
    setStatus("Frente e verso exportados");
  }

  async function exportPrint() {
    setStatus("Preparando folha para impressao...");
    const previousId = state.activeId;
    const previousSide = state.side;
    const previousSelected = state.selected;
    try {
      await preloadAllImages();
      const cards = [];
      for (const card of state.cards) cards.push(await captureCard(card.id, "front", false));
      openPrintSheet(cards, Number(els.cardPrintPerPage.value));
      setStatus("Folha de impressao pronta");
    } catch (error) {
      console.error(error);
      setStatus("Nao foi possivel preparar a impressao");
    } finally {
      state.activeId = previousId;
      state.side = previousSide;
      state.selected = previousSelected;
      syncControls();
      renderGallery();
      renderLayers();
      renderCard();
    }
  }

  function openPrintSheet(cards, perPage) {
    const layout = {
      2: { cols: 1, rows: 2 },
      4: { cols: 2, rows: 2 },
      6: { cols: 2, rows: 3 },
      9: { cols: 3, rows: 3 },
    }[perPage] || { cols: 2, rows: 2 };
    const printWindow = window.open("", "_blank", "noopener,noreferrer");
    if (!printWindow) {
      setStatus("Permita pop-ups para abrir a folha de impressao");
      return;
    }
    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>ArcadiaForge - Folha de impressao</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff; color: #111; font-family: Arial, sans-serif; }
    .sheet { display: grid; grid-template-columns: repeat(${layout.cols}, 1fr); grid-auto-rows: calc((297mm - 24mm) / ${layout.rows}); gap: 6mm; break-after: page; page-break-after: always; }
    figure { display: grid; place-items: center; margin: 0; padding: 0; overflow: hidden; }
    img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4mm; }
    @media screen { body { padding: 18px; background: #ece8df; } .sheet { width: 210mm; min-height: 297mm; margin: 0 auto 18px; padding: 12mm; background: #fff; box-shadow: 0 18px 60px rgba(0,0,0,.18); } }
  </style>
</head>
<body>
  ${chunk(cards, perPage).map((group) => `<main class="sheet">${group.map((src) => `<figure><img src="${src}" alt="Card para impressao"></figure>`).join("")}</main>`).join("")}
  <script>window.addEventListener("load", () => setTimeout(() => window.print(), 250));<\/script>
</body>
</html>`);
    printWindow.document.close();
  }

  function chunk(items, size) {
    const groups = [];
    for (let index = 0; index < items.length; index += size) groups.push(items.slice(index, index + size));
    return groups;
  }

  async function captureCard(cardId, side, restore = true, scale = 1) {
    const previousId = state.activeId;
    const previousSide = state.side;
    const previousSelected = state.selected;
    state.activeId = cardId;
    state.side = side;
    state.selected = "";
    await preloadCard(activeCard());
    const dataUrl = scale > 1 ? renderScaledCardDataUrl(scale) : (() => {
      renderCard({ selection: false });
      return roundedCardDataUrl();
    })();
    if (restore) {
      state.activeId = previousId;
      state.side = previousSide;
      state.selected = previousSelected;
      syncControls();
      renderGallery();
      renderLayers();
      renderCard();
    }
    return dataUrl;
  }

  function roundedCardDataUrl() {
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const exportContext = exportCanvas.getContext("2d");
    const scale = canvas.width / CARD_W;
    roundedPath(0, 0, exportCanvas.width, exportCanvas.height, CARD_CORNER_RADIUS * scale, exportContext);
    exportContext.clip();
    exportContext.drawImage(canvas, 0, 0);
    return exportCanvas.toDataURL("image/png");
  }

  function renderScaledCardDataUrl(scale) {
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = CARD_W * scale;
    exportCanvas.height = CARD_H * scale;
    const exportContext = exportCanvas.getContext("2d");
    exportContext.imageSmoothingEnabled = true;
    exportContext.imageSmoothingQuality = "high";

    const previewCanvas = canvas;
    const previewContext = ctx;
    canvas = exportCanvas;
    ctx = exportContext;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    renderCard({ selection: false });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dataUrl = roundedCardDataUrl();
    canvas = previewCanvas;
    ctx = previewContext;
    return dataUrl;
  }

  function parseAbilityBlocks(text) {
    return String(text || "")
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        const lines = block.split("\n");
        const first = lines.shift() || "";
        const match = first.match(/^([^:–-]+)\s*[:–-]\s*(.*)$/);
        if (match) {
          return {
            title: match[1].trim(),
            body: [match[2].trim(), ...lines].filter(Boolean).join("\n"),
          };
        }
        return {
          title: first.trim(),
          body: lines.join("\n").trim(),
        };
      });
  }

  function splitTextForColumns(text) {
    const parts = String(text || "").split(/\n\s*\n/).filter((part) => part.trim());
    if (parts.length < 2) {
      const lines = String(text || "").split("\n");
      const midpoint = Math.ceil(lines.length / 2);
      return [lines.slice(0, midpoint).join("\n"), lines.slice(midpoint).join("\n")];
    }
    const midpoint = Math.ceil(parts.length / 2);
    return [parts.slice(0, midpoint).join("\n\n"), parts.slice(midpoint).join("\n\n")];
  }

  function drawWrappedTextAuto(text, rect, card, options = {}) {
    const content = String(text || "").trim();
    if (!content) return false;
    const family = options.family || "Georgia, serif";
    const color = options.color || card.textColor;
    const align = options.align || card.backAlign || "left";
    const targetSize = clamp(options.size || card.backFontSize || 21, 12, 34);
    const minSize = clamp(options.minSize || 14, 10, targetSize);
    const lineRatio = options.lineHeight || card.backLineHeight || 1.28;
    let chosen = null;

    for (let size = targetSize; size >= minSize; size -= 1) {
      const lines = wrapBackLines(content, rect.w, size, family);
      const lineHeight = size * lineRatio;
      const totalHeight = lines.reduce((height, line) => height + (line.separator ? lineHeight * 0.7 : lineHeight), 0);
      chosen = { size, lines, lineHeight, overflow: totalHeight > rect.h };
      if (!chosen.overflow) break;
    }

    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = hexToRgba(card.accent, 0.42);
    ctx.textBaseline = "top";
    ctx.font = `400 ${chosen.size}px ${family}`;
    let y = rect.y;
    const maxY = rect.y + rect.h;
    let overflow = chosen.overflow;

    chosen.lines.forEach((line) => {
      const step = line.separator ? chosen.lineHeight * 0.7 : chosen.lineHeight;
      if (y + step > maxY) {
        overflow = true;
        return;
      }
      if (line.separator) {
        ctx.beginPath();
        ctx.moveTo(rect.x, y + step / 2);
        ctx.lineTo(rect.x + rect.w, y + step / 2);
        ctx.stroke();
        y += step;
        return;
      }
      const strong = line.strong || line.text.trim().endsWith(":");
      ctx.font = `${strong ? "800" : "400"} ${chosen.size}px ${family}`;
      ctx.textAlign = align === "center" ? "center" : "left";
      const x = align === "center" ? rect.x + rect.w / 2 : rect.x;
      if (align === "justify" && !strong) drawJustifiedLine(stripMarkup(line.text), rect.x, y, rect.w);
      else ctx.fillText(stripMarkup(line.text), x, y, rect.w);
      y += step;
    });
    ctx.restore();
    return overflow;
  }

  function drawJustifiedLine(text, x, y, width) {
    const words = String(text).trim().split(/\s+/).filter(Boolean);
    if (words.length < 3) {
      ctx.fillText(text, x, y, width);
      return;
    }
    const wordsWidth = words.reduce((total, word) => total + ctx.measureText(word).width, 0);
    const gap = Math.max(4, (width - wordsWidth) / (words.length - 1));
    let cursor = x;
    words.forEach((word) => {
      ctx.fillText(word, cursor, y);
      cursor += ctx.measureText(word).width + gap;
    });
  }

  function wrapBackLines(text, maxWidth, size, family) {
    const lines = [];
    ctx.save();
    ctx.font = `400 ${size}px ${family}`;
    String(text).split("\n").forEach((paragraph) => {
      const raw = paragraph.trim();
      if (!raw) {
        lines.push({ text: "", strong: false });
        return;
      }
      if (raw === "---") {
        lines.push({ separator: true });
        return;
      }
      const strong = /\*\*(.+)\*\*/.test(raw) || raw.endsWith(":");
      const words = raw.split(/\s+/);
      let line = "";
      words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (ctx.measureText(stripMarkup(candidate)).width > maxWidth && line) {
          lines.push({ text: line, strong });
          line = word;
        } else {
          line = candidate;
        }
      });
      if (line) lines.push({ text: line, strong });
    });
    ctx.restore();
    return lines;
  }

  function drawWrappedText(text, x, y, maxWidth, maxHeight, color) {
    const lineHeight = 27;
    let cursorY = y;
    String(text).split("\n").forEach((paragraph) => {
      if (cursorY > y + maxHeight) return;
      if (!paragraph.trim()) {
        cursorY += lineHeight * 0.6;
        return;
      }
      const words = paragraph.split(/\s+/);
      let line = "";
      words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        ctx.font = "20px Georgia, serif";
        if (ctx.measureText(stripMarkup(candidate)).width > maxWidth && line) {
          drawRichLine(line, x, cursorY, color);
          cursorY += lineHeight;
          line = word;
        } else {
          line = candidate;
        }
      });
      if (line && cursorY <= y + maxHeight) {
        drawRichLine(line, x, cursorY, color);
        cursorY += lineHeight;
      }
    });
  }

  function drawRichLine(rawLine, x, y, color) {
    const strong = /\*\*(.+)\*\*/.test(rawLine) || rawLine.trim().endsWith(":");
    const italic = /(^|[^*])\*[^*].*[^*]\*([^*]|$)/.test(rawLine);
    ctx.save();
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = `${italic ? "italic " : ""}${strong ? "800 " : "400 "}20px Georgia, serif`;
    ctx.fillText(stripMarkup(rawLine), x, y);
    ctx.restore();
  }

  function drawTemplateTexture(card) {
    const template = templates[card.template] || templates.adventurer;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.strokeStyle = hexToRgba(card.accent, 0.16);
    ctx.fillStyle = hexToRgba(card.accent, 0.08);
    if (template.texture === "nature") {
      for (let y = 96; y < CARD_H - 70; y += 86) {
        ctx.beginPath();
        ctx.ellipse(64, y, 12, 34, -0.6, 0, Math.PI * 2);
        ctx.ellipse(CARD_W - 64, y + 28, 12, 34, 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (template.texture === "forge" || template.texture === "boss") {
      ctx.lineWidth = 2;
      for (let y = 112; y < CARD_H - 94; y += 112) {
        ctx.beginPath();
        ctx.moveTo(42, y);
        ctx.lineTo(86, y + 26);
        ctx.moveTo(CARD_W - 42, y);
        ctx.lineTo(CARD_W - 86, y + 26);
        ctx.stroke();
      }
    } else if (template.texture === "tech") {
      ctx.lineWidth = 2;
      for (let y = 104; y < CARD_H - 120; y += 78) {
        ctx.beginPath();
        ctx.moveTo(58, y);
        ctx.lineTo(96, y);
        ctx.lineTo(96, y + 22);
        ctx.moveTo(CARD_W - 58, y + 12);
        ctx.lineTo(CARD_W - 96, y + 12);
        ctx.lineTo(CARD_W - 96, y + 34);
        ctx.stroke();
      }
    } else if (template.texture === "paper") {
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = "rgba(255,236,186,0.05)";
      for (let y = 72; y < CARD_H; y += 34) ctx.fillRect(42, y, CARD_W - 84, 1);
    } else {
      for (let radius = 110; radius <= 430; radius += 92) {
        ctx.beginPath();
        ctx.arc(CARD_W / 2, CARD_H / 2, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawCornerOrnaments(card) {
    const corners = [
      [52, 52, 1, 1],
      [CARD_W - 52, 52, -1, 1],
      [52, CARD_H - 52, 1, -1],
      [CARD_W - 52, CARD_H - 52, -1, -1],
    ];
    ctx.save();
    ctx.strokeStyle = hexToRgba(card.accent, 0.72);
    ctx.fillStyle = hexToRgba(card.frameColor, 0.56);
    ctx.lineWidth = 3;
    corners.forEach(([x, y, sx, sy]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sx, sy);
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.quadraticCurveTo(2, 2, 34, 0);
      ctx.lineTo(82, 0);
      ctx.moveTo(0, 82);
      ctx.lineTo(0, 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(22, 22);
      ctx.lineTo(44, 12);
      ctx.lineTo(34, 44);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  function drawAbilitySigil(card) {
    ctx.save();
    ctx.globalAlpha = 0.58;
    ctx.strokeStyle = hexToRgba(card.accent, 0.28);
    ctx.lineWidth = 3;
    ctx.translate(CARD_W / 2, 355);
    for (let radius = 48; radius <= 190; radius += 48) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.rotate(Math.PI / 4);
    roundedPath(-118, -118, 236, 236, 18);
    ctx.stroke();
    ctx.restore();
  }

  function drawRivets(color) {
    ctx.fillStyle = color;
    for (let y = 92; y < CARD_H - 80; y += 96) {
      [33, CARD_W - 33].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function drawCircuitFrame() {
    ctx.strokeStyle = "rgba(118,216,215,0.34)";
    ctx.lineWidth = 2;
    for (let y = 100; y < CARD_H - 120; y += 80) {
      ctx.beginPath();
      ctx.moveTo(44, y);
      ctx.lineTo(72, y);
      ctx.lineTo(72, y + 24);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(CARD_W - 44, y);
      ctx.lineTo(CARD_W - 72, y);
      ctx.lineTo(CARD_W - 72, y + 24);
      ctx.stroke();
    }
  }

  function drawRunicFrame(color) {
    ctx.fillStyle = hexToRgba(color, 0.38);
    ctx.font = "22px Georgia, serif";
    for (let y = 124; y < CARD_H - 100; y += 110) {
      ctx.fillText("✦", 34, y);
      ctx.fillText("✦", CARD_W - 48, y);
    }
  }

  function fitText(text, x, y, maxSize, maxWidth, color, weight, family) {
    let size = maxSize;
    ctx.save();
    do {
      ctx.font = `${weight} ${size}px ${family}`;
      size -= 1;
    } while (ctx.measureText(text).width > maxWidth && size > 14);
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function roundedPath(x, y, width, height, radius, targetContext = ctx) {
    const r = Math.min(radius, width / 2, height / 2);
    targetContext.beginPath();
    targetContext.moveTo(x + r, y);
    targetContext.lineTo(x + width - r, y);
    targetContext.quadraticCurveTo(x + width, y, x + width, y + r);
    targetContext.lineTo(x + width, y + height - r);
    targetContext.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    targetContext.lineTo(x + r, y + height);
    targetContext.quadraticCurveTo(x, y + height, x, y + height - r);
    targetContext.lineTo(x, y + r);
    targetContext.quadraticCurveTo(x, y, x + r, y);
    targetContext.closePath();
  }

  function readFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  function getCachedImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) {
      const image = imageCache.get(src);
      return image.complete ? image : null;
    }
    const image = new Image();
    image.onload = () => renderCard();
    image.src = src;
    imageCache.set(src, image);
    return image.complete ? image : null;
  }

  function ensureImage(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve();
        return;
      }
      if (imageCache.has(src) && imageCache.get(src).complete) {
        resolve();
        return;
      }
      const image = imageCache.get(src) || new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      if (!imageCache.has(src)) {
        image.src = src;
        imageCache.set(src, image);
      }
    });
  }

  function preloadCard(card) {
    const sources = [card.bgImageSrc, card.customFrameSrc, card.front.imageSrc, card.back.imageSrc];
    card.front.layers.forEach((layer) => {
      if (layer.type === "image") sources.push(layer.src);
    });
    card.back.layers.forEach((layer) => {
      if (layer.type === "image") sources.push(layer.src);
    });
    return Promise.all(sources.map(ensureImage));
  }

  function preloadAllImages() {
    return Promise.all(state.cards.map(preloadCard));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function downloadDataUrl(dataUrl, filename) {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function downloadScaledDataUrl(dataUrl, filename, scale) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = image.width * scale;
        exportCanvas.height = image.height * scale;
        const exportContext = exportCanvas.getContext("2d");
        exportContext.imageSmoothingQuality = "high";
        exportContext.drawImage(image, 0, 0, exportCanvas.width, exportCanvas.height);
        downloadDataUrl(exportCanvas.toDataURL("image/png"), filename);
        resolve();
      };
      image.onerror = () => {
        downloadDataUrl(dataUrl, filename);
        resolve();
      };
      image.src = dataUrl;
    });
  }

  function cloneLayer(layer) {
    return JSON.parse(JSON.stringify(layer));
  }

  function stripMarkup(text) {
    return String(text).replace(/\*\*/g, "").replace(/\*/g, "");
  }

  function hexToRgba(hex, alpha) {
    const fallback = /^#[0-9a-f]{6}$/i.test(hex) ? hex : "#d7aa4b";
    const value = fallback.replace("#", "");
    const bigint = parseInt(value, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function colorRamp(color, fallback) {
    if (!parseHexColor(color)) return fallback;
    return [
      mixHexColor(color, "#ffffff", 0.72),
      color,
      mixHexColor(color, "#000000", 0.55),
    ];
  }

  function contrastingTextColor(color) {
    const rgb = parseHexColor(color);
    if (!rgb) return "#15110a";
    const luminance = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    return luminance >= 145 ? "#15110a" : "#ffffff";
  }

  function mixHexColor(source, target, weight) {
    const from = parseHexColor(source);
    const to = parseHexColor(target);
    if (!from || !to) return source;
    const mixed = from.map((channel, index) => (
      Math.round(channel + (to[index] - channel) * weight)
    ));
    return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  }

  function parseHexColor(color) {
    if (!/^#[0-9a-f]{6}$/i.test(color || "")) return null;
    return [
      parseInt(color.slice(1, 3), 16),
      parseInt(color.slice(3, 5), 16),
      parseInt(color.slice(5, 7), 16),
    ];
  }

  function cssColorToHex(color, fallback = "#2a1815") {
    if (parseHexColor(color)) return color.toLowerCase();
    const match = String(color || "").match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!match) return fallback;
    return `#${match.slice(1, 4).map((channel) => (
      clamp(Number(channel), 0, 255).toString(16).padStart(2, "0")
    )).join("")}`;
  }

  function cssColorAlpha(color, fallback = 0.9) {
    const match = String(color || "").match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\s*\)$/i);
    return match ? normalizeOpacity(Number(match[1]), fallback) : fallback;
  }

  function normalizeOpacity(value, fallback) {
    return typeof value === "number" && Number.isFinite(value) ? clamp(value, 0, 1) : fallback;
  }

  function normalizeNumber(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function clampNumber(value, fallback, min, max) {
    const number = Number(value);
    return Number.isFinite(number) ? clamp(number, min, max) : fallback;
  }

  function safeDataUrl(value) {
    if (typeof value !== "string" || !value) return "";
    if (value.length > MAX_PROJECT_DATA_URL_CHARS) return "";
    return /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(value) ? value : "";
  }

  function normalizeLayerTransform(value, fallback = {}) {
    const source = value && typeof value === "object" ? value : {};
    return {
      x: clampNumber(source.x, fallback.x ?? CARD_W / 2, -CARD_W * 2, CARD_W * 3),
      y: clampNumber(source.y, fallback.y ?? CARD_H / 2, -CARD_H * 2, CARD_H * 3),
      w: clampNumber(source.w, fallback.w ?? 120, 1, CARD_W * 3),
      h: clampNumber(source.h, fallback.h ?? 120, 1, CARD_H * 3),
      scale: clampNumber(source.scale, fallback.scale ?? 1, 0.05, 12),
      rotation: clampNumber(source.rotation, fallback.rotation ?? 0, -Math.PI * 8, Math.PI * 8),
      visible: source.visible !== false,
      locked: source.locked === true,
    };
  }

  function normalizeImportedCardLayer(layer) {
    if (!layer || typeof layer !== "object") return null;
    const type = ["text", "image", "sticker", "shape"].includes(layer.type) ? layer.type : "text";
    const base = {
      id: textValue(layer.id || makeId(), makeId(), 120),
      type,
      label: textValue(layer.label, "Camada", 120),
      ...normalizeLayerTransform(layer, { x: CARD_W / 2, y: CARD_H / 2, w: 180, h: 80, scale: 1, rotation: 0 }),
    };
    if (type === "image") {
      return {
        ...base,
        src: safeDataUrl(layer.src),
        opacity: normalizeOpacity(layer.opacity, 1),
        flipX: layer.flipX === true,
        flipY: layer.flipY === true,
      };
    }
    if (type === "sticker") {
      return {
        ...base,
        sticker: STICKERS.includes(layer.sticker) ? layer.sticker : STICKERS[0],
        size: clampNumber(layer.size, 72, 12, 320),
      };
    }
    if (type === "shape") {
      return {
        ...base,
        shape: ["rect", "circle", "diamond"].includes(layer.shape) ? layer.shape : "rect",
        fill: parseHexColor(layer.fill) ? layer.fill : "#d7b45b",
        stroke: parseHexColor(layer.stroke) ? layer.stroke : "#1f2533",
        opacity: normalizeOpacity(layer.opacity, 0.75),
      };
    }
    return {
      ...base,
      text: textValue(layer.text, "Texto"),
      font: textValue(layer.font, "serif", 80),
      size: clampNumber(layer.size, 32, 8, 180),
      color: parseHexColor(layer.color) ? layer.color : "#ffffff",
      outline: parseHexColor(layer.outline) ? layer.outline : "#000000",
      align: ["left", "center", "right"].includes(layer.align) ? layer.align : "center",
    };
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CARD_W,
      y: ((event.clientY - rect.top) / rect.height) * CARD_H,
    };
  }

  function builtinLabel(id) {
    return {
      hp: "Número",
      shield: "Escudo / CA",
      name: "Nome da carta",
      type: "Tipo / subtítulo",
      action: "Ação / condição",
      description: "Descrição / efeito",
      upgrades: "Aprimoramentos",
      tags: "Tags",
      mainImage: state.side === "front" ? "Imagem personagem" : "Imagem do verso",
      background: "Fundo",
      frame: "Moldura",
    }[id] || id;
  }

  function layerName(layer) {
    if (layer.type === "text") return "Texto";
    if (layer.type === "sticker") return "Sticker";
    if (layer.type === "image") return "Imagem";
    if (layer.type === "shape") return "Forma";
    return "Camada";
  }

  function setStatus(message) {
    els.cardStatus.textContent = message || "Cards salvos no navegador";
  }

  function isTypingTarget(target) {
    return target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
  }

  function makeId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value)));
  }

  function degreesToRadians(value) {
    return (value * Math.PI) / 180;
  }

  function radiansToDegrees(value) {
    return (value * 180) / Math.PI;
  }

  function rotatePoint(x, y, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: x * cos - y * sin, y: x * sin + y * cos };
  }

  function slug(value) {
    return String(value || "card")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
  }

  function exportProject() {
    return {
      cards: JSON.parse(JSON.stringify(state.cards)),
      activeId: state.activeId,
      side: state.side,
      selected: state.selected,
    };
  }

  function importProject(data) {
    const cards = Array.isArray(data?.cards) ? data.cards.slice(0, MAX_PROJECT_CARDS).map(normalizeCard) : [];
    state.cards = cards.length ? cards : [createCard()];
    state.activeId = state.cards.some((card) => card.id === data?.activeId) ? data.activeId : state.cards[0].id;
    state.side = data?.side === "back" ? "back" : "front";
    state.selected = data?.selected || "mainImage";
    state.history = [];
    state.redo = [];
    syncControls();
    renderGallery();
    renderLayers();
    renderCard();
    pushHistory();
    setStatus("Projeto de card importado");
  }

  function clearSession() {
    clearLegacyStorage();
    state.cards = [createCard()];
    state.activeId = state.cards[0].id;
    state.side = "front";
    state.selected = "mainImage";
    state.history = [];
    state.redo = [];
    syncControls();
    renderGallery();
    renderLayers();
    renderCard();
    pushHistory();
    setStatus("Sessao do card limpa");
  }

  window.RPGForgeCard = { init, exportProject, importProject, clearSession };
})();
