(() => {
  const TAU = Math.PI * 2;
  const TOKEN_SIZE = 1024;
  const CENTER = 512;
  const TOKEN_SAFE_MARGIN = 40;
  const TOKEN_MAX_OUTER_RADIUS = CENTER - TOKEN_SAFE_MARGIN;
  const TOKEN_IMAGE_GAP = 4;
  const MAX_TOKEN_LAYERS = 80;
  const MAX_PROJECT_STRING_CHARS = 10000;
  const MAX_PROJECT_DATA_URL_CHARS = 12 * 1024 * 1024;
  const STICKERS = ["⚔", "🛡", "🔥", "❄", "💀", "⭐", "⚡", "❤️", "👑"];
  const TEXT_ALIGNS = ["center", "left", "right"];

  const borderStyles = [
    { id: "none", category: "Clássicas", name: "Sem borda", css: "radial-gradient(circle, transparent 58%, rgba(255,255,255,.18) 59%)", colors: ["transparent", "transparent"] },
    { id: "arcane_purple", category: "Premium", name: "Arcano roxo", css: "conic-gradient(#f3d3ff, #6631b4, #21133a, #b66dff, #f3d3ff)", colors: ["#f3d3ff", "#6631b4", "#21133a", "#b66dff", "#f3d3ff"], detail: "runes" },
    { id: "noble_gold", category: "Premium", name: "Dourado nobre", css: "conic-gradient(#fff6b8, #c58b2a, #6f4c1f, #f2d67c, #fff6b8)", colors: ["#fff6b8", "#c58b2a", "#6f4c1f", "#f2d67c", "#fff6b8"], detail: "crown" },
    { id: "warrior_red", category: "Premium", name: "Guerreiro vermelho", css: "conic-gradient(#ffd0a0, #b83228, #471013, #de7a38, #ffd0a0)", colors: ["#ffd0a0", "#b83228", "#471013", "#de7a38", "#ffd0a0"], detail: "rivets" },
    { id: "necromancer_dark", category: "Sombrio", name: "Necromante sombrio", css: "conic-gradient(#bfa0ff, #30203d, #050507, #6a284d, #bfa0ff)", colors: ["#bfa0ff", "#30203d", "#050507", "#6a284d", "#bfa0ff"], detail: "spikes" },
    { id: "celestial_gold", category: "Premium", name: "Celestial branco/dourado", css: "conic-gradient(#ffffff, #8fc9ee, #f1d784, #ffffff, #8fc9ee)", colors: ["#ffffff", "#8fc9ee", "#f1d784", "#ffffff", "#8fc9ee"], detail: "stars" },
    { id: "nature_green", category: "Premium", name: "Natureza verde", css: "conic-gradient(#d8f2a5, #4d9a55, #163820, #94cf72, #d8f2a5)", colors: ["#d8f2a5", "#4d9a55", "#163820", "#94cf72", "#d8f2a5"], detail: "leaves" },
    { id: "ice_blue", category: "Elementais", name: "Gelo azul", css: "conic-gradient(#ffffff, #7de6ff, #256b9b, #c9fbff, #ffffff)", colors: ["#ffffff", "#7de6ff", "#256b9b", "#c9fbff", "#ffffff"], detail: "shards" },
    { id: "fire_orange", category: "Elementais", name: "Fogo laranja/vermelho", css: "conic-gradient(#fff0a0, #ff7a22, #a41d16, #ffd047, #fff0a0)", colors: ["#fff0a0", "#ff7a22", "#a41d16", "#ffd047", "#fff0a0"], detail: "flames" },
    { id: "vibranium_dark", category: "Premium", name: "Metal/vibranium escuro", css: "conic-gradient(#d9f7ff, #1b2834, #071018, #20bdf6, #d9f7ff)", colors: ["#d9f7ff", "#1b2834", "#071018", "#20bdf6", "#d9f7ff"], detail: "circuit" },
    { id: "black", category: "Sombrio", name: "Simples preta", css: "conic-gradient(#050505, #202020, #050505)", colors: ["#050505", "#1a1a1a", "#050505"] },
    { id: "iron", category: "Clássicas", name: "Ferro", css: "conic-gradient(#575b5e, #17191b, #8a8e92, #2e3134, #575b5e)", colors: ["#575b5e", "#17191b", "#8a8e92", "#2e3134"] },
    { id: "silver", category: "Clássicas", name: "Prata", css: "conic-gradient(#dfe5e7, #7f878b, #ffffff, #9fa8ad, #dfe5e7)", colors: ["#dfe5e7", "#7f878b", "#ffffff", "#9fa8ad"] },
    { id: "gold", category: "Clássicas", name: "Ouro", css: "conic-gradient(#f7e7a0, #b98227, #fff1aa, #c99534, #f7e7a0)", colors: ["#f7e7a0", "#b98227", "#fff1aa", "#c99534"] },
    { id: "oldgold", category: "Clássicas", name: "Ouro antigo", css: "conic-gradient(#b8994f, #5f4420, #d8c073, #7b5927, #b8994f)", colors: ["#b8994f", "#5f4420", "#d8c073", "#7b5927"] },
    { id: "fire", category: "Elementais", name: "Fogo", css: "conic-gradient(#ffdd73, #ef4d2f, #781616, #ff8d2b, #ffdd73)", colors: ["#ffdd73", "#ef4d2f", "#781616", "#ff8d2b"] },
    { id: "ice", category: "Elementais", name: "Gelo", css: "conic-gradient(#effcff, #75d7ec, #3274a1, #c7f6ff, #effcff)", colors: ["#effcff", "#75d7ec", "#3274a1", "#c7f6ff"] },
    { id: "lightning", category: "Elementais", name: "Raio", css: "conic-gradient(#fff7a9, #7057ff, #46d7ff, #f7fbff, #fff7a9)", colors: ["#fff7a9", "#7057ff", "#46d7ff", "#f7fbff"] },
    { id: "arcane", category: "Elementais", name: "Arcano azul", css: "conic-gradient(#5ee5ff, #184c8e, #b8f6ff, #2047a2, #5ee5ff)", colors: ["#5ee5ff", "#184c8e", "#b8f6ff", "#2047a2"] },
    { id: "purple", category: "Sombrio", name: "Magia roxa", css: "conic-gradient(#f3d3ff, #8b4fd1, #32204f, #bf77ff, #f3d3ff)", colors: ["#f3d3ff", "#8b4fd1", "#32204f", "#bf77ff"] },
    { id: "blood", category: "Sombrio", name: "Sangue", css: "conic-gradient(#f45a62, #4c070a, #a1131b, #260304, #f45a62)", colors: ["#f45a62", "#4c070a", "#a1131b", "#260304"] },
    { id: "nature", category: "Elementais", name: "Natureza", css: "conic-gradient(#c9e889, #3e8a57, #163820, #8dc66f, #c9e889)", colors: ["#c9e889", "#3e8a57", "#163820", "#8dc66f"] },
    { id: "celestial", category: "Elementais", name: "Celestial", css: "conic-gradient(#fff8d9, #83bee2, #2d4370, #f2dd94, #fff8d9)", colors: ["#fff8d9", "#83bee2", "#2d4370", "#f2dd94"] },
    { id: "shadow", category: "Sombrio", name: "Sombra", css: "conic-gradient(#7e8590, #12141b, #331d42, #050509, #7e8590)", colors: ["#7e8590", "#12141b", "#331d42", "#050509"] },
    { id: "legendary", category: "Premium", name: "Lendaria animada", css: "conic-gradient(#fff4a6, #f04a3a, #6f5cff, #44d7a8, #fff4a6)", colors: ["#fff4a6", "#f04a3a", "#6f5cff", "#44d7a8"], animated: true },
  ];

  const TOKEN_FRAMES = [
    { id: "arcane_purple", layers: [
      { type: "outerGlow", color: "#8b5cf6", strength: 1.2 },
      { type: "ring", width: 1, colors: ["#f7d7ff", "#8b5cf6", "#21133a", "#c084fc"] },
      { type: "ring", offset: -0.36, width: 0.18, colors: ["#ffffff", "#d8b4fe"], alpha: 0.62 },
      { type: "details", detail: "runes" },
      { type: "innerShadow" },
    ] },
    { id: "noble_gold", layers: [
      { type: "outerGlow", color: "#f5d06f", strength: 0.9 },
      { type: "ring", width: 1, colors: ["#fff7bd", "#d4a344", "#6b451c", "#ffe08a"] },
      { type: "ring", offset: -0.38, width: 0.2, colors: ["#ffffff", "#c58b2a"], alpha: 0.72 },
      { type: "details", detail: "crown" },
      { type: "texture", color: "#fff5bd" },
    ] },
    { id: "warrior_red", layers: [
      { type: "outerGlow", color: "#d84c36", strength: 1 },
      { type: "ring", width: 1, colors: ["#ffd0a0", "#b83228", "#471013", "#de7a38"] },
      { type: "details", detail: "rivets" },
      { type: "texture", color: "#ffd0a0" },
      { type: "innerShadow" },
    ] },
    { id: "necromancer_dark", layers: [
      { type: "outerGlow", color: "#7c3aed", strength: 1.1 },
      { type: "ring", width: 1, colors: ["#c4a7ff", "#30203d", "#050507", "#6a284d"] },
      { type: "details", detail: "spikes" },
      { type: "texture", color: "#c4a7ff" },
      { type: "innerShadow" },
    ] },
    { id: "celestial_gold", layers: [
      { type: "outerGlow", color: "#dff5ff", strength: 1.1 },
      { type: "ring", width: 1, colors: ["#ffffff", "#8fc9ee", "#f1d784", "#ffffff"] },
      { type: "ring", offset: -0.42, width: 0.18, colors: ["#fffbe4", "#8fc9ee"], alpha: 0.7 },
      { type: "details", detail: "stars" },
    ] },
    { id: "nature_green", layers: [
      { type: "outerGlow", color: "#76b85d", strength: 0.85 },
      { type: "ring", width: 1, colors: ["#d8f2a5", "#4d9a55", "#163820", "#94cf72"] },
      { type: "details", detail: "leaves" },
      { type: "texture", color: "#c9e889" },
    ] },
    { id: "ice_blue", layers: [
      { type: "outerGlow", color: "#7de6ff", strength: 1 },
      { type: "ring", width: 1, colors: ["#ffffff", "#7de6ff", "#256b9b", "#c9fbff"] },
      { type: "details", detail: "shards" },
      { type: "ring", offset: -0.34, width: 0.16, colors: ["#ffffff", "#7de6ff"], alpha: 0.68 },
    ] },
    { id: "fire_orange", layers: [
      { type: "outerGlow", color: "#ff7a22", strength: 1.2 },
      { type: "ring", width: 1, colors: ["#fff0a0", "#ff7a22", "#a41d16", "#ffd047"] },
      { type: "details", detail: "flames" },
      { type: "texture", color: "#ffe08a" },
    ] },
    { id: "vibranium_dark", layers: [
      { type: "outerGlow", color: "#20bdf6", strength: 1 },
      { type: "ring", width: 1, colors: ["#d9f7ff", "#1b2834", "#071018", "#20bdf6"] },
      { type: "ring", offset: -0.38, width: 0.16, colors: ["#8df2ff", "#13212b"], alpha: 0.74 },
      { type: "details", detail: "circuit" },
      { type: "innerShadow" },
    ] },
  ];

  TOKEN_FRAMES.forEach((frame) => {
    const border = borderStyles.find((item) => item.id === frame.id);
    if (border) border.layers = frame.layers;
  });

  const TOKEN_PRESETS = [
    {
      id: "boss_shadow",
      name: "Token Boss Sombrio",
      category: "Boss",
      border: "necromancer_dark",
      thickness: 64,
      intensity: 1.38,
      color: "#7c3aed",
      filters: { glow: 24, shadow: 34, vignette: 0.38, contrast: 108, saturation: 104 },
      custom: { thickness: 70, outerGlow: 34, innerGlow: 0.24, innerShadow: 0.68, outerLine: 0.9, innerLine: 0.94, bevel: 0.68, tint: "#7c3aed", tintStrength: 0.07, baseStrength: 0.18 },
    },
    {
      id: "hero_gold",
      name: "Token Herói Dourado",
      category: "Herói",
      border: "noble_gold",
      thickness: 50,
      intensity: 1.18,
      color: "#f2c35b",
      filters: { glow: 18, shadow: 24, vignette: 0.22, brightness: 104, saturation: 108 },
      custom: { thickness: 54, outerGlow: 24, innerGlow: 0.3, innerShadow: 0.3, outerLine: 0.95, innerLine: 0.82, bevel: 0.62, tint: "#f2c35b", tintStrength: 0.04, baseStrength: 0.13 },
    },
    {
      id: "arcane_mage",
      name: "Token Mago Arcano",
      category: "Arcano",
      border: "arcane_purple",
      thickness: 52,
      intensity: 1.24,
      color: "#9b6dff",
      filters: { glow: 28, shadow: 22, vignette: 0.26, saturation: 114 },
      custom: { thickness: 56, outerGlow: 32, innerGlow: 0.42, innerShadow: 0.26, outerLine: 0.82, innerLine: 0.86, bevel: 0.5, tint: "#9b6dff", tintStrength: 0.07, baseStrength: 0.12 },
    },
    {
      id: "necromancer",
      name: "Token Necromante",
      category: "Sombrio",
      border: "shadow",
      thickness: 56,
      intensity: 1.32,
      color: "#6a284d",
      filters: { glow: 18, shadow: 34, vignette: 0.44, brightness: 95, saturation: 96 },
      custom: { thickness: 58, outerGlow: 24, innerGlow: 0.18, innerShadow: 0.72, outerLine: 0.68, innerLine: 0.92, bevel: 0.58, tint: "#6a284d", tintStrength: 0.1, baseStrength: 0.22 },
    },
    {
      id: "celestial",
      name: "Token Celestial",
      category: "Divino",
      border: "celestial_gold",
      thickness: 42,
      intensity: 1.08,
      color: "#f1d784",
      filters: { glow: 24, shadow: 16, vignette: 0.14, brightness: 108, saturation: 106 },
      custom: { thickness: 44, outerGlow: 28, innerGlow: 0.44, innerShadow: 0.16, outerLine: 0.88, innerLine: 0.68, bevel: 0.44, tint: "#f1d784", tintStrength: 0.05, baseStrength: 0.1 },
    },
    {
      id: "ice",
      name: "Token Gelo",
      category: "Elemental",
      border: "ice_blue",
      thickness: 40,
      intensity: 1.14,
      color: "#7de6ff",
      filters: { glow: 24, shadow: 18, vignette: 0.2, brightness: 103, saturation: 112 },
      custom: { thickness: 42, outerGlow: 28, innerGlow: 0.36, innerShadow: 0.22, outerLine: 0.86, innerLine: 0.78, bevel: 0.52, tint: "#7de6ff", tintStrength: 0.06, baseStrength: 0.11 },
    },
    {
      id: "fire",
      name: "Token Fogo",
      category: "Elemental",
      border: "fire_orange",
      thickness: 54,
      intensity: 1.32,
      color: "#ff7a22",
      filters: { glow: 30, shadow: 24, vignette: 0.28, brightness: 106, contrast: 108, saturation: 120 },
      custom: { thickness: 58, outerGlow: 34, innerGlow: 0.4, innerShadow: 0.3, outerLine: 0.84, innerLine: 0.8, bevel: 0.58, tint: "#ff7a22", tintStrength: 0.08, baseStrength: 0.14 },
    },
    {
      id: "nature",
      name: "Token Natureza",
      category: "Natural",
      border: "nature_green",
      thickness: 42,
      intensity: 1.04,
      color: "#76b85d",
      filters: { glow: 16, shadow: 20, vignette: 0.22, saturation: 110 },
      custom: { thickness: 44, outerGlow: 20, innerGlow: 0.26, innerShadow: 0.3, outerLine: 0.72, innerLine: 0.76, bevel: 0.4, tint: "#76b85d", tintStrength: 0.07, baseStrength: 0.16 },
    },
    {
      id: "vibranium",
      name: "Token Vibranium",
      category: "Tecnológico",
      border: "vibranium_dark",
      thickness: 52,
      intensity: 1.26,
      color: "#20bdf6",
      filters: { glow: 28, shadow: 26, vignette: 0.32, contrast: 110, saturation: 110 },
      custom: { thickness: 56, outerGlow: 32, innerGlow: 0.38, innerShadow: 0.38, outerLine: 0.94, innerLine: 0.88, bevel: 0.6, tint: "#20bdf6", tintStrength: 0.09, baseStrength: 0.15 },
    },
  ];

  const state = {
    image: null,
    imageSrc: "",
    imageProps: { x: 0, y: 0, scale: 1, rotation: 0, flipX: false, flipY: false, visible: true, locked: false },
    customBorder: null,
    customBorderSrc: "",
    customBorderProps: {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      thickness: 54,
      fit: "cover",
      brightness: 100,
      contrast: 108,
      saturation: 115,
      blur: 0,
      outerGlow: 18,
      bevel: 0.55,
      innerShadow: 0.38,
      innerGlow: 0.22,
      outerLine: 0.85,
      innerLine: 0.9,
      tint: "#f2c35b",
      tintStrength: 0,
      baseStrength: 0.16,
      flipX: false,
      flipY: false,
    },
    border: "gold",
    lastBorder: "gold",
    borderEnabled: true,
    borderThickness: 36,
    borderIntensity: 1,
    borderColor: "#f2c35b",
    filters: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      grayscale: 0,
      sepia: 0,
      blur: 0,
      vignette: 0.25,
      glow: 12,
      shadow: 18,
    },
    objects: [],
    selected: "image",
    dragging: null,
    isGif: false,
    frame: 0,
    history: [],
    redo: [],
  };

  let canvas;
  let ctx;
  const els = {};
  let textEditor = null;
  let historyQueued = false;

  function init() {
    canvas = document.getElementById("tokenCanvas");
    ctx = canvas.getContext("2d");

    [
      "tokenImageInput", "tokenFlipH", "tokenFlipV", "tokenReset", "tokenCenterImage",
      "tokenFillImage", "tokenFitImage", "tokenResetImage", "tokenZoom", "tokenRotation",
      "tokenTextValue", "tokenTextFont", "tokenTextSize", "tokenTextColor", "tokenTextOutline",
      "tokenTextSmaller", "tokenTextBigger", "tokenTextAlign", "tokenAddText", "tokenStickerInput",
      "tokenStickerGallery", "tokenDuplicateLayer", "tokenDeleteLayer", "tokenExportGif", "tokenExportScale", "tokenExportPng",
      "tokenStatus", "tokenDropZone", "tokenPresetGallery", "tokenBorderPalette", "tokenBorderReset", "tokenBorderThickness", "tokenBorderIntensity",
      "tokenBorderThicknessValue", "tokenBorderColor", "tokenLayers", "tokenLayerForward", "tokenLayerBackward", "tokenCustomBorderInput",
      "tokenCustomBorderFit", "tokenCustomBorderThickness", "tokenCustomBorderThicknessValue", "tokenCustomBorderScale", "tokenCustomBorderX",
      "tokenCustomBorderY", "tokenCustomBorderRotation", "tokenCustomBorderOpacity",
      "tokenCustomBorderBrightness", "tokenCustomBorderContrast", "tokenCustomBorderSaturation",
      "tokenCustomBorderBlur", "tokenCustomBorderOuterGlow", "tokenCustomBorderBevel",
      "tokenCustomBorderInnerShadow", "tokenCustomBorderInnerGlow", "tokenCustomBorderOuterLine",
      "tokenCustomBorderInnerLine", "tokenCustomBorderTint", "tokenCustomBorderTintStrength",
      "tokenCustomBorderBaseStrength", "tokenCustomBorderFlipH",
      "tokenCustomBorderFlipV", "tokenCustomBorderReset", "tokenCustomBorderRemove", "tokenBrightness",
      "tokenContrast", "tokenSaturation", "tokenGrayscale", "tokenSepia", "tokenBlur", "tokenVignette",
      "tokenGlow", "tokenShadow",
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });

    buildBorderPalette();
    buildTokenPresets();
    buildStickerGallery();
    bindEvents();
    pushHistory();
    renderLayers();
    renderLoop();
  }

  function bindEvents() {
    els.tokenImageInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (file) loadMainImage(file, true);
    });

    els.tokenStickerInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (file) addImageObjectFromFile(file, "Sticker personalizado");
    });

    els.tokenCustomBorderInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      readFile(file).then((src) => {
        loadImage(src).then((image) => {
          pushHistory();
          state.customBorder = image;
          state.customBorderSrc = src;
          state.customBorderProps.visible = true;
          state.customBorderProps.locked = false;
          state.customBorderProps.tint = dominantImageColor(image, state.customBorderProps.tint);
          state.selected = "customBorder";
          syncControls();
          renderLayers();
          setStatus("Imagem convertida em borda circular");
        });
      });
    });

    els.tokenFlipH.addEventListener("click", () => mutateSelected((target) => {
      target.flipX = !target.flipX;
    }, "Flip horizontal"));
    els.tokenFlipV.addEventListener("click", () => mutateSelected((target) => {
      target.flipY = !target.flipY;
    }, "Flip vertical"));
    els.tokenReset.addEventListener("click", resetSelected);
    els.tokenCenterImage.addEventListener("click", centerMainImage);
    els.tokenFillImage.addEventListener("click", fillMainImage);
    els.tokenFitImage.addEventListener("click", fitMainImage);
    els.tokenResetImage.addEventListener("click", resetMainImage);

    els.tokenZoom.addEventListener("input", () => {
      const value = Number(els.tokenZoom.value);
      const target = selectedTransform();
      if (!target) return;
      target.scale = value;
      if (selectedObject()) selectedObject().scale = value;
      renderLayers();
    });

    els.tokenRotation.addEventListener("input", () => {
      const target = selectedTransform();
      if (!target) return;
      target.rotation = degreesToRadians(Number(els.tokenRotation.value));
    });

    ["tokenTextValue", "tokenTextFont", "tokenTextSize", "tokenTextColor", "tokenTextOutline"].forEach((id) => {
      els[id].addEventListener("input", updateSelectedText);
    });
    els.tokenTextSmaller.addEventListener("click", () => nudgeTextSize(-4));
    els.tokenTextBigger.addEventListener("click", () => nudgeTextSize(4));
    els.tokenTextAlign.addEventListener("click", cycleTextAlign);
    els.tokenAddText.addEventListener("click", addText);
    els.tokenDuplicateLayer.addEventListener("click", duplicateSelected);
    els.tokenDeleteLayer.addEventListener("click", deleteSelected);
    els.tokenLayerForward.addEventListener("click", () => moveSelectedLayer(1));
    els.tokenLayerBackward.addEventListener("click", () => moveSelectedLayer(-1));
    els.tokenExportPng.addEventListener("click", () => exportToken("/token/export", "rpg-forge-token.png"));
    els.tokenExportGif.addEventListener("click", () => exportToken("/token/export-gif", "rpg-forge-token.gif"));

    document.querySelectorAll("[data-token-border-preset]").forEach((button) => {
      button.addEventListener("click", () => applyBorderPreset(button.dataset.tokenBorderPreset));
    });
    els.tokenBorderReset.addEventListener("click", resetPremiumBorder);

    document.querySelectorAll("[data-token-custom-thickness]").forEach((button) => {
      button.addEventListener("click", () => applyCustomBorderThicknessPreset(Number(button.dataset.tokenCustomThickness), button.textContent.trim()));
    });

    els.tokenBorderThickness.addEventListener("input", () => {
      state.borderThickness = Number(els.tokenBorderThickness.value);
      if (state.borderThickness > 0) {
        state.borderEnabled = true;
        if (state.border === "none") state.border = state.lastBorder || "gold";
        if (state.border !== "none") state.lastBorder = state.border;
        if (state.borderIntensity === 0) state.borderIntensity = 0.8;
      } else {
        state.borderEnabled = false;
      }
      syncControls();
      updateBorderPalette();
    });
    els.tokenBorderIntensity.addEventListener("input", () => {
      state.borderIntensity = Number(els.tokenBorderIntensity.value);
    });
    els.tokenBorderColor.addEventListener("input", () => {
      state.borderColor = els.tokenBorderColor.value;
    });
    els.tokenCustomBorderScale.addEventListener("input", () => {
      state.customBorderProps.scale = Number(els.tokenCustomBorderScale.value);
    });
    els.tokenCustomBorderX.addEventListener("input", () => {
      state.customBorderProps.x = Number(els.tokenCustomBorderX.value);
    });
    els.tokenCustomBorderY.addEventListener("input", () => {
      state.customBorderProps.y = Number(els.tokenCustomBorderY.value);
    });
    els.tokenCustomBorderRotation.addEventListener("input", () => {
      state.customBorderProps.rotation = degreesToRadians(Number(els.tokenCustomBorderRotation.value));
    });
    els.tokenCustomBorderOpacity.addEventListener("input", () => {
      state.customBorderProps.opacity = Number(els.tokenCustomBorderOpacity.value);
    });
    els.tokenCustomBorderFit.addEventListener("change", () => {
      state.customBorderProps.fit = els.tokenCustomBorderFit.value;
    });
    els.tokenCustomBorderThickness.addEventListener("input", () => {
      state.customBorderProps.thickness = Number(els.tokenCustomBorderThickness.value);
      updateCustomBorderThicknessLabel();
    });
    [
      ["tokenCustomBorderBrightness", "brightness"],
      ["tokenCustomBorderContrast", "contrast"],
      ["tokenCustomBorderSaturation", "saturation"],
      ["tokenCustomBorderBlur", "blur"],
      ["tokenCustomBorderOuterGlow", "outerGlow"],
      ["tokenCustomBorderBevel", "bevel"],
      ["tokenCustomBorderInnerShadow", "innerShadow"],
      ["tokenCustomBorderInnerGlow", "innerGlow"],
      ["tokenCustomBorderOuterLine", "outerLine"],
      ["tokenCustomBorderInnerLine", "innerLine"],
      ["tokenCustomBorderTintStrength", "tintStrength"],
      ["tokenCustomBorderBaseStrength", "baseStrength"],
    ].forEach(([id, key]) => {
      els[id].addEventListener("input", () => {
        state.customBorderProps[key] = Number(els[id].value);
      });
    });
    els.tokenCustomBorderTint.addEventListener("input", () => {
      state.customBorderProps.tint = els.tokenCustomBorderTint.value;
    });
    els.tokenCustomBorderFlipH.addEventListener("click", () => mutateSelected((target) => {
      target.flipX = !target.flipX;
    }, "Borda invertida na horizontal"));
    els.tokenCustomBorderFlipV.addEventListener("click", () => mutateSelected((target) => {
      target.flipY = !target.flipY;
    }, "Borda invertida na vertical"));
    els.tokenCustomBorderReset.addEventListener("click", resetCustomBorder);
    els.tokenCustomBorderRemove.addEventListener("click", removeCustomBorder);

    const filterMap = {
      tokenBrightness: "brightness",
      tokenContrast: "contrast",
      tokenSaturation: "saturation",
      tokenGrayscale: "grayscale",
      tokenSepia: "sepia",
      tokenBlur: "blur",
      tokenVignette: "vignette",
      tokenGlow: "glow",
      tokenShadow: "shadow",
    };
    Object.entries(filterMap).forEach(([id, key]) => {
      els[id].addEventListener("input", () => {
        state.filters[key] = Number(els[id].value);
      });
    });

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKeyDown);
    els.tokenLayers.addEventListener("click", onLayerClick);
    setupDropZone();
  }

  function buildBorderPalette() {
    ["Premium", "Elementais", "Sombrio", "Clássicas"].forEach((category) => {
      const group = borderStyles.filter((border) => (border.category || "Clássicas") === category);
      if (!group.length) return;
      if (category) {
        const title = document.createElement("div");
        title.className = "border-category-title";
        title.textContent = category;
        els.tokenBorderPalette.appendChild(title);
      }
      group.forEach((border) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "border-swatch";
        button.title = border.name;
        button.setAttribute("aria-label", border.name);
        button.dataset.borderId = border.id;
        button.style.background = border.css;
        button.innerHTML = `<span class="swatch-name">${escapeHtml(border.name)}</span>`;
        button.addEventListener("click", () => {
          pushHistory();
          if (border.id === "none") {
            state.borderEnabled = false;
            state.borderThickness = 0;
            state.borderIntensity = 0;
          } else {
            state.border = border.id;
            state.lastBorder = border.id;
            state.borderEnabled = true;
            if (state.borderThickness === 0) {
              state.borderThickness = 18;
              state.borderIntensity = 0.8;
            }
          }
          if (border.colors && border.colors[1] && border.colors[1] !== "transparent") {
            state.borderColor = border.colors[1];
          }
          syncControls();
          updateBorderPalette();
          setStatus(`Borda: ${border.name}`);
        });
        els.tokenBorderPalette.appendChild(button);
      });
    });
    updateBorderPalette();
  }

  function buildTokenPresets() {
    if (!els.tokenPresetGallery) return;
    TOKEN_PRESETS.forEach((preset) => {
      const border = borderStyles.find((item) => item.id === preset.border) || borderStyles[0];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "preset-card token-preset-card";
      button.dataset.tokenPreset = preset.id;
      button.style.setProperty("--preset-gradient", border.css);
      button.innerHTML = `
        <span class="preset-preview token-ring-preview"></span>
        <span class="preset-meta">
          <strong>${escapeHtml(preset.name)}</strong>
          <small>${escapeHtml(preset.category)}</small>
        </span>
        <span class="preset-action">Aplicar</span>
      `;
      button.addEventListener("click", () => applyTokenPreset(preset.id));
      els.tokenPresetGallery.appendChild(button);
    });
  }

  function buildStickerGallery() {
    STICKERS.forEach((sticker) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = sticker;
      button.title = "Adicionar sticker";
      button.addEventListener("click", () => addSticker(sticker));
      els.tokenStickerGallery.appendChild(button);
    });
  }

  function setupDropZone() {
    ["dragenter", "dragover"].forEach((eventName) => {
      els.tokenDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        els.tokenDropZone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach((eventName) => {
      els.tokenDropZone.addEventListener(eventName, () => {
        els.tokenDropZone.classList.remove("drag-over");
      });
    });
    els.tokenDropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      const files = Array.from(event.dataTransfer.files || []).filter((file) => file.type.startsWith("image/"));
      if (!files.length) return;
      if (!state.image) {
        loadMainImage(files[0], true);
      } else {
        files.forEach((file) => addImageObjectFromFile(file, "Imagem solta"));
      }
    });
  }

  function loadMainImage(file, snapshot) {
    readFile(file).then((src) => {
      loadImage(src).then((image) => {
        if (snapshot) pushHistory();
        state.image = image;
        state.imageSrc = src;
        state.isGif = file.type === "image/gif";
        state.imageProps = { x: 0, y: 0, scale: 1, rotation: 0, flipX: false, flipY: false, visible: true, locked: false };
        state.selected = "image";
        syncControls();
        renderLayers();
        setStatus(state.isGif ? "GIF carregado; export GIF usa o quadro atual" : "Imagem carregada");
      });
    });
  }

  function addText() {
    pushHistory();
    const text = els.tokenTextValue.value.trim() || "Novo texto";
    const size = Number(els.tokenTextSize.value) || 58;
    const object = {
      id: makeId(),
      type: "text",
      label: text,
      text,
      x: CENTER,
      y: 810,
      scale: 1,
      rotation: 0,
      visible: true,
      locked: false,
      size,
      font: els.tokenTextFont.value,
      color: els.tokenTextColor.value,
      outline: els.tokenTextOutline.value,
      align: "center",
      shadow: true,
      flipX: false,
      flipY: false,
    };
    state.objects.push(object);
    state.selected = object.id;
    syncControls();
    renderLayers();
    setStatus("Texto adicionado");
  }

  function addSticker(sticker) {
    pushHistory();
    const object = {
      id: makeId(),
      type: "sticker",
      label: `Sticker ${sticker}`,
      sticker,
      x: CENTER,
      y: 700,
      scale: 1,
      rotation: 0,
      visible: true,
      locked: false,
      size: 96,
      flipX: false,
      flipY: false,
    };
    state.objects.push(object);
    state.selected = object.id;
    syncControls();
    renderLayers();
    setStatus("Sticker adicionado");
  }

  function addImageObjectFromFile(file, label) {
    readFile(file).then((src) => {
      loadImage(src).then((image) => {
        pushHistory();
        const object = {
          id: makeId(),
          type: "image",
          label,
          src,
          image,
          x: CENTER,
          y: CENTER,
          scale: 1,
          rotation: 0,
          visible: true,
          locked: false,
          width: 220,
          height: Math.max(80, 220 * (image.height / image.width)),
          flipX: false,
          flipY: false,
        };
        state.objects.push(object);
        state.selected = object.id;
        syncControls();
        renderLayers();
        setStatus(`${label} adicionado`);
      });
    });
  }

  function applyBorderPreset(preset) {
    pushHistory();
    const presets = {
      none: { enabled: false, thickness: 0, intensity: 0 },
      thin: { thickness: 12, intensity: 0.45 },
      normal: { thickness: 36, intensity: 1 },
      large: { thickness: 78, intensity: 1.35 },
    };
    const next = presets[preset] || presets.normal;
    if (next.enabled === false) {
      state.borderEnabled = false;
    } else {
      state.borderEnabled = true;
      if (state.border === "none") state.border = state.lastBorder || "gold";
      state.lastBorder = state.border;
    }
    state.borderThickness = next.thickness;
    state.borderIntensity = next.intensity;
    syncControls();
    updateBorderPalette();
    setStatus(preset === "none" ? "Modo sem borda ativado" : "Preset de borda aplicado");
  }

  function resetPremiumBorder() {
    pushHistory();
    state.border = "gold";
    state.lastBorder = "gold";
    state.borderEnabled = true;
    state.borderThickness = 36;
    state.borderIntensity = 1;
    state.borderColor = "#f2c35b";
    syncControls();
    updateBorderPalette();
    setStatus("Borda padrão restaurada");
  }

  function applyTokenPreset(presetId) {
    const preset = TOKEN_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    pushHistory();
    state.border = preset.border;
    state.lastBorder = preset.border;
    state.borderEnabled = true;
    state.borderThickness = preset.thickness;
    state.borderIntensity = preset.intensity;
    state.borderColor = preset.color;
    Object.assign(state.filters, preset.filters || {});
    Object.assign(state.customBorderProps, preset.custom || {});
    state.selected = state.customBorder ? "customBorder" : "image";
    syncControls();
    updateBorderPalette();
    renderLayers();
    setStatus(`${preset.name} aplicado`);
  }

  function selectMainImage() {
    state.selected = "image";
    syncControls();
    renderLayers();
  }

  function centerMainImage() {
    if (!state.image) return;
    pushHistory();
    state.imageProps.x = 0;
    state.imageProps.y = 0;
    selectMainImage();
    setStatus("Personagem centralizado");
  }

  function fillMainImage() {
    if (!state.image) return;
    pushHistory();
    state.imageProps.x = 0;
    state.imageProps.y = 0;
    state.imageProps.scale = 1;
    selectMainImage();
    setStatus("Imagem preenchendo o token");
  }

  function fitMainImage() {
    if (!state.image) return;
    pushHistory();
    const { imageRadius } = getTokenGeometry();
    const coverScale = Math.max((imageRadius * 2.08) / state.image.width, (imageRadius * 2.08) / state.image.height);
    const containScale = Math.min((imageRadius * 1.96) / state.image.width, (imageRadius * 1.96) / state.image.height);
    state.imageProps.x = 0;
    state.imageProps.y = 0;
    state.imageProps.scale = clamp(containScale / coverScale, 0.08, 8);
    selectMainImage();
    setStatus("Imagem ajustada ao círculo");
  }

  function resetMainImage() {
    if (!state.image) return;
    pushHistory();
    Object.assign(state.imageProps, { x: 0, y: 0, scale: 1, rotation: 0, flipX: false, flipY: false });
    selectMainImage();
    setStatus("Imagem principal resetada");
  }

  function applyCustomBorderThicknessPreset(value, label) {
    pushHistory();
    state.customBorderProps.thickness = clamp(value, 8, 240);
    if (state.customBorder) state.selected = "customBorder";
    syncControls();
    renderLayers();
    setStatus(`${label}: ${Math.round(state.customBorderProps.thickness)} px`);
  }

  function mutateSelected(mutator, message) {
    const target = selectedTransform();
    if (!target || isSelectedLocked()) return;
    pushHistory();
    mutator(target);
    syncControls();
    renderLayers();
    if (message) setStatus(message);
  }

  function resetSelected() {
    pushHistory();
    if (state.selected === "customBorder") {
      Object.assign(state.customBorderProps, {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        thickness: 54,
        fit: "cover",
        brightness: 100,
        contrast: 108,
        saturation: 115,
        blur: 0,
        outerGlow: 18,
        bevel: 0.55,
        innerShadow: 0.38,
        innerGlow: 0.22,
        outerLine: 0.85,
        innerLine: 0.9,
        tintStrength: 0,
        baseStrength: 0.16,
        flipX: false,
        flipY: false,
      });
    } else if (selectedObject()) {
      const object = selectedObject();
      object.scale = 1;
      object.rotation = 0;
      object.flipX = false;
      object.flipY = false;
    } else {
      Object.assign(state.imageProps, { x: 0, y: 0, scale: 1, rotation: 0, flipX: false, flipY: false });
    }
    syncControls();
    renderLayers();
    setStatus("Seleção resetada");
  }

  function resetCustomBorder() {
    if (!state.customBorder) return;
    pushHistory();
    Object.assign(state.customBorderProps, {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 1,
      thickness: 54,
      fit: "cover",
      brightness: 100,
      contrast: 108,
      saturation: 115,
      blur: 0,
      outerGlow: 18,
      bevel: 0.55,
      innerShadow: 0.38,
      innerGlow: 0.22,
      outerLine: 0.85,
      innerLine: 0.9,
      tintStrength: 0,
      baseStrength: 0.16,
      flipX: false,
      flipY: false,
    });
    state.selected = "customBorder";
    syncControls();
    renderLayers();
    setStatus("Borda por imagem resetada");
  }

  function removeCustomBorder() {
    if (!state.customBorder || state.customBorderProps.locked) return;
    pushHistory();
    state.customBorder = null;
    state.customBorderSrc = "";
    state.selected = "image";
    syncControls();
    renderLayers();
    setStatus("Imagem da borda removida");
  }

  function updateSelectedText() {
    const selected = selectedObject();
    if (!selected || selected.type !== "text") return;
    selected.text = els.tokenTextValue.value || selected.text;
    selected.label = selected.text;
    selected.font = els.tokenTextFont.value;
    selected.color = els.tokenTextColor.value;
    selected.outline = els.tokenTextOutline.value;
    selected.size = Number(els.tokenTextSize.value) || selected.size;
    renderLayers();
  }

  function nudgeTextSize(delta) {
    const object = selectedObject();
    if (!object || object.type !== "text") return;
    pushHistory();
    object.size = clamp(object.size + delta, 12, 220);
    els.tokenTextSize.value = Math.round(object.size);
    syncControls();
    renderLayers();
  }

  function cycleTextAlign() {
    const object = selectedObject();
    if (!object || object.type !== "text") return;
    pushHistory();
    const current = TEXT_ALIGNS.indexOf(object.align || "center");
    object.align = TEXT_ALIGNS[(current + 1) % TEXT_ALIGNS.length];
    els.tokenTextAlign.textContent = object.align === "center" ? "Centro" : object.align === "left" ? "Esq." : "Dir.";
    setStatus(`Alinhamento: ${els.tokenTextAlign.textContent}`);
  }

  function duplicateSelected() {
    if (state.selected === "image" || state.selected === "customBorder") return;
    const object = selectedObject();
    if (!object) return;
    pushHistory();
    const clone = cloneLayer(object);
    clone.id = makeId();
    clone.x += 34;
    clone.y += 34;
    clone.label = `${clone.label || layerName(clone)} copia`;
    state.objects.push(clone);
    hydrateObject(clone);
    state.selected = clone.id;
    syncControls();
    renderLayers();
    setStatus("Camada duplicada");
  }

  function deleteSelected() {
    if (state.selected === "image") {
      if (state.imageProps.locked) return;
      pushHistory();
      state.image = null;
      state.imageSrc = "";
      state.selected = "";
      renderLayers();
      setStatus("Imagem removida");
      return;
    }
    if (state.selected === "customBorder") {
      if (state.customBorderProps.locked) return;
      pushHistory();
      state.customBorder = null;
      state.customBorderSrc = "";
      state.selected = "image";
      renderLayers();
      setStatus("Moldura removida");
      return;
    }
    const index = state.objects.findIndex((object) => object.id === state.selected);
    if (index >= 0 && !state.objects[index].locked) {
      pushHistory();
      state.objects.splice(index, 1);
      state.selected = state.image ? "image" : "";
      syncControls();
      renderLayers();
      setStatus("Camada excluida");
    }
  }

  function moveSelectedLayer(direction) {
    const index = state.objects.findIndex((object) => object.id === state.selected);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= state.objects.length) return;
    pushHistory();
    const [object] = state.objects.splice(index, 1);
    state.objects.splice(target, 0, object);
    renderLayers();
  }

  function onLayerClick(event) {
    const button = event.target.closest("button");
    const item = event.target.closest(".layer-item");
    if (!item) return;
    const id = item.dataset.layerId;
    const action = button ? button.dataset.layerAction : "";

    if (!action) {
      state.selected = id;
      syncControls();
      renderLayers();
      return;
    }

    pushHistory();
    if (action === "visible") setLayerFlag(id, "visible", !getLayerVisibility(id));
    if (action === "lock") setLayerFlag(id, "locked", !getLayerLocked(id));
    if (action === "delete") {
      state.selected = id;
      deleteSelected();
      return;
    }
    if (action === "duplicate") {
      state.selected = id;
      duplicateSelected();
      return;
    }
    renderLayers();
  }

  function onPointerDown(event) {
    const point = canvasPoint(event);
    const handleHit = hitHandle(point);
    const hit = handleHit ? state.selected : hitTest(point);
    state.selected = hit || "image";
    syncControls();
    renderLayers();

    if (isSelectedLocked()) return;
    if (handleHit === "delete") {
      event.preventDefault();
      deleteSelected();
      return;
    }
    if (handleHit === "duplicate") {
      event.preventDefault();
      duplicateSelected();
      return;
    }

    const bounds = selectedBounds();
    state.dragging = {
      mode: handleHit || "move",
      start: point,
      startBounds: bounds,
      objectStart: snapshotSelectedTransform(),
    };
    canvas.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    if (!state.dragging) return;
    const point = canvasPoint(event);
    const start = state.dragging.start;
    const dx = point.x - start.x;
    const dy = point.y - start.y;
    const target = selectedTransform();
    if (!target) return;

    if (state.dragging.mode === "move") {
      target.x = (state.dragging.objectStart.x || 0) + dx;
      target.y = (state.dragging.objectStart.y || 0) + dy;
    }
    if (state.dragging.mode === "rotate") {
      const bounds = state.dragging.startBounds;
      target.rotation = Math.atan2(point.y - bounds.cy, point.x - bounds.cx) + Math.PI / 2;
    }
    if (state.dragging.mode && state.dragging.mode.startsWith("resize")) {
      const bounds = state.dragging.startBounds;
      const startDistance = Math.max(12, Math.hypot(start.x - bounds.cx, start.y - bounds.cy));
      const currentDistance = Math.max(12, Math.hypot(point.x - bounds.cx, point.y - bounds.cy));
      const factor = clamp(currentDistance / startDistance, 0.08, 8);
      target.scale = clamp(state.dragging.objectStart.scale * factor, 0.08, 8);
      const object = selectedObject();
      if (object) object.scale = target.scale;
    }
    syncControls();
  }

  function onPointerUp() {
    if (state.dragging) {
      pushHistory();
      state.dragging = null;
      renderLayers();
    }
  }

  function onWheel(event) {
    event.preventDefault();
    const target = selectedTransform();
    if (!target || isSelectedLocked()) return;
    const factor = event.deltaY > 0 ? 0.94 : 1.06;
    target.scale = clamp(target.scale * factor, 0.08, 8);
    const object = selectedObject();
    if (object) object.scale = target.scale;
    syncControls();
  }

  function onDoubleClick(event) {
    const point = canvasPoint(event);
    const hit = hitTest(point);
    state.selected = hit || state.selected;
    const object = selectedObject();
    if (object && object.type === "text") openTextEditor(object);
  }

  function onKeyDown(event) {
    if (isTypingTarget(event.target)) return;
    const ctrl = event.ctrlKey || event.metaKey;
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      deleteSelected();
    }
    if (ctrl && event.key.toLowerCase() === "c") {
      const object = selectedObject();
      if (object) state.clipboard = cloneLayer(object);
    }
    if (ctrl && event.key.toLowerCase() === "v") {
      event.preventDefault();
      if (state.clipboard) {
        pushHistory();
        const clone = cloneLayer(state.clipboard);
        clone.id = makeId();
        clone.x += 26;
        clone.y += 26;
        state.objects.push(clone);
        hydrateObject(clone);
        state.selected = clone.id;
        renderLayers();
      }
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

  function nudgeSelected(key, amount) {
    const target = selectedTransform();
    if (!target || isSelectedLocked()) return;
    if (key === "ArrowLeft") target.x -= amount;
    if (key === "ArrowRight") target.x += amount;
    if (key === "ArrowUp") target.y -= amount;
    if (key === "ArrowDown") target.y += amount;
  }

  function renderLoop() {
    state.frame += 0.012;
    renderToken({ selection: true });
    requestAnimationFrame(renderLoop);
  }

  function renderToken(options = {}) {
    const selection = options.selection !== false;
    ctx.clearRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);
    drawTokenImage();
    if (isBorderVisible()) drawBorder();
    drawCustomBorder();
    drawObjects();
    if (!state.image) drawEmptyToken();
    if (selection) drawSelectionOverlay();
  }

  function drawTokenImage() {
    const geometry = getTokenGeometry();
    ctx.save();
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, geometry.imageRadius, 0, TAU);
    ctx.clip();
    ctx.clearRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);

    if (state.image && state.imageProps.visible !== false) {
      const draw = imageDrawMetrics();
      ctx.save();
      ctx.translate(draw.cx, draw.cy);
      ctx.rotate(state.imageProps.rotation);
      ctx.scale(state.imageProps.flipX ? -draw.scale : draw.scale, state.imageProps.flipY ? -draw.scale : draw.scale);
      ctx.filter = filterString();
      ctx.shadowColor = `rgba(105, 210, 255, ${state.filters.glow / 120})`;
      ctx.shadowBlur = isBorderVisible() || hasVisibleCustomBorder() ? state.filters.glow : 0;
      ctx.drawImage(state.image, -state.image.width / 2, -state.image.height / 2);
      ctx.restore();
    } else {
      drawRunes(geometry.imageRadius);
    }

    if (state.filters.vignette > 0 && state.image) {
      const gradient = ctx.createRadialGradient(CENTER, CENTER, geometry.imageRadius * 0.25, CENTER, CENTER, geometry.imageRadius);
      gradient.addColorStop(0, "rgba(0,0,0,0)");
      gradient.addColorStop(1, `rgba(0,0,0,${state.filters.vignette})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);
    }
    ctx.restore();
  }

  function drawBorder() {
    const border = borderStyles.find((item) => item.id === state.border) || borderStyles[4];
    const pulse = border.animated ? state.frame : 0;
    const alpha = clamp(state.borderIntensity, 0, 2);
    const radii = tokenBorderRadii();
    ctx.save();
    if (border.layers) {
      drawLayeredBorder(border, alpha, pulse, radii);
      ctx.restore();
      return;
    }
    ctx.globalAlpha = clamp(0.42 + alpha * 0.32, 0, 1);
    ctx.shadowColor = state.borderColor;
    ctx.shadowBlur = Math.min(state.filters.shadow * alpha + 4, 14);
    ctx.lineWidth = radii.thickness;
    ctx.strokeStyle = makeGradient(border.colors, pulse);
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, radii.centerRadius, 0, TAU);
    ctx.stroke();

    if (radii.thickness > 8) {
      ctx.globalAlpha = clamp(alpha * 0.35, 0, 0.5);
      ctx.shadowBlur = 0;
      ctx.lineWidth = Math.max(2, radii.thickness * 0.12);
      ctx.strokeStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, radii.innerRadius + ctx.lineWidth / 2, 0, TAU);
      ctx.stroke();
    }
    if (radii.thickness > 22) {
      ctx.globalAlpha = clamp(alpha * 0.28, 0, 0.62);
      ctx.lineWidth = Math.max(2, radii.thickness * 0.06);
      ctx.strokeStyle = "rgba(0,0,0,0.72)";
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, radii.centerRadius, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.38)";
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, radii.outerRadius - ctx.lineWidth / 2, 0, TAU);
      ctx.stroke();
    }
    drawBorderDetails(border, alpha, radii.centerRadius);
    ctx.restore();
  }

  function drawLayeredBorder(border, alpha, pulse, radii) {
    const { thickness, outerRadius, centerRadius, innerRadius } = radii;
    border.layers.forEach((layer) => {
      if (layer.type === "outerGlow") {
        ctx.save();
        const glowWidth = thickness * 0.58;
        ctx.globalAlpha = clamp(0.28 + alpha * 0.24, 0, 0.86);
        ctx.shadowColor = layer.color || state.borderColor;
        ctx.shadowBlur = Math.min(state.filters.shadow * (layer.strength || 1) + 8, TOKEN_SAFE_MARGIN * 0.65);
        ctx.lineWidth = glowWidth;
        ctx.strokeStyle = layer.color || state.borderColor;
        ctx.beginPath();
        ctx.arc(CENTER, CENTER, centerRadius, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      if (layer.type === "ring") {
        const width = Math.max(2, thickness * (layer.width || 1));
        const radius = clamp(
          centerRadius + thickness * (layer.offset || 0),
          innerRadius + width / 2,
          outerRadius - width / 2,
        );
        ctx.save();
        ctx.globalAlpha = clamp((layer.alpha ?? 1) * (0.46 + alpha * 0.32), 0, 1);
        ctx.shadowColor = state.borderColor;
        ctx.shadowBlur = layer.offset ? 0 : state.filters.shadow * 0.42;
        ctx.lineWidth = width;
        ctx.strokeStyle = makeGradient(layer.colors || border.colors, pulse);
        ctx.beginPath();
        ctx.arc(CENTER, CENTER, radius, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      if (layer.type === "innerShadow") {
        ctx.save();
        ctx.globalAlpha = clamp(alpha * 0.42, 0, 0.74);
        ctx.lineWidth = Math.max(4, thickness * 0.18);
        ctx.strokeStyle = "rgba(0,0,0,0.72)";
        ctx.beginPath();
        ctx.arc(CENTER, CENTER, innerRadius + ctx.lineWidth / 2, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      if (layer.type === "texture") drawBorderTexture(layer.color || "#ffffff", alpha, outerRadius);
      if (layer.type === "details") drawBorderDetails({ ...border, detail: layer.detail || border.detail }, alpha, centerRadius);
    });
  }

  function tokenBorderRadii(thicknessValue = state.borderThickness) {
    const geometry = getTokenGeometry({ borderThickness: thicknessValue, includeCustomBorder: false });
    const thickness = geometry.frameThickness;
    const outerRadius = geometry.outerRadius;
    const innerRadius = geometry.innerRadius;
    const centerRadius = innerRadius + thickness / 2;
    return { thickness, outerRadius, centerRadius, innerRadius };
  }

  function getTokenGeometry(options = {}) {
    const outerRadius = TOKEN_MAX_OUTER_RADIUS;
    const proceduralThickness = isBorderVisible()
      ? clamp(options.borderThickness ?? state.borderThickness, 0, 240)
      : 0;
    const customThickness = options.includeCustomBorder === false || !hasVisibleCustomBorder()
      ? 0
      : clamp(state.customBorderProps.thickness || 54, 8, 240);
    const frameThickness = clamp(Math.max(proceduralThickness, customThickness), 0, outerRadius - 80);
    const innerRadius = outerRadius - frameThickness;
    const imageGap = frameThickness > 0 ? TOKEN_IMAGE_GAP : 0;
    const imageRadius = Math.max(0, innerRadius - imageGap);
    return {
      centerX: CENTER,
      centerY: CENTER,
      outerRadius,
      frameThickness,
      innerRadius,
      imageRadius,
      safePadding: TOKEN_SAFE_MARGIN,
    };
  }

  function isBorderVisible() {
    return state.borderEnabled !== false && state.border !== "none" && state.borderThickness > 0;
  }

  function hasVisibleCustomBorder() {
    return !!state.customBorder && state.customBorderProps.visible !== false;
  }

  function drawBorderTexture(color, alpha, outerRadius) {
    if (state.borderThickness < 26) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha * 0.18, 0, 0.34);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    for (let index = 0; index < 44; index += 1) {
      const angle = (index / 44) * TAU;
      const radius = outerRadius - state.borderThickness * (0.28 + (index % 5) * 0.08);
      const length = 12 + (index % 4) * 7;
      const x = CENTER + Math.cos(angle) * radius;
      const y = CENTER + Math.sin(angle) * radius;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-length / 2, 0);
      ctx.lineTo(length / 2, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawBorderDetails(border, alpha, outerRadius) {
    if (!border.detail || state.borderThickness < 18) return;
    const count = ["circuit", "rivets"].includes(border.detail) ? 32 : 24;
    const detailRadius = outerRadius;
    ctx.save();
    ctx.globalAlpha = clamp(0.32 + alpha * 0.28, 0, 0.86);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.strokeStyle = "rgba(0,0,0,0.42)";
    ctx.lineWidth = 2;
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * TAU + state.frame * (border.animated ? 0.4 : 0);
      ctx.save();
      ctx.translate(CENTER + Math.cos(angle) * detailRadius, CENTER + Math.sin(angle) * detailRadius);
      ctx.rotate(angle + Math.PI / 2);
      if (border.detail === "runes") {
        ctx.font = "700 22px Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(index % 2 ? "✧" : "✦", 0, 0);
      } else if (border.detail === "rivets" || border.detail === "crown") {
        ctx.beginPath();
        ctx.arc(0, 0, border.detail === "crown" && index % 4 === 0 ? 7 : 5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      } else if (border.detail === "spikes" || border.detail === "shards" || border.detail === "flames") {
        const height = border.detail === "flames" ? 22 : 18;
        ctx.beginPath();
        ctx.moveTo(0, -height);
        ctx.lineTo(7, 8);
        ctx.lineTo(-7, 8);
        ctx.closePath();
        ctx.fill();
      } else if (border.detail === "leaves") {
        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 14, 0, 0, TAU);
        ctx.fill();
      } else if (border.detail === "stars") {
        ctx.font = "700 18px Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✦", 0, 0);
      } else if (border.detail === "circuit") {
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(10, 0);
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 12);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCustomBorder() {
    if (!state.customBorder || state.customBorderProps.visible === false) return;
    const props = state.customBorderProps;
    const { thickness, outerRadius, innerRadius } = customBorderRadii(props);
    const alpha = clamp(props.opacity, 0, 1);

    ctx.save();

    if ((props.outerGlow || 0) > 0) {
      ctx.globalAlpha = alpha;
      ctx.shadowColor = props.tint || state.borderColor;
      ctx.shadowBlur = Math.min(props.outerGlow, TOKEN_SAFE_MARGIN * 0.65);
      ctx.lineWidth = thickness * 0.72;
      ctx.strokeStyle = props.tint || state.borderColor;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, innerRadius + thickness / 2, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    ringPath(outerRadius, innerRadius);
    ctx.clip("evenodd");
    drawCustomBorderBaseFill(props, outerRadius, innerRadius, alpha);
    drawCustomBorderTexture(props, outerRadius, { alpha: alpha * 0.42, blur: 14, scaleBoost: 1.08 });
    ctx.globalAlpha = alpha;
    ctx.filter = customBorderFilter(props);
    drawCustomBorderTexture(props, outerRadius);

    if ((props.tintStrength || 0) > 0) {
      ctx.filter = "none";
      ctx.globalAlpha = alpha * clamp(props.tintStrength, 0, 1);
      ctx.fillStyle = props.tint || state.borderColor;
      ctx.fillRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);
    }

    ctx.restore();

    drawCustomBorderBevel(props, outerRadius, innerRadius, thickness, alpha);
  }

  function customBorderRadii(props = state.customBorderProps) {
    const thickness = clamp(props.thickness || 54, 8, 240);
    const { outerRadius } = getTokenGeometry({ includeCustomBorder: false });
    const innerRadius = outerRadius - thickness;
    return { thickness, outerRadius, innerRadius };
  }

  function drawCustomBorderBaseFill(props, outerRadius, innerRadius, alpha) {
    const tint = props.tint || state.borderColor || "#f2c35b";
    const gradient = ctx.createRadialGradient(CENTER, CENTER, innerRadius, CENTER, CENTER, outerRadius);
    gradient.addColorStop(0, mixHexColor(tint, "#000000", 0.68));
    gradient.addColorStop(0.55, mixHexColor(tint, "#000000", 0.12));
    gradient.addColorStop(1, mixHexColor(tint, "#ffffff", 0.42));
    ctx.save();
    ctx.filter = "none";
    ctx.globalAlpha = alpha * clamp(props.baseStrength ?? 0.16, 0, 0.55);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);
    ctx.restore();
  }

  function drawCustomBorderTexture(props, outerRadius, options = {}) {
    const image = state.customBorder;
    const diameter = outerRadius * 2;
    ctx.save();
    if (options.alpha !== undefined) ctx.globalAlpha = options.alpha;
    if (options.blur) ctx.filter = `${customBorderFilter(props)} blur(${options.blur}px)`;
    ctx.translate(CENTER + (props.x || 0), CENTER + (props.y || 0));
    ctx.rotate(props.rotation || 0);
    ctx.scale(props.flipX ? -1 : 1, props.flipY ? -1 : 1);

    if (props.fit === "tile") {
      const tileScale = clamp((props.scale || 1) * (options.scaleBoost || 1), 0.2, 4);
      const tileW = Math.max(24, image.width * tileScale);
      const tileH = Math.max(24, image.height * tileScale);
      const tileCanvas = document.createElement("canvas");
      tileCanvas.width = Math.ceil(tileW);
      tileCanvas.height = Math.ceil(tileH);
      const tileContext = tileCanvas.getContext("2d");
      tileContext.imageSmoothingEnabled = true;
      tileContext.imageSmoothingQuality = "high";
      tileContext.drawImage(image, 0, 0, tileCanvas.width, tileCanvas.height);
      const pattern = ctx.createPattern(tileCanvas, "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(-diameter * 1.25, -diameter * 1.25, diameter * 2.5, diameter * 2.5);
      }
      ctx.restore();
      return;
    }

    let drawW = diameter;
    let drawH = diameter;
    if (props.fit !== "stretch") {
      const fitScale = props.fit === "contain"
        ? Math.min(diameter / image.width, diameter / image.height)
        : Math.max(diameter / image.width, diameter / image.height);
      drawW = image.width * fitScale;
      drawH = image.height * fitScale;
    }
    drawW *= (props.scale || 1) * (options.scaleBoost || 1);
    drawH *= (props.scale || 1) * (options.scaleBoost || 1);
    ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }

  function drawCustomBorderBevel(props, outerRadius, innerRadius, thickness, alpha) {
    const bevel = clamp(props.bevel || 0, 0, 1);
    const innerShadow = clamp(props.innerShadow ?? 0.38, 0, 1);
    const innerGlow = clamp(props.innerGlow ?? 0.22, 0, 1);
    const outerLine = clamp(props.outerLine ?? 0.85, 0, 1);
    const innerLine = clamp(props.innerLine ?? 0.9, 0, 1);
    if (!bevel && !innerShadow && !innerGlow && !outerLine && !innerLine && thickness < 14) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    if (outerLine) {
      ctx.lineWidth = Math.max(1.5, thickness * 0.035);
      ctx.strokeStyle = `rgba(255,255,255,${0.2 + outerLine * 0.34})`;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, outerRadius - ctx.lineWidth, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = `rgba(0,0,0,${0.16 + outerLine * 0.22})`;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, outerRadius - thickness * 0.11, 0, TAU);
      ctx.stroke();
    }

    if (innerLine) {
      ctx.lineWidth = Math.max(1.5, thickness * 0.045);
      ctx.strokeStyle = `rgba(0,0,0,${0.2 + innerLine * 0.38})`;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, innerRadius + ctx.lineWidth, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,255,255,${0.12 + innerLine * 0.2})`;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, innerRadius + thickness * 0.16, 0, TAU);
      ctx.stroke();
    }

    if (innerGlow) {
      ctx.globalAlpha = alpha * innerGlow;
      ctx.lineWidth = Math.max(2, thickness * 0.13);
      ctx.strokeStyle = props.tint || state.borderColor;
      ctx.shadowColor = props.tint || state.borderColor;
      ctx.shadowBlur = 18 * innerGlow;
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, innerRadius + thickness * 0.42, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    if (innerShadow || bevel) {
      ctx.globalAlpha = alpha * Math.max(innerShadow, bevel * 0.62);
      ctx.lineWidth = Math.max(2, thickness * 0.2);
      ctx.strokeStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, innerRadius + thickness * 0.22, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  function ringPath(outerRadius, innerRadius) {
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, outerRadius, 0, TAU);
    ctx.arc(CENTER, CENTER, innerRadius, 0, TAU, true);
    ctx.closePath();
  }

  function customBorderFilter(props) {
    return [
      `brightness(${props.brightness || 100}%)`,
      `contrast(${props.contrast || 100}%)`,
      `saturate(${props.saturation || 100}%)`,
      `blur(${props.blur || 0}px)`,
    ].join(" ");
  }

  function drawObjects() {
    state.objects.forEach((object) => {
      if (object.visible === false) return;
      ctx.save();
      ctx.translate(object.x, object.y);
      ctx.rotate(object.rotation || 0);
      ctx.scale(object.flipX ? -1 : 1, object.flipY ? -1 : 1);

      if (object.type === "text") drawTextObject(object);
      if (object.type === "sticker") drawStickerObject(object);
      if (object.type === "image") drawImageObject(object);

      ctx.restore();
    });
  }

  function drawTextObject(object) {
    const size = object.size * (object.scale || 1);
    ctx.font = `800 ${size}px ${object.font}`;
    ctx.textAlign = object.align || "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    if (object.shadow) {
      ctx.shadowColor = "rgba(0,0,0,0.8)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
    }
    ctx.lineWidth = Math.max(3, size * 0.09);
    ctx.strokeStyle = object.outline;
    ctx.strokeText(object.text, 0, 0);
    ctx.fillStyle = object.color;
    ctx.fillText(object.text, 0, 0);
  }

  function drawStickerObject(object) {
    const size = object.size * (object.scale || 1);
    ctx.font = `${size}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.72)";
    ctx.shadowBlur = 14;
    ctx.fillText(object.sticker, 0, 0);
  }

  function drawImageObject(object) {
    if (!object.image) hydrateObject(object);
    if (!object.image) return;
    const box = objectBounds(object);
    ctx.drawImage(object.image, -box.w / 2, -box.h / 2, box.w, box.h);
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
    ctx.arc(x, y, 18, 0, TAU);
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

  function drawRunes(radius = getTokenGeometry().imageRadius) {
    const gradient = ctx.createRadialGradient(CENTER, CENTER, 20, CENTER, CENTER, radius);
    gradient.addColorStop(0, "#273446");
    gradient.addColorStop(0.56, "#151922");
    gradient.addColorStop(1, "#080a0f");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, TOKEN_SIZE, TOKEN_SIZE);
    ctx.strokeStyle = "rgba(215,180,91,0.22)";
    ctx.lineWidth = 3;
    for (let ringRadius = Math.min(140, radius * 0.34); ringRadius <= radius * 0.9; ringRadius += 92) {
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, ringRadius, 0, TAU);
      ctx.stroke();
    }
  }

  function drawEmptyToken() {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(246,239,224,0.72)";
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText("Arraste ou envie uma imagem", CENTER, CENTER - 14);
    ctx.fillStyle = "rgba(169,172,182,0.78)";
    ctx.font = "22px system-ui, sans-serif";
    ctx.fillText("O PNG final sai circular e transparente", CENTER, CENTER + 34);
    ctx.restore();
  }

  function renderLayers() {
    els.tokenLayers.innerHTML = "";
    const layers = [];
    layers.push({ id: "image", label: "Imagem principal", type: "Base", visible: state.imageProps.visible !== false, locked: state.imageProps.locked });
    if (state.customBorder) {
      layers.push({ id: "customBorder", label: "Imagem como borda", type: "Anel", visible: state.customBorderProps.visible !== false, locked: state.customBorderProps.locked });
    }
    state.objects.slice().reverse().forEach((object) => {
      layers.push({ id: object.id, label: object.label || layerName(object), type: layerName(object), visible: object.visible !== false, locked: object.locked });
    });

    layers.forEach((layer) => {
      const row = document.createElement("div");
      row.className = `layer-item${layer.id === state.selected ? " active" : ""}${layer.visible ? "" : " hidden"}${layer.locked ? " locked" : ""}`;
      row.dataset.layerId = layer.id;
      row.innerHTML = `
        <div class="layer-title"><span>${escapeHtml(layer.label)}</span><small>${escapeHtml(layer.type)}</small></div>
        <div class="layer-actions">
          <button type="button" title="Mostrar/esconder" data-layer-action="visible">${layer.visible ? "👁" : "–"}</button>
          <button type="button" title="Bloquear" data-layer-action="lock">${layer.locked ? "🔒" : "🔓"}</button>
          <button type="button" title="Duplicar" data-layer-action="duplicate">⧉</button>
          <button type="button" title="Excluir" data-layer-action="delete">×</button>
        </div>
      `;
      els.tokenLayers.appendChild(row);
    });
  }

  function syncControls() {
    const target = selectedTransform();
    if (target) {
      els.tokenZoom.value = clamp(target.scale || 1, 0.08, 8);
      els.tokenRotation.value = Math.round(radiansToDegrees(target.rotation || 0));
    }
    const text = selectedObject();
    if (text && text.type === "text") {
      els.tokenTextValue.value = text.text;
      els.tokenTextFont.value = text.font;
      els.tokenTextSize.value = Math.round(text.size);
      els.tokenTextColor.value = text.color;
      els.tokenTextOutline.value = text.outline;
      els.tokenTextAlign.textContent = text.align === "left" ? "Esq." : text.align === "right" ? "Dir." : "Centro";
    }
    els.tokenBorderThickness.value = state.borderThickness;
    updateBorderThicknessLabel();
    els.tokenBorderIntensity.value = state.borderIntensity;
    els.tokenBorderColor.value = state.borderColor;
    els.tokenBrightness.value = state.filters.brightness;
    els.tokenContrast.value = state.filters.contrast;
    els.tokenSaturation.value = state.filters.saturation;
    els.tokenGrayscale.value = state.filters.grayscale;
    els.tokenSepia.value = state.filters.sepia;
    els.tokenBlur.value = state.filters.blur;
    els.tokenVignette.value = state.filters.vignette;
    els.tokenGlow.value = state.filters.glow;
    els.tokenShadow.value = state.filters.shadow;
    state.customBorderProps = normalizeCustomBorderProps(state.customBorderProps);
    state.customBorderProps.thickness = clamp(state.customBorderProps.thickness, 8, 240);
    els.tokenCustomBorderFit.value = state.customBorderProps.fit;
    els.tokenCustomBorderThickness.value = state.customBorderProps.thickness;
    els.tokenCustomBorderScale.value = state.customBorderProps.scale;
    els.tokenCustomBorderX.value = state.customBorderProps.x || 0;
    els.tokenCustomBorderY.value = state.customBorderProps.y || 0;
    els.tokenCustomBorderRotation.value = Math.round(radiansToDegrees(state.customBorderProps.rotation || 0));
    els.tokenCustomBorderOpacity.value = state.customBorderProps.opacity;
    els.tokenCustomBorderBrightness.value = state.customBorderProps.brightness;
    els.tokenCustomBorderContrast.value = state.customBorderProps.contrast;
    els.tokenCustomBorderSaturation.value = state.customBorderProps.saturation;
    els.tokenCustomBorderBlur.value = state.customBorderProps.blur;
    els.tokenCustomBorderOuterGlow.value = state.customBorderProps.outerGlow;
    els.tokenCustomBorderBevel.value = state.customBorderProps.bevel;
    els.tokenCustomBorderInnerShadow.value = state.customBorderProps.innerShadow;
    els.tokenCustomBorderInnerGlow.value = state.customBorderProps.innerGlow;
    els.tokenCustomBorderOuterLine.value = state.customBorderProps.outerLine;
    els.tokenCustomBorderInnerLine.value = state.customBorderProps.innerLine;
    els.tokenCustomBorderTint.value = state.customBorderProps.tint;
    els.tokenCustomBorderTintStrength.value = state.customBorderProps.tintStrength;
    els.tokenCustomBorderBaseStrength.value = state.customBorderProps.baseStrength;
    updateCustomBorderThicknessLabel();
  }

  function updateCustomBorderThicknessLabel() {
    if (!els.tokenCustomBorderThicknessValue) return;
    const thickness = Math.round(Number(els.tokenCustomBorderThickness.value || state.customBorderProps.thickness || 54));
    els.tokenCustomBorderThicknessValue.textContent = `${thickness} px`;
  }

  function updateBorderThicknessLabel() {
    if (!els.tokenBorderThicknessValue) return;
    const thickness = Math.round(Number(els.tokenBorderThickness.value || state.borderThickness || 0));
    els.tokenBorderThicknessValue.textContent = `${thickness} px`;
  }

  function normalizeCustomBorderProps(props = {}) {
    const value = props && typeof props === "object" ? props : {};
    return {
      x: clampNumber(value.x, 0, -TOKEN_SIZE, TOKEN_SIZE),
      y: clampNumber(value.y, 0, -TOKEN_SIZE, TOKEN_SIZE),
      scale: clampNumber(value.scale, 1, 0.05, 12),
      rotation: clampNumber(value.rotation, 0, -TAU * 4, TAU * 4),
      opacity: clampNumber(value.opacity, 1, 0, 1),
      visible: value.visible !== false,
      locked: value.locked === true,
      thickness: clampNumber(value.thickness, 54, 0, 180),
      fit: ["cover", "contain"].includes(value.fit) ? value.fit : "cover",
      brightness: clampNumber(value.brightness, 100, 0, 200),
      contrast: clampNumber(value.contrast, 108, 0, 200),
      saturation: clampNumber(value.saturation, 115, 0, 220),
      blur: clampNumber(value.blur, 0, 0, 12),
      outerGlow: clampNumber(value.outerGlow, 18, 0, 80),
      bevel: clampNumber(value.bevel, 0.55, 0, 1),
      innerShadow: clampNumber(value.innerShadow, 0.38, 0, 1),
      innerGlow: clampNumber(value.innerGlow, 0.22, 0, 1),
      outerLine: clampNumber(value.outerLine, 0.85, 0, 1),
      innerLine: clampNumber(value.innerLine, 0.9, 0, 1),
      tint: parseHexColor(value.tint) ? value.tint : "#f2c35b",
      tintStrength: clampNumber(value.tintStrength, 0, 0, 1),
      baseStrength: clampNumber(value.baseStrength, 0.16, 0, 1),
      flipX: value.flipX === true,
      flipY: value.flipY === true,
    };
  }

  function selectedTransform() {
    if (state.selected === "image") return state.imageProps;
    if (state.selected === "customBorder") return state.customBorderProps;
    return selectedObject();
  }

  function selectedObject() {
    return state.objects.find((object) => object.id === state.selected) || null;
  }

  function selectedBounds() {
    if (state.selected === "image" && state.image) {
      const draw = imageDrawMetrics();
      return { cx: draw.cx, cy: draw.cy, w: draw.w, h: draw.h, rotation: state.imageProps.rotation || 0 };
    }
    if (state.selected === "customBorder" && state.customBorder) {
      const { outerRadius } = customBorderRadii();
      return { cx: CENTER, cy: CENTER, w: outerRadius * 2, h: outerRadius * 2, rotation: state.customBorderProps.rotation || 0 };
    }
    const object = selectedObject();
    if (!object) return null;
    const box = objectBounds(object);
    return { cx: object.x, cy: object.y, w: box.w, h: box.h, rotation: object.rotation || 0 };
  }

  function objectBounds(object) {
    const scale = object.scale || 1;
    if (object.type === "text") {
      ctx.save();
      ctx.font = `800 ${object.size * scale}px ${object.font}`;
      const lines = String(object.text || "").split("\n");
      const width = Math.max(...lines.map((line) => ctx.measureText(line).width), 50);
      ctx.restore();
      return { w: width + 30, h: object.size * scale * lines.length * 1.15 + 24 };
    }
    if (object.type === "sticker") {
      const size = object.size * scale;
      return { w: size * 1.14, h: size * 1.14 };
    }
    return { w: object.width * scale, h: object.height * scale };
  }

  function imageDrawMetrics() {
    const { imageRadius } = getTokenGeometry();
    if (!state.image) return { cx: CENTER, cy: CENTER, w: imageRadius * 2, h: imageRadius * 2, scale: 1 };
    const baseScale = Math.max((imageRadius * 2.08) / state.image.width, (imageRadius * 2.08) / state.image.height);
    const scale = baseScale * (state.imageProps.scale || 1);
    return {
      cx: CENTER + (state.imageProps.x || 0),
      cy: CENTER + (state.imageProps.y || 0),
      w: state.image.width * scale,
      h: state.image.height * scale,
      scale,
    };
  }

  function hitTest(point) {
    for (let index = state.objects.length - 1; index >= 0; index -= 1) {
      const object = state.objects[index];
      if (object.visible === false || object.locked) continue;
      const local = rotatePoint(point.x - object.x, point.y - object.y, -(object.rotation || 0));
      const box = objectBounds(object);
      if (Math.abs(local.x) <= box.w / 2 && Math.abs(local.y) <= box.h / 2) return object.id;
    }
    if (state.customBorder && state.customBorderProps.visible !== false && !state.customBorderProps.locked) {
      if (customBorderHitTest(point)) return "customBorder";
    }
    const distance = Math.hypot(point.x - CENTER, point.y - CENTER);
    return distance <= getTokenGeometry().imageRadius ? "image" : null;
  }

  function customBorderHitTest(point) {
    const { outerRadius, innerRadius } = customBorderRadii();
    const distance = Math.hypot(point.x - CENTER, point.y - CENTER);
    return distance >= innerRadius - 12 && distance <= outerRadius + 12;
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

  function selectedBoundsFor(id) {
    const previous = state.selected;
    state.selected = id;
    const bounds = selectedBounds();
    state.selected = previous;
    return bounds;
  }

  function snapshotSelectedTransform() {
    const target = selectedTransform() || {};
    return { ...target };
  }

  function isSelectedLocked() {
    return getLayerLocked(state.selected);
  }

  function getLayerVisibility(id) {
    if (id === "image") return state.imageProps.visible !== false;
    if (id === "customBorder") return state.customBorderProps.visible !== false;
    const object = state.objects.find((layer) => layer.id === id);
    return object ? object.visible !== false : false;
  }

  function getLayerLocked(id) {
    if (id === "image") return !!state.imageProps.locked;
    if (id === "customBorder") return !!state.customBorderProps.locked;
    const object = state.objects.find((layer) => layer.id === id);
    return object ? !!object.locked : false;
  }

  function setLayerFlag(id, key, value) {
    if (id === "image") state.imageProps[key] = value;
    else if (id === "customBorder") state.customBorderProps[key] = value;
    else {
      const object = state.objects.find((layer) => layer.id === id);
      if (object) object[key] = value;
    }
  }

  function openTextEditor(object) {
    closeTextEditor(false);
    const bounds = selectedBounds();
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width / canvas.width;
    const scaleY = rect.height / canvas.height;
    textEditor = document.createElement("textarea");
    textEditor.className = "canvas-text-editor";
    textEditor.value = object.text;
    textEditor.style.left = `${rect.left + (bounds.cx - bounds.w / 2) * scaleX}px`;
    textEditor.style.top = `${rect.top + (bounds.cy - bounds.h / 2) * scaleY}px`;
    textEditor.style.width = `${Math.max(120, bounds.w * scaleX)}px`;
    textEditor.style.height = `${Math.max(42, bounds.h * scaleY)}px`;
    textEditor.style.font = `${Math.max(16, object.size * (object.scale || 1) * scaleY)}px ${object.font}`;
    textEditor.addEventListener("blur", () => closeTextEditor(true));
    textEditor.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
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
    const object = selectedObject();
    if (commit && object && object.type === "text") {
      pushHistory();
      object.text = textEditor.value || "Texto";
      object.label = object.text.split("\n")[0] || "Texto";
      els.tokenTextValue.value = object.text;
      renderLayers();
    }
    textEditor.remove();
    textEditor = null;
  }

  function pushHistory() {
    if (historyQueued) return;
    historyQueued = true;
    queueMicrotask(() => {
      historyQueued = false;
      const snapshot = serialize();
      if (state.history[state.history.length - 1] === snapshot) return;
      state.history.push(snapshot);
      if (state.history.length > 60) state.history.shift();
      state.redo = [];
    });
  }

  function undo() {
    if (state.history.length <= 1) return;
    const current = state.history.pop();
    state.redo.push(current);
    restore(state.history[state.history.length - 1]);
    setStatus("Desfeito");
  }

  function redo() {
    if (!state.redo.length) return;
    const snapshot = state.redo.pop();
    state.history.push(snapshot);
    restore(snapshot);
    setStatus("Refeito");
  }

  function serialize() {
    return JSON.stringify({
      imageSrc: state.imageSrc,
      imageProps: state.imageProps,
      customBorderSrc: state.customBorderSrc,
      customBorderProps: state.customBorderProps,
      border: state.border,
      lastBorder: state.lastBorder,
      borderEnabled: state.borderEnabled,
      borderThickness: state.borderThickness,
      borderIntensity: state.borderIntensity,
      borderColor: state.borderColor,
      filters: state.filters,
      objects: state.objects.map(cloneLayer),
      selected: state.selected,
    });
  }

  function exportProject() {
    return JSON.parse(serialize());
  }

  function importProject(data) {
    restore(JSON.stringify(data || {}));
    pushHistory();
    setStatus("Projeto de token importado");
  }

  function clearSession() {
    Object.assign(state, {
      image: null,
      imageSrc: "",
      imageProps: { x: 0, y: 0, scale: 1, rotation: 0, flipX: false, flipY: false, visible: true, locked: false },
      customBorder: null,
      customBorderSrc: "",
      customBorderProps: normalizeCustomBorderProps(),
      border: "gold",
      lastBorder: "gold",
      borderEnabled: true,
      borderThickness: 36,
      borderIntensity: 1,
      borderColor: "#f2c35b",
      filters: { brightness: 100, contrast: 100, saturation: 100, grayscale: 0, sepia: 0, blur: 0, vignette: 0.25, glow: 12, shadow: 18 },
      objects: [],
      selected: "image",
      dragging: null,
      isGif: false,
      frame: 0,
      history: [],
      redo: [],
    });
    syncControls();
    updateBorderPalette();
    renderLayers();
    pushHistory();
    setStatus("Sessao do token limpa");
  }

  function restore(snapshot) {
    const data = JSON.parse(snapshot);
    Object.assign(state, {
      imageSrc: safeDataUrl(data.imageSrc),
      imageProps: normalizeTransform(data.imageProps),
      customBorderSrc: safeDataUrl(data.customBorderSrc),
      customBorderProps: normalizeCustomBorderProps(data.customBorderProps),
      border: borderStyles.some((border) => border.id === data.border) ? data.border : "gold",
      lastBorder: data.lastBorder || (data.border && data.border !== "none" ? data.border : "gold"),
      borderEnabled: data.borderEnabled ?? data.border !== "none",
      borderThickness: clampNumber(data.borderThickness, 36, 0, 180),
      borderIntensity: clampNumber(data.borderIntensity, 1, 0, 2),
      borderColor: parseHexColor(data.borderColor) ? data.borderColor : "#f2c35b",
      filters: normalizeFilters(data.filters),
      objects: Array.isArray(data.objects) ? data.objects.slice(0, MAX_TOKEN_LAYERS).map(normalizeImportedTokenObject).filter(Boolean) : [],
      selected: textValue(data.selected, "image", 120),
    });
    state.image = null;
    state.customBorder = null;
    if (state.imageSrc) loadImage(state.imageSrc).then((image) => (state.image = image));
    if (state.customBorderSrc) loadImage(state.customBorderSrc).then((image) => (state.customBorder = image));
    state.objects.forEach(hydrateObject);
    syncControls();
    updateBorderPalette();
    renderLayers();
  }

  function normalizeImportedTokenObject(object) {
    if (!object || typeof object !== "object") return null;
    const base = {
      id: textValue(object.id || makeId(), makeId(), 120),
      type: ["text", "image", "sticker"].includes(object.type) ? object.type : "text",
      label: textValue(object.label, "Camada", 120),
      x: clampNumber(object.x, CENTER, -TOKEN_SIZE, TOKEN_SIZE * 2),
      y: clampNumber(object.y, CENTER, -TOKEN_SIZE, TOKEN_SIZE * 2),
      scale: clampNumber(object.scale, 1, 0.05, 12),
      rotation: clampNumber(object.rotation, 0, -TAU * 4, TAU * 4),
      visible: object.visible !== false,
      locked: object.locked === true,
      flipX: object.flipX === true,
      flipY: object.flipY === true,
    };
    if (base.type === "image") {
      return {
        ...base,
        src: safeDataUrl(object.src),
        width: clampNumber(object.width, 220, 16, 2048),
        height: clampNumber(object.height, 220, 16, 2048),
      };
    }
    if (base.type === "sticker") {
      return {
        ...base,
        sticker: STICKERS.includes(object.sticker) ? object.sticker : STICKERS[0],
        size: clampNumber(object.size, 96, 12, 420),
      };
    }
    return {
      ...base,
      text: textValue(object.text, "Texto", MAX_PROJECT_STRING_CHARS),
      size: clampNumber(object.size, 58, 8, 240),
      font: textValue(object.font, "serif", 80),
      color: parseHexColor(object.color) ? object.color : "#ffffff",
      outline: parseHexColor(object.outline) ? object.outline : "#000000",
      align: TEXT_ALIGNS.includes(object.align) ? object.align : "center",
      shadow: object.shadow !== false,
    };
  }

  function normalizeTransform(value) {
    return {
      x: clampNumber(value?.x, 0, -TOKEN_SIZE, TOKEN_SIZE),
      y: clampNumber(value?.y, 0, -TOKEN_SIZE, TOKEN_SIZE),
      scale: clampNumber(value?.scale, 1, 0.05, 12),
      rotation: clampNumber(value?.rotation, 0, -TAU * 4, TAU * 4),
      flipX: value?.flipX === true,
      flipY: value?.flipY === true,
      visible: value?.visible !== false,
      locked: value?.locked === true,
    };
  }

  function normalizeFilters(value = {}) {
    return {
      brightness: clampNumber(value.brightness, 100, 0, 200),
      contrast: clampNumber(value.contrast, 100, 0, 200),
      saturation: clampNumber(value.saturation, 100, 0, 220),
      grayscale: clampNumber(value.grayscale, 0, 0, 100),
      sepia: clampNumber(value.sepia, 0, 0, 100),
      blur: clampNumber(value.blur, 0, 0, 12),
      vignette: clampNumber(value.vignette, 0.25, 0, 1),
      glow: clampNumber(value.glow, 12, 0, 80),
      shadow: clampNumber(value.shadow, 18, 0, 80),
    };
  }

  function safeDataUrl(value) {
    if (typeof value !== "string" || !value) return "";
    if (value.length > MAX_PROJECT_DATA_URL_CHARS) return "";
    return /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(value) ? value : "";
  }

  function textValue(value, fallback = "", limit = MAX_PROJECT_STRING_CHARS) {
    if (value === undefined || value === null) return fallback;
    return String(value).slice(0, limit);
  }

  function clampNumber(value, fallback, min, max) {
    const number = Number(value);
    return Number.isFinite(number) ? clamp(number, min, max) : fallback;
  }

  function cloneLayer(layer) {
    const clone = JSON.parse(JSON.stringify(layer));
    delete clone.image;
    return clone;
  }

  function hydrateObject(object) {
    if (object.type === "image" && object.src && !object.image) {
      loadImage(object.src).then((image) => {
        object.image = image;
      });
    }
  }

  function filterString() {
    return [
      `brightness(${state.filters.brightness}%)`,
      `contrast(${state.filters.contrast}%)`,
      `saturate(${state.filters.saturation}%)`,
      `grayscale(${state.filters.grayscale}%)`,
      `sepia(${state.filters.sepia}%)`,
      `blur(${state.filters.blur}px)`,
    ].join(" ");
  }

  function makeGradient(colors, offset) {
    let gradient;
    if (ctx.createConicGradient) gradient = ctx.createConicGradient(offset, CENTER, CENTER);
    else gradient = ctx.createLinearGradient(120, 120, 900, 900);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / Math.max(1, colors.length - 1), color);
    });
    return gradient;
  }

  async function exportToken(route, filename) {
    setStatus("Gerando exportacao...");
    const exportScale = route === "/token/export" ? Number(els.tokenExportScale.value || 1) : 1;
    const dataUrl = renderTokenDataUrl(exportScale);
    if (route === "/token/export" && exportScale > 1) {
      downloadDataUrl(dataUrl, filename.replace(".png", `-${exportScale}x.png`));
      setStatus(`Export PNG ${exportScale}x pronto`);
      return;
    }
    try {
      const response = await fetch(route, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      if (!response.ok) throw new Error(await response.text());
      const blob = await response.blob();
      downloadBlob(blob, filename);
      setStatus("Exportacao pronta");
    } catch (error) {
      console.error(error);
      if (route === "/token/export") {
        downloadDataUrl(dataUrl, filename);
        setStatus("Export PNG local pronto");
      } else {
        setStatus("GIF precisa do Flask ativo");
      }
    }
  }

  function renderTokenDataUrl(scale = 1) {
    if (scale <= 1) {
      renderToken({ selection: false });
      return canvas.toDataURL("image/png");
    }
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = TOKEN_SIZE * scale;
    exportCanvas.height = TOKEN_SIZE * scale;
    const exportContext = exportCanvas.getContext("2d");
    exportContext.imageSmoothingEnabled = true;
    exportContext.imageSmoothingQuality = "high";

    const previewCanvas = canvas;
    const previewContext = ctx;
    canvas = exportCanvas;
    ctx = exportContext;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    renderToken({ selection: false });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dataUrl = exportCanvas.toDataURL("image/png");
    canvas = previewCanvas;
    ctx = previewContext;
    return dataUrl;
  }

  function readFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });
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

  function updateBorderPalette() {
    document.querySelectorAll(".border-swatch").forEach((button) => {
      const active = state.borderEnabled === false
        ? button.dataset.borderId === "none"
        : button.dataset.borderId === state.border;
      button.classList.toggle("active", active);
    });
    document.querySelectorAll("[data-token-preset]").forEach((button) => {
      const preset = TOKEN_PRESETS.find((item) => item.id === button.dataset.tokenPreset);
      const active = preset
        && state.borderEnabled !== false
        && preset.border === state.border
        && Math.abs(preset.thickness - state.borderThickness) < 1
        && Math.abs(preset.intensity - state.borderIntensity) < 0.01;
      button.classList.toggle("active", active);
    });
  }

  function setStatus(message) {
    els.tokenStatus.textContent = message;
  }

  function layerName(layer) {
    if (layer.type === "text") return "Texto";
    if (layer.type === "sticker") return "Sticker";
    if (layer.type === "image") return "Imagem";
    return "Camada";
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function isTypingTarget(target) {
    return target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
  }

  function dominantImageColor(image, fallback = "#f2c35b") {
    const sample = document.createElement("canvas");
    sample.width = 24;
    sample.height = 24;
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    sampleContext.drawImage(image, 0, 0, sample.width, sample.height);
    const data = sampleContext.getImageData(0, 0, sample.width, sample.height).data;
    let r = 0;
    let g = 0;
    let b = 0;
    let total = 0;
    for (let index = 0; index < data.length; index += 4) {
      const alpha = data[index + 3] / 255;
      if (alpha < 0.18) continue;
      r += data[index] * alpha;
      g += data[index + 1] * alpha;
      b += data[index + 2] * alpha;
      total += alpha;
    }
    if (!total) return fallback;
    return rgbToHex(Math.round(r / total), Math.round(g / total), Math.round(b / total));
  }

  function mixHexColor(source, target, weight) {
    const from = parseHexColor(source);
    const to = parseHexColor(target);
    if (!from || !to) return source || target;
    const mixed = from.map((channel, index) => Math.round(channel + (to[index] - channel) * weight));
    return rgbToHex(mixed[0], mixed[1], mixed[2]);
  }

  function parseHexColor(color) {
    if (!/^#[0-9a-f]{6}$/i.test(color || "")) return null;
    return [
      parseInt(color.slice(1, 3), 16),
      parseInt(color.slice(3, 5), 16),
      parseInt(color.slice(5, 7), 16),
    ];
  }

  function rgbToHex(r, g, b) {
    return `#${[r, g, b].map((channel) => clamp(channel, 0, 255).toString(16).padStart(2, "0")).join("")}`;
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

  window.RPGForgeToken = { init, exportProject, importProject, clearSession };
})();
