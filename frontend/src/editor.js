/**
 * Adaptive Growth Light Visual Card Editor Component.
 */

export class AdaptiveGrowthLightCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._initialized = false;
  }

  setConfig(config) {
    this._config = { layout: "compact", ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _getDiscoveredEntities() {
    if (!this._hass || !this._hass.states) return [];
    return Object.keys(this._hass.states)
      .filter((eid) => {
        if (!eid.startsWith("switch.")) return false;
        const s = this._hass.states[eid];
        return (
          eid.endsWith("_automation") ||
          s?.attributes?.target_entity !== undefined ||
          eid.includes("adaptive_light") ||
          eid.includes("adaptive_growth_light")
        );
      })
      .map((eid) => ({
        entity_id: eid,
        name:
          this._hass.states[eid].attributes.friendly_name?.replace(/ Automation$/, "") ||
          eid.split(".")[1],
      }));
  }

  _render() {
    if (!this._hass || !this._config) return;

    if (!this._initialized) {
      this._initialized = true;
      const style = document.createElement("style");
      style.textContent = `
        :host {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 8px 0;
          box-sizing: border-box;
        }
        .chips-container {
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.04));
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 4px;
        }
        .chips-title {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--secondary-text-color, #94a3b8);
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .chips-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .chip {
          background: var(--card-background-color, rgba(255, 255, 255, 0.06));
          border: 1px solid rgba(201, 143, 117, 0.35);
          color: var(--primary-text-color, #f3f4f6);
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .chip:hover {
          background: rgba(201, 143, 117, 0.2);
          border-color: #c98f75;
          color: #e4bfb0;
        }
        .chip.active {
          background: #c98f75;
          border-color: #c98f75;
          color: #16181c;
          box-shadow: none;
        }
      `;
      this.shadowRoot.appendChild(style);

      this._chipsRoot = document.createElement("div");
      this.shadowRoot.appendChild(this._chipsRoot);

      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._valueChanged(ev));
      this._form.computeLabel = (schema) => {
        if (schema.name === "entity") return "Adaptive Light Entity (Automation Switch)";
        if (schema.name === "name") return "Card Title (Optional)";
        if (schema.name === "layout") return "Display Mode";
        return schema.name;
      };
      this._form.computeHelper = (schema) => {
        if (schema.name === "entity") return "Select the Adaptive Growth Light entity to monitor and control.";
        if (schema.name === "layout") return "Compact tile fits in 1-row dashboard grids and opens detailed modal on tap.";
        return "";
      };
      this.shadowRoot.appendChild(this._form);
    }

    const discovered = this._getDiscoveredEntities();
    if (discovered.length > 0) {
      this._chipsRoot.innerHTML = `
        <div class="chips-container">
          <div class="chips-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93V18c0-.55-.45-1-1-1s-1 .45-1 1v1.93A8.001 8.001 0 014.07 13H6c.55 0 1-.45 1-1s-.45-1-1-1H4.07A8.001 8.001 0 0111 4.07V6c0 .55.45 1 1 1s1-.45 1-1V4.07A8.001 8.001 0 0119.93 11H18c-.55 0-1 .45-1 1s.45 1 1 1h1.93A8.001 8.001 0 0113 19.93z"/>
            </svg>
            Discovered Adaptive Lights
          </div>
          <div class="chips-list">
            ${discovered
              .map(
                (d) => `
              <button type="button" class="chip ${this._config.entity === d.entity_id ? "active" : ""}" data-entity="${d.entity_id}">
                ${d.name}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      this._chipsRoot.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const eid = btn.getAttribute("data-entity");
          if (eid) {
            this._valueChanged({ detail: { value: { ...this._config, entity: eid } } });
          }
        });
      });
    } else {
      this._chipsRoot.innerHTML = "";
    }

    const schema = [
      {
        name: "entity",
        required: true,
        selector: {
          entity: {
            filter: [
              { integration: "adaptive_growth_light", domain: "switch" },
              { integration: "adaptive_growth_light" },
            ],
          },
        },
      },
      {
        name: "name",
        selector: { text: {} },
      },
      {
        name: "layout",
        selector: {
          select: {
            options: [
              { value: "compact", label: "Compact Tile (Opens Modal on Tap)" },
              { value: "expanded", label: "Permanently Expanded (Full Details)" },
            ],
          },
        },
      },
    ];

    this._form.hass = this._hass;
    this._form.data = this._config;
    this._form.schema = schema;
  }

  _valueChanged(ev) {
    if (!this._config || !this._hass) return;
    const newConfig = { ...this._config, ...ev.detail.value };
    this._config = newConfig;
    this._render();
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: newConfig },
        bubbles: true,
        composed: true,
      })
    );
  }
}
