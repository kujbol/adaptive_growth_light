/**
 * Central stylesheet for Adaptive Growth Light Card.
 * Palette: Brushed Copper / Rose Bronze (flat monochrome, zero glow).
 */

export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #f3f4f6;
    --agl-bg: #16181c;
    --agl-surface: #1f2228;
    --agl-border: rgba(255, 255, 255, 0.08);
    --agl-border-hover: rgba(201, 143, 117, 0.40);
    --agl-text: #f3f4f6;
    --agl-text-muted: #9ca3af;
    --agl-accent: #c98f75;
    --agl-accent-light: #e4bfb0;
    --agl-accent-mid: #b3765c;
    --agl-accent-pale: #e8cec3;
    --agl-accent-soft: rgba(201, 143, 117, 0.14);
    --agl-accent-border: rgba(201, 143, 117, 0.28);
    --agl-on-accent: #16181c;
    --agl-track: rgba(255, 255, 255, 0.10);
  }

  /* Compact Tile View */
  .compact-tile {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    min-height: 74px;
    box-sizing: border-box;
    border-radius: 14px;
    background: var(--agl-bg);
    border: 1px solid var(--agl-border);
    box-shadow: none;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
    user-select: none;
    gap: 14px;
  }
  .compact-tile:hover {
    border-color: var(--agl-border-hover);
    box-shadow: none;
  }

  .tile-left {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
  }
  .tile-icon-wrap {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--agl-text-muted);
    transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  }
  .tile-icon-wrap.active {
    background: var(--agl-accent-soft);
    border-color: var(--agl-accent-border);
    color: var(--agl-accent);
    box-shadow: none;
  }
  .tile-icon-wrap svg {
    width: 24px;
    height: 24px;
    fill: currentColor;
  }
  .tile-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .tile-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--agl-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile-status-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 10px;
    font-size: 11px;
    font-weight: 600;
  }
  .tile-next {
    color: var(--agl-text-muted);
    font-size: 11px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile-stats-row {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 500;
    color: var(--agl-text-muted);
    margin-top: 1px;
  }
  .stat-sun { color: var(--agl-accent-pale); }
  .stat-supp { color: var(--agl-accent); font-weight: 600; }
  .stat-target { color: var(--agl-text); font-weight: 600; }

  .tile-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .tile-chevron {
    color: var(--agl-text-muted);
    display: flex;
    align-items: center;
    transition: color 0.2s ease, transform 0.2s ease;
  }
  .compact-tile:hover .tile-chevron {
    color: var(--agl-accent-light);
    transform: translateX(2px);
  }

  /* Toggle Switch */
  .toggle-switch {
    position: relative;
    display: inline-block;
    width: 44px;
    height: 24px;
    cursor: pointer;
  }
  .toggle-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: #2b2f37;
    border: 1px solid rgba(255, 255, 255, 0.10);
    transition: background-color 0.2s ease, border-color 0.2s ease;
    border-radius: 24px;
  }
  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 2px;
    bottom: 2px;
    background-color: #d1d5db;
    transition: transform 0.2s ease, background-color 0.2s ease;
    border-radius: 50%;
    box-shadow: none;
  }
  input:checked + .slider {
    background-color: var(--agl-accent);
    border-color: var(--agl-accent);
    box-shadow: none;
  }
  input:checked + .slider:before {
    transform: translateX(20px);
    background-color: var(--agl-on-accent);
  }

  /* Modal Popup Dialog */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(6px);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    box-sizing: border-box;
    animation: fadeIn 0.18s ease-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .modal-dialog {
    background: var(--agl-bg);
    border: 1px solid var(--agl-border-hover);
    border-radius: 18px;
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
    width: 100%;
    max-width: 520px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 22px;
    box-sizing: border-box;
    position: relative;
    animation: scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes scaleUp {
    from { opacity: 0; transform: scale(0.97); }
    to { opacity: 1; transform: scale(1); }
  }
  .modal-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    color: var(--agl-text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }
  .modal-close-btn:hover {
    background: var(--agl-accent-soft);
    color: var(--agl-accent-light);
    border-color: var(--agl-accent-border);
  }

  /* Permanently Expanded Card */
  .expanded-card {
    background: var(--agl-bg);
    border-radius: 16px;
    border: 1px solid var(--agl-border);
    box-shadow: none;
    padding: 18px;
  }

  /* Header & Details */
  .details-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .header-title-area {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .plant-icon-wrap {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--agl-text-muted);
  }
  .plant-icon-wrap.active {
    background: var(--agl-accent-soft);
    border-color: var(--agl-accent-border);
    color: var(--agl-accent);
    box-shadow: none;
  }
  .plant-icon-wrap svg {
    width: 22px;
    height: 22px;
    fill: currentColor;
  }
  .card-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--agl-text);
  }
  .card-subtitle {
    font-size: 11px;
    color: var(--agl-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-top: 1px;
  }

  /* Status Banner */
  .status-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    border-radius: 10px;
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    margin-bottom: 14px;
    gap: 8px;
    flex-wrap: wrap;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
  }
  .badge-active-morn, .badge-active-eve {
    background: var(--agl-accent-soft);
    color: var(--agl-accent-light);
    border: 1px solid var(--agl-accent-border);
  }
  .badge-daylight {
    background: rgba(232, 206, 195, 0.12);
    color: var(--agl-accent-pale);
    border: 1px solid rgba(232, 206, 195, 0.28);
  }
  .badge-idle {
    background: rgba(255, 255, 255, 0.05);
    color: var(--agl-text-muted);
    border: 1px solid rgba(255, 255, 255, 0.12);
  }
  .badge-disabled {
    background: rgba(255, 255, 255, 0.04);
    color: #7c8491;
    border: 1px solid rgba(255, 255, 255, 0.10);
  }
  .next-session-text {
    font-size: 12px;
    color: var(--agl-text-muted);
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Day Timeline */
  .day-timeline-card {
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 14px;
  }
  .timeline-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    gap: 8px;
  }
  .timeline-title {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--agl-text-muted);
  }
  .earliest-badge {
    font-size: 11px;
    background: var(--agl-accent-soft);
    color: var(--agl-accent-light);
    border: 1px solid var(--agl-accent-border);
    border-radius: 6px;
    padding: 2px 8px;
  }
  .timeline-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
    font-size: 10px;
    color: var(--agl-text-muted);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .sun-dot { background: var(--agl-accent-pale); }
  .plant-dot { background: var(--agl-accent-mid); }
  .overlap-dot {
    background: repeating-linear-gradient(45deg, #e8cec3, #e8cec3 2px, #b3765c 2px, #b3765c 4px);
  }
  .cutoff-dot {
    background: rgba(179, 118, 92, 0.35);
    border: 1px dashed rgba(201, 143, 117, 0.7);
    box-sizing: border-box;
  }

  /* Metrics 3-Grid */
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 14px;
  }
  .metric-card {
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    border-radius: 10px;
    padding: 10px 8px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .metric-card.highlight {
    border-color: var(--agl-accent-border);
    background: var(--agl-accent-soft);
  }
  .metric-card.sun {
    border-color: var(--agl-border);
    background: var(--agl-surface);
  }
  .metric-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--agl-text-muted);
  }
  .metric-value {
    font-size: 18px;
    font-weight: 700;
    color: var(--agl-text);
  }
  .metric-card.highlight .metric-value { color: var(--agl-accent-light); }
  .metric-card.sun .metric-value { color: var(--agl-accent-pale); }

  /* Controls Panel */
  .controls-panel {
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-top: 1px solid var(--agl-border);
    padding-top: 14px;
    margin-top: 6px;
  }
  .control-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .control-label-row {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 500;
    color: var(--agl-text-muted);
  }
  .control-value {
    color: var(--agl-accent-light);
    font-weight: 600;
  }
  input[type=range] {
    -webkit-appearance: none;
    width: 100%;
    background: transparent;
  }
  input[type=range]:focus {
    outline: none;
  }
  input[type=range]::-webkit-slider-runnable-track {
    width: 100%;
    height: 6px;
    cursor: pointer;
    background: var(--agl-track);
    border-radius: 4px;
  }
  input[type=range]::-webkit-slider-thumb {
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: var(--agl-accent-light);
    border: 2px solid var(--agl-bg);
    cursor: pointer;
    -webkit-appearance: none;
    margin-top: -5px;
    box-shadow: none;
  }
  input[type=range]::-moz-range-track {
    width: 100%;
    height: 6px;
    cursor: pointer;
    background: var(--agl-track);
    border-radius: 4px;
  }
  input[type=range]::-moz-range-thumb {
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: var(--agl-accent-light);
    border: 2px solid var(--agl-bg);
    cursor: pointer;
    box-shadow: none;
  }
  .mode-btn-group {
    display: flex;
    gap: 6px;
  }
  .mode-btn {
    flex: 1;
    padding: 7px 6px;
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    border-radius: 8px;
    color: var(--agl-text-muted);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  }
  .mode-btn:hover {
    border-color: var(--agl-border-hover);
    color: var(--agl-text);
  }
  .mode-btn.active {
    background: var(--agl-accent-soft);
    border-color: var(--agl-accent);
    color: var(--agl-accent-light);
  }
  .cutoff-row {
    display: flex;
    gap: 12px;
  }
  .cutoff-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .cutoff-group label {
    font-size: 10px;
    color: var(--agl-text-muted);
  }
  .cutoff-group input[type=time] {
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    border-radius: 8px;
    color: var(--agl-text);
    padding: 6px 8px;
    font-size: 12px;
    outline: none;
  }
  .cutoff-group input[type=time]:focus {
    border-color: var(--agl-accent);
  }

  /* Seasonal Chart */
  .seasonal-chart-card {
    background: var(--agl-surface);
    border: 1px solid var(--agl-border);
    border-radius: 12px;
    padding: 10px;
  }
  .seasonal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .seasonal-title {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--agl-text-muted);
  }
  .seasonal-legend {
    display: flex;
    gap: 8px;
    font-size: 9px;
    color: var(--agl-text-muted);
  }
  .target-override-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
    padding-top: 10px;
    border-top: 1px solid var(--agl-border);
  }
  .target-override-text {
    font-size: 11px;
    color: var(--agl-text-muted);
  }
  .manual-btn {
    padding: 6px 12px;
    background: var(--agl-accent-soft);
    border: 1px solid var(--agl-accent-border);
    border-radius: 8px;
    color: var(--agl-accent-light);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }
  .manual-btn:hover {
    background: rgba(201, 143, 117, 0.24);
    border-color: var(--agl-accent);
  }
`;
