/**
 * Main Adaptive Growth Light Lovelace Card Component.
 */

import { CARD_STYLES } from "./styles.js";
import { SPROUT_ICON } from "./constants.js";
import { getStatusBadge } from "./utils.js";
import { renderDetailsPanel } from "./details-panel.js";

export class AdaptiveGrowthLightCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._modalOpen = false;
    this._optimisticMode = null;
    this._optimisticModeTimer = null;
  }

  connectedCallback() {
    this._onKeyDown = (e) => {
      if (e.key === "Escape" && this._modalOpen) {
        this._closeModal();
      }
    };
    window.addEventListener("keydown", this._onKeyDown);
  }

  disconnectedCallback() {
    if (this._onKeyDown) {
      window.removeEventListener("keydown", this._onKeyDown);
    }
    if (this._optimisticModeTimer) {
      clearTimeout(this._optimisticModeTimer);
      this._optimisticModeTimer = null;
    }
  }

  setConfig(config) {
    if (!config || (!config.entity && !config.automation_switch)) {
      throw new Error("Please define an 'entity' (automation switch) in card configuration.");
    }
    this._config = {
      ...config,
      entity: config.entity || config.automation_switch,
      layout: config.layout || "compact",
    };
    if (this._hass) {
      this.render();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (this._optimisticMode && this._hass?.states && this._config?.entity) {
      const { lightingModeSelect } = this._findCompanionEntities();
      if (lightingModeSelect?.state === this._optimisticMode) {
        this._optimisticMode = null;
        if (this._optimisticModeTimer) {
          clearTimeout(this._optimisticModeTimer);
          this._optimisticModeTimer = null;
        }
      }
    }
    this.render();
  }

  _openModal() {
    this._modalOpen = true;
    this.render();
  }

  _closeModal() {
    this._modalOpen = false;
    this.render();
  }

  _findCompanionEntities() {
    if (!this._hass || !this._hass.states || !this._config?.entity) return {};
    const baseEntityId = this._config.entity;
    const rawName = baseEntityId.includes(".") ? baseEntityId.split(".")[1] : baseEntityId;
    const baseName = rawName.replace(/_(automation_switch|automation)$/, "");

    const resolveEntity = (domain, patterns) => {
      if (!baseName) return null;
      const patternList = Array.isArray(patterns) ? patterns : [patterns];
      for (const p of patternList) {
        const direct = `${domain}.${baseName}_${p}`;
        if (this._hass.states[direct]) return this._hass.states[direct];
      }
      for (const eid in this._hass.states) {
        if (!eid.startsWith(`${domain}.`)) continue;
        if (!eid.includes(baseName)) continue;
        for (const p of patternList) {
          if (eid.includes(p)) return this._hass.states[eid];
        }
      }
      return null;
    };

    const automationSwitch =
      baseEntityId && baseEntityId.startsWith("switch.")
        ? this._hass.states[baseEntityId]
        : resolveEntity("switch", ["automation", "automation_switch"]) || this._hass.states[baseEntityId];

    return {
      automationSwitch,
      statusSensor: resolveEntity("sensor", ["status"]),
      nextSessionSensor: resolveEntity("sensor", ["next_session"]),
      suppHoursSensor: resolveEntity("sensor", ["supplementary_hours_today", "supplementary_hours"]),
      naturalDaylightSensor: resolveEntity("sensor", ["natural_daylight_today", "natural_daylight"]),
      seasonalProfileSensor: resolveEntity("sensor", ["seasonal_profile"]),
      earliestTurnOnSensor: resolveEntity("sensor", ["earliest_turn_on_of_year", "earliest_turn_on"]),
      targetPhotoperiodNumber: resolveEntity("number", ["target_photoperiod"]),
      morningSplitNumber: resolveEntity("number", ["morning_split"]),
      daylightOverlapNumber: resolveEntity("number", ["daylight_overlap"]),
      earliestStartEntity: resolveEntity("time", ["earliest_morning_start", "earliest_start"]),
      latestEndEntity: resolveEntity("time", ["latest_evening_end", "latest_end"]),
      lightingModeSelect: resolveEntity("select", ["lighting_mode"]),
    };
  }

  _toggleAutomation(e) {
    if (e) e.stopPropagation();
    const { automationSwitch } = this._findCompanionEntities();
    if (!automationSwitch) return;
    this._hass.callService("switch", "toggle", {
      entity_id: automationSwitch.entity_id,
    });
  }

  _toggleTargetLight(e) {
    if (e) e.stopPropagation();
    const { automationSwitch } = this._findCompanionEntities();
    const targetEntityId = automationSwitch?.attributes?.target_entity;
    if (!targetEntityId || !this._hass.states[targetEntityId]) return;
    this._hass.callService("homeassistant", "toggle", {
      entity_id: targetEntityId,
    });
  }

  _setPhotoperiod(e) {
    const val = parseFloat(e.target.value);
    const { targetPhotoperiodNumber } = this._findCompanionEntities();
    if (targetPhotoperiodNumber) {
      this._hass.callService("number", "set_value", {
        entity_id: targetPhotoperiodNumber.entity_id,
        value: val,
      });
    }
  }

  _setMorningSplit(e) {
    const val = parseFloat(e.target.value);
    const { morningSplitNumber } = this._findCompanionEntities();
    if (morningSplitNumber) {
      this._hass.callService("number", "set_value", {
        entity_id: morningSplitNumber.entity_id,
        value: val,
      });
    }
  }

  _setOverlap(e) {
    const val = parseFloat(e.target.value);
    const { daylightOverlapNumber } = this._findCompanionEntities();
    if (daylightOverlapNumber) {
      this._hass.callService("number", "set_value", {
        entity_id: daylightOverlapNumber.entity_id,
        value: val,
      });
    }
  }

  _setEarliestStart(e) {
    const val = e.target.value;
    if (!val) return;
    const { earliestStartEntity } = this._findCompanionEntities();
    if (earliestStartEntity) {
      const timeStr = val.length === 5 ? `${val}:00` : val;
      this._hass.callService("time", "set_value", {
        entity_id: earliestStartEntity.entity_id,
        time: timeStr,
      });
    }
  }

  _setLatestEnd(e) {
    const val = e.target.value;
    if (!val) return;
    const { latestEndEntity } = this._findCompanionEntities();
    if (latestEndEntity) {
      const timeStr = val.length === 5 ? `${val}:00` : val;
      this._hass.callService("time", "set_value", {
        entity_id: latestEndEntity.entity_id,
        time: timeStr,
      });
    }
  }

  _setMode(mode) {
    const { lightingModeSelect } = this._findCompanionEntities();
    if (lightingModeSelect) {
      this._optimisticMode = mode;
      if (this._optimisticModeTimer) clearTimeout(this._optimisticModeTimer);
      this._optimisticModeTimer = setTimeout(() => {
        this._optimisticMode = null;
        this._optimisticModeTimer = null;
        this.render();
      }, 5000);
      this.render();
      this._hass.callService("select", "select_option", {
        entity_id: lightingModeSelect.entity_id,
        option: mode,
      });
    }
  }

  render() {
    if (!this._hass || !this._hass.states || !this._config) return;

    try {
      this._renderContent();
    } catch (err) {
      console.error("[adaptive-growth-light-card] Render error:", err);
      this.shadowRoot.innerHTML = `
        <ha-card style="padding: 16px;">
          <div style="font-weight: 600; margin-bottom: 4px;">Adaptive Growth Light</div>
          <div style="font-size: 12px; opacity: 0.75;">Waiting for entity state (${this._config?.entity || "unknown"})…</div>
        </ha-card>
      `;
    }
  }

  _renderContent() {

    const comps = this._findCompanionEntities();
    const {
      automationSwitch,
      statusSensor,
      nextSessionSensor,
      suppHoursSensor,
      naturalDaylightSensor,
      seasonalProfileSensor,
      earliestTurnOnSensor,
      targetPhotoperiodNumber,
      morningSplitNumber,
      daylightOverlapNumber,
      earliestStartEntity,
      latestEndEntity,
      lightingModeSelect,
    } = comps;

    const isEnabled = automationSwitch ? automationSwitch.state === "on" : true;
    const currentStatus = automationSwitch?.attributes?.status || (statusSensor ? statusSensor.state : "idle");
    const nextSessionText = automationSwitch?.attributes?.next_session_str || (nextSessionSensor ? nextSessionSensor.state : "Scheduled dynamically");

    const suppHours =
      automationSwitch?.attributes?.supplementary_hours !== undefined
        ? automationSwitch.attributes.supplementary_hours
        : suppHoursSensor ? parseFloat(suppHoursSensor.state) || 0 : 0;

    const daylightHours =
      automationSwitch?.attributes?.natural_daylight_hours !== undefined
        ? automationSwitch.attributes.natural_daylight_hours
        : naturalDaylightSensor ? parseFloat(naturalDaylightSensor.state) || 0 : 0;

    const targetHours = targetPhotoperiodNumber
      ? parseFloat(targetPhotoperiodNumber.state) || 14.0
      : automationSwitch?.attributes?.target_photoperiod || 14.0;

    const morningSplit = morningSplitNumber
      ? parseFloat(morningSplitNumber.state) || 50.0
      : automationSwitch?.attributes?.morning_split || 50.0;

    const daylightOverlap = daylightOverlapNumber
      ? parseFloat(daylightOverlapNumber.state) || 1.0
      : automationSwitch?.attributes?.daylight_overlap || 1.0;

    const selectMode =
      lightingModeSelect &&
      lightingModeSelect.state &&
      lightingModeSelect.state !== "unknown" &&
      lightingModeSelect.state !== "unavailable"
        ? lightingModeSelect.state
        : null;
    const lightingMode = String(
      this._optimisticMode ||
        selectMode ||
        automationSwitch?.attributes?.lighting_mode ||
        "both"
    );

    const hasEarliestStart = earliestStartEntity && earliestStartEntity.state && earliestStartEntity.state !== "unknown" && earliestStartEntity.state !== "unavailable";
    const earliestStartVal = hasEarliestStart ? earliestStartEntity.state.substring(0, 5) : "";

    const hasLatestEnd = latestEndEntity && latestEndEntity.state && latestEndEntity.state !== "unknown" && latestEndEntity.state !== "unavailable";
    const latestEndVal = hasLatestEnd ? latestEndEntity.state.substring(0, 5) : "";

    const earliestEff = automationSwitch?.attributes?.earliest_turn_on || earliestTurnOnSensor?.state || "--:--";
    const rawSeasonal = automationSwitch?.attributes?.seasonal_months || seasonalProfileSensor?.attributes?.months;
    const seasonalMonths = Array.isArray(rawSeasonal) ? rawSeasonal : [];
    const targetEntityId = automationSwitch?.attributes?.target_entity || "";
    const targetState = targetEntityId && this._hass.states[targetEntityId] ? this._hass.states[targetEntityId].state : null;

    const friendlyName = this._config.name || automationSwitch?.attributes?.friendly_name?.replace(/ Automation$/, "") || "Adaptive Plant Light";
    const badge = getStatusBadge(currentStatus, isEnabled);

    const isExpandedLayout = this._config.layout === "expanded";

    // Assemble unified data package for details panel
    const detailsData = {
      isModal: !isExpandedLayout,
      friendlyName,
      lightingMode,
      isEnabled,
      badge,
      nextSessionText,
      suppHours,
      daylightHours,
      targetHours,
      morningSplit,
      daylightOverlap,
      earliestStartVal,
      latestEndVal,
      earliestEff,
      sunriseStr: automationSwitch?.attributes?.sunrise || statusSensor?.attributes?.sunrise,
      sunsetStr: automationSwitch?.attributes?.sunset || statusSensor?.attributes?.sunset,
      mornStartStr: automationSwitch?.attributes?.today_morning_start || earliestTurnOnSensor?.attributes?.today_morning_start,
      mornEndStr: automationSwitch?.attributes?.today_morning_end || earliestTurnOnSensor?.attributes?.today_morning_end,
      eveStartStr: automationSwitch?.attributes?.today_evening_start || earliestTurnOnSensor?.attributes?.today_evening_start,
      eveEndStr: automationSwitch?.attributes?.today_evening_end || earliestTurnOnSensor?.attributes?.today_evening_end,
      seasonalMonths,
      targetEntityId,
      targetState,
    };

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>

      ${isExpandedLayout ? `
        <!-- Permanently Expanded Layout -->
        <ha-card class="expanded-card">
          ${renderDetailsPanel(detailsData)}
        </ha-card>
      ` : `
        <!-- Compact Tile Mode (Default) -->
        <ha-card class="compact-tile" id="card-tile">
          <div class="tile-left">
            <div class="tile-icon-wrap ${isEnabled ? "active" : ""}">
              <svg viewBox="0 0 24 24"><path d="${SPROUT_ICON}"/></svg>
            </div>
            <div class="tile-info">
              <div class="tile-title">${friendlyName}</div>
              <div class="tile-status-row">
                <span class="tile-badge ${badge.class}">${badge.label}</span>
                <span class="tile-next">${nextSessionText}</span>
              </div>
              <div class="tile-stats-row">
                <span class="stat-sun">☀️ ${daylightHours}h</span>
                <span>•</span>
                <span class="stat-supp">🌱 ${suppHours}h</span>
                <span>/</span>
                <span class="stat-target">🎯 ${targetHours}h</span>
              </div>
            </div>
          </div>
          <div class="tile-right">
            <label class="toggle-switch" id="master-toggle-wrap">
              <input type="checkbox" id="master-toggle" ${isEnabled ? "checked" : ""}>
              <span class="slider"></span>
            </label>
            <div class="tile-chevron">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </div>
          </div>
        </ha-card>

        <!-- Interactive Modal Dialog -->
        ${this._modalOpen ? `
          <div class="modal-backdrop" id="modal-backdrop">
            <div class="modal-dialog" id="modal-dialog">
              <button class="modal-close-btn" id="modal-close-btn" title="Close">✕</button>
              ${renderDetailsPanel(detailsData)}
            </div>
          </div>
        ` : ""}
      `}
    `;

    this._bindEvents();
  }

  _bindEvents() {
    const root = this.shadowRoot;

    const tile = root.getElementById("card-tile");
    if (tile) {
      tile.addEventListener("click", () => this._openModal());
    }

    const closeBtn = root.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this._closeModal());
    }

    const backdrop = root.getElementById("modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target.id === "modal-backdrop") {
          this._closeModal();
        }
      });
    }

    const toggleWrap = root.getElementById("master-toggle-wrap");
    if (toggleWrap) {
      toggleWrap.addEventListener("click", (e) => e.stopPropagation());
    }

    const toggle = root.getElementById("master-toggle");
    if (toggle) {
      toggle.addEventListener("change", (e) => this._toggleAutomation(e));
    }

    const targetSlider = root.getElementById("target-slider");
    if (targetSlider) {
      targetSlider.addEventListener("change", (e) => this._setPhotoperiod(e));
    }

    const splitSlider = root.getElementById("split-slider");
    if (splitSlider) {
      splitSlider.addEventListener("change", (e) => this._setMorningSplit(e));
    }

    const overlapSlider = root.getElementById("overlap-slider");
    if (overlapSlider) {
      overlapSlider.addEventListener("change", (e) => this._setOverlap(e));
    }

    const earliestInput = root.getElementById("earliest-start-input");
    if (earliestInput) {
      earliestInput.addEventListener("change", (e) => this._setEarliestStart(e));
    }

    const latestInput = root.getElementById("latest-end-input");
    if (latestInput) {
      latestInput.addEventListener("change", (e) => this._setLatestEnd(e));
    }

    const modeBtns = root.querySelectorAll(".mode-btn");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const mode = e.target.getAttribute("data-mode");
        if (mode) this._setMode(mode);
      });
    });

    const manualBtn = root.getElementById("manual-light-btn");
    if (manualBtn) {
      manualBtn.addEventListener("click", (e) => this._toggleTargetLight(e));
    }
  }

  getCardSize() {
    return this._config?.layout === "expanded" ? 6 : 1;
  }

  static getConfigElement() {
    return document.createElement("adaptive-growth-light-card-editor");
  }

  static getStubConfig(hass) {
    if (!hass || !hass.states) return { entity: "", layout: "compact" };
    const candidates = Object.keys(hass.states).filter((eid) => {
      if (!eid.startsWith("switch.")) return false;
      const s = hass.states[eid];
      return (
        eid.endsWith("_automation") ||
        s?.attributes?.target_entity !== undefined ||
        eid.includes("adaptive_light") ||
        eid.includes("adaptive_growth_light")
      );
    });
    return {
      entity: candidates.length > 0 ? candidates[0] : "",
      layout: "compact",
    };
  }
}
