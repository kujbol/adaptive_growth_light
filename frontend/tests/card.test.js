import { describe, it } from "node:test";
import assert from "node:assert";

// Minimal DOM stub for Node test environment
if (typeof globalThis.HTMLElement === "undefined") {
  globalThis.HTMLElement = class {
    attachShadow() {
      this.shadowRoot = {
        innerHTML: "",
        getElementById: () => null,
        querySelectorAll: () => [],
      };
      return this.shadowRoot;
    }
  };
}

const { AdaptiveGrowthLightCard } = await import("../src/card.js");

describe("Frontend Card - AdaptiveGrowthLightCard", () => {
  it("should return default card size safely before setConfig is called", () => {
    const card = new AdaptiveGrowthLightCard();
    assert.strictEqual(card.getCardSize(), 1);
  });

  it("should resolve entity and layout properly in setConfig without spread clobbering", () => {
    const card = new AdaptiveGrowthLightCard();
    card.setConfig({
      entity: "",
      automation_switch: "switch.bathroom_light_automation",
      layout: undefined,
    });
    assert.strictEqual(card._config.entity, "switch.bathroom_light_automation");
    assert.strictEqual(card._config.layout, "compact");
    assert.strictEqual(card.getCardSize(), 1);

    card.setConfig({
      entity: "switch.bathroom_light_automation",
      layout: "expanded",
    });
    assert.strictEqual(card.getCardSize(), 6);
  });

  it("should throw clear error when config is missing entity", () => {
    const card = new AdaptiveGrowthLightCard();
    assert.throws(() => card.setConfig({}), /Please define an 'entity'/);
    assert.throws(() => card.setConfig(null), /Please define an 'entity'/);
  });

  it("should resolve companion entities by stripping _automation suffix", () => {
    const card = new AdaptiveGrowthLightCard();
    card.setConfig({ entity: "switch.bathroom_grow_light_automation" });
    card._hass = {
      states: {
        "switch.bathroom_grow_light_automation": {
          entity_id: "switch.bathroom_grow_light_automation",
          state: "on",
          attributes: { friendly_name: "Bathroom Grow Light Automation" },
        },
        "number.bathroom_grow_light_target_photoperiod": {
          entity_id: "number.bathroom_grow_light_target_photoperiod",
          state: "14.0",
          attributes: {},
        },
        "select.bathroom_grow_light_lighting_mode": {
          entity_id: "select.bathroom_grow_light_lighting_mode",
          state: "both",
          attributes: {},
        },
        "time.bathroom_grow_light_earliest_morning_start": {
          entity_id: "time.bathroom_grow_light_earliest_morning_start",
          state: "06:30:00",
          attributes: {},
        },
      },
    };

    const comps = card._findCompanionEntities();
    assert.strictEqual(
      comps.automationSwitch?.entity_id,
      "switch.bathroom_grow_light_automation"
    );
    assert.strictEqual(
      comps.targetPhotoperiodNumber?.entity_id,
      "number.bathroom_grow_light_target_photoperiod"
    );
    assert.strictEqual(
      comps.lightingModeSelect?.entity_id,
      "select.bathroom_grow_light_lighting_mode"
    );
    assert.strictEqual(
      comps.earliestStartEntity?.entity_id,
      "time.bathroom_grow_light_earliest_morning_start"
    );
  });

  it("should handle missing hass.states without throwing during render", () => {
    const card = new AdaptiveGrowthLightCard();
    card.setConfig({ entity: "switch.bathroom_grow_light_automation" });
    assert.doesNotThrow(() => {
      card.hass = {};
    });
  });

  it("should use monochrome Brushed Copper palette with zero colored glow shadows", async () => {
    const { CARD_STYLES } = await import("../src/styles.js");
    assert(CARD_STYLES.includes("--agl-accent: #c98f75;"));
    assert(!CARD_STYLES.includes("0 0 14px"));
    assert(!CARD_STYLES.includes("0 0 16px"));
    assert(!CARD_STYLES.includes("0 0 10px"));
    assert(!CARD_STYLES.includes("0 0 30px"));
    assert(!CARD_STYLES.includes("0 0 8px"));
  });
});
