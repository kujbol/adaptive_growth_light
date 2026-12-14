/**
 * Entry point for Adaptive Growth Light Card.
 */

import { CARD_VERSION } from "./constants.js";
import { AdaptiveGrowthLightCard } from "./card.js";
import { AdaptiveGrowthLightCardEditor } from "./editor.js";

export {
  CARD_VERSION,
  AdaptiveGrowthLightCard,
  AdaptiveGrowthLightCardEditor,
};

// Register custom web components
if (!customElements.get("adaptive-growth-light-card")) {
  customElements.define("adaptive-growth-light-card", AdaptiveGrowthLightCard);
}

if (!customElements.get("adaptive-growth-light-card-editor")) {
  customElements.define("adaptive-growth-light-card-editor", AdaptiveGrowthLightCardEditor);
}

// Register with Home Assistant Lovelace card picker
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "adaptive-growth-light-card")) {
  window.customCards.push({
    type: "adaptive-growth-light-card",
    name: "Adaptive Growth Light Card",
    description: "Intelligent supplementary plant lighting controller with seasonal daylight visualization.",
    preview: true,
    documentationURL: "https://github.com/kujbol/adaptive_growth_light",
  });
}

console.info(
  `%c ADAPTIVE-GROWTH-LIGHT-CARD %c v${CARD_VERSION} `,
  "color: #16181c; background: #c98f75; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #e4bfb0; background: #1f2228; font-weight: 700; border-radius: 0 3px 3px 0;"
);
