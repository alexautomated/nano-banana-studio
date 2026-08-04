/* Scene Studio prompt engine — canonical, deterministic prompt assembly.
   Single source of truth for every surface (local app, hosted app, artifact copy).
   Same inputs → byte-identical prompt, always. Bump ENGINE_VERSION whenever any
   fragment text changes, so recipes stay traceable to the wording that produced them.
   Mirrors PROMPT-BRIEF.md; keep the two in sync. */
(function (root) {
  "use strict";

  const ENGINE_VERSION = "1.0.0";

  const PRESERVE = "Use the product from the reference image exactly as shown — do not change its shape, proportions, colour, materials, buttons, stitching or the BOSE logo. Re-light it to match the scene and add accurate contact shadows and reflections, but the product itself stays identical.";

  const TWEAK_GUARD = "Change only what is asked — keep the composition, camera angle and everything else identical. The product must remain exactly as in the image: do not change its shape, proportions, colour, materials, buttons, stitching or the BOSE logo.";

  const GROUPS = [
    { id: "placement", title: "Placement", options: [
      { key: "float", label: "Floating", text: "The headphones float weightlessly at a slight dynamic tilt," },
      { key: "rest",  label: "Resting",  text: "The headphones rest upright on the surface, earcups just touching it," },
      { key: "lean",  label: "Leaning",  text: "The headphones lean casually against a low block," },
      { key: "hang",  label: "Hanging",  text: "The headphones hang from a slim matte rail at the top of frame," },
    ]},
    { id: "setting", title: "Setting", options: [
      { key: "gradient-studio", label: "Gradient studio", text: "in a minimal studio with a seamless colour-gradient backdrop and a smooth diagonal floor plane cutting across the lower frame" },
      { key: "gloss-table",     label: "Glossy table",    text: "on a highly reflective dark glossy tabletop in a moody studio, a soft mirror reflection of the product below it" },
      { key: "colour-block",    label: "Colour blocks",   text: "among 2–3 oversized matte geometric blocks in tonal colours, casting long clean shadows" },
      { key: "desk-dusk",       label: "Desk at dusk",    text: "on a designer's desk at dusk beside a warm lamp glow, background softly defocused" },
      { key: "concrete",        label: "Concrete",        text: "on raw polished concrete with soft daylight from a large unseen window" },
      { key: "silk",            label: "Silk",            text: "on gently rippling silk fabric that pools around the earcups" },
    ]},
    { id: "lighting", title: "Lighting", options: [
      { key: "soft-wrap", label: "Soft wrap", text: "Lit by a large soft overhead studio source that wraps the product in gentle gradients with one crisp specular highlight along the headband" },
      { key: "rim-glow",  label: "Rim glow",  text: "Backlit with a strong coloured glow behind the product, thin rim light tracing its silhouette, front falling into elegant shadow" },
      { key: "hard-sun",  label: "Hard sun",  text: "Hard directional light like low afternoon sun, sharp-edged shadows and high contrast" },
      { key: "gel-duo",   label: "Gel duo",   text: "Two-tone colour-gel lighting, one cool side and one warm side meeting across the earcup" },
      { key: "spotlight", label: "Spotlight", text: "A single tight spotlight pool on the product, edges of frame falling to near-black" },
    ]},
    { id: "background", title: "Background", hint: "tags = colourway pairing", options: [
      { key: "sage-lime",  label: "Sage → lime",  pair: "white ★ · green", text: "Backdrop graded from deep forest green at the edges to luminous lime behind the product" },
      { key: "steel-blue", label: "Navy → steel", pair: "black ★",         text: "Backdrop graded from midnight navy up to cool steel blue, slight haze" },
      { key: "powder-sky", label: "Powder sky",   pair: "black ★ · white", text: "Pale powder-blue to warm off-white gradient, airy and bright" },
      { key: "mauve-rose", label: "Mauve → rose", pair: "white · green",   text: "Dusty mauve to soft rosewood pink gradient" },
      { key: "charcoal",   label: "Charcoal",     pair: "green · black",   text: "Near-black charcoal with a faint vignette of warm grey light" },
      { key: "ivory",      label: "Ivory",        pair: "black · green",   text: "Clean warm ivory seamless, barely-there shadow gradient" },
    ]},
    { id: "camera", title: "Camera / crop", options: [
      { key: "hero-full",     label: "Full hero",       text: "Full product in frame with generous negative space above" },
      { key: "hero-34",       label: "3/4 hero",        text: "Three-quarter view filling most of the frame, slight top-down angle" },
      { key: "macro-logo",    label: "Macro · logo",    text: "Extreme macro crop on the outer earcup and logo, shallow depth of field, edges of product breaking the frame" },
      { key: "macro-cushion", label: "Macro · cushion", text: "Extreme macro on the ear cushion interior showing the mesh and padding texture, rest of product soft" },
    ]},
  ];

  const PRESETS = [
    { name: "white-on-green", placement: "float", setting: "gradient-studio", lighting: "soft-wrap", background: "sage-lime",  camera: "hero-full" },
    { name: "black-on-blue",  placement: "rest",  setting: "gloss-table",     lighting: "rim-glow",  background: "steel-blue", camera: "hero-34" },
    { name: "black-macro",    placement: "rest",  setting: "gradient-studio", lighting: "soft-wrap", background: "powder-sky", camera: "macro-logo" },
    { name: "cushion-macro",  placement: "rest",  setting: "gradient-studio", lighting: "soft-wrap", background: "sage-lime",  camera: "macro-cushion" },
  ];

  const RATIO_PHRASE = {
    "1:1":  "Square 1:1 composition.",
    "4:5":  "Vertical 4:5 composition.",
    "9:16": "Tall vertical 9:16 composition.",
    "16:9": "Wide 16:9 composition.",
    "21:9": "Ultra-wide 21:9 banner composition with the product off-centre and clear negative space for copy.",
  };

  function opt(groupId, key) {
    const group = GROUPS.find(g => g.id === groupId);
    if (!group) throw new Error(`Unknown group: ${groupId}`);
    const option = group.options.find(o => o.key === key);
    if (!option) throw new Error(`Unknown ${groupId} option: ${key}`);
    return option;
  }

  /* params: {placement, setting, lighting, background, camera} (option keys)
     ratio: one of the RATIO_PHRASE keys. Pure — same inputs, same string. */
  function assemblePrompt(params, ratio) {
    const phrase = RATIO_PHRASE[ratio];
    if (!phrase) throw new Error(`Unknown ratio: ${ratio}`);
    return `Professional product photograph for a premium audio campaign. ${opt("placement", params.placement).text} ${opt("setting", params.setting).text}. ${opt("lighting", params.lighting).text}. ${opt("background", params.background).text}. ${opt("camera", params.camera).text}. ${phrase} Hyper-real commercial render quality, subtle photographic grain, rich contrast, no text or props unless specified. ${PRESERVE}`;
  }

  function assembleTweakPrompt(instruction) {
    return `Edit this image: ${instruction.trim()}. ${TWEAK_GUARD}`;
  }

  /* The reproducibility record stamped on each result. Re-running the same
     recipe through the same engine version rebuilds the identical prompt. */
  function makeRecipe(params, ratio, model) {
    return { engine: ENGINE_VERSION, params: { ...params }, ratio, model };
  }
  function makeTweakRecipe(ofNumber, instruction, ratio, model) {
    return { engine: ENGINE_VERSION, tweakOf: ofNumber, instruction, ratio, model };
  }

  const api = {
    ENGINE_VERSION, PRESERVE, TWEAK_GUARD, GROUPS, PRESETS, RATIO_PHRASE,
    assemblePrompt, assembleTweakPrompt, makeRecipe, makeTweakRecipe,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PromptEngine = api;
})(typeof self !== "undefined" ? self : this);
