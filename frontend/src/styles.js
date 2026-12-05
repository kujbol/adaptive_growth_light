/**
 * Central stylesheet for Adaptive Growth Light Card.
 */

export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #f3f4f6;
  }

  /* Compact Tile View */
  .compact-tile {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    min-height: 74px;
    box-sizing: border-box;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(20, 29, 25, 0.95) 0%, rgba(13, 20, 18, 0.98) 100%);
    border: 1px solid rgba(52, 211, 153, 0.2);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    user-select: none;
    gap: 14px;
  }
  .compact-tile:hover {
    border-color: rgba(52, 211, 153, 0.45);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45), 0 0 16px rgba(16, 185, 129, 0.12);
    transform: translateY(-1px);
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
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(52, 211, 153, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #34d399;
    transition: all 0.3s ease;
  }
  .tile-icon-wrap.active {
    box-shadow: 0 0 14px rgba(52, 211, 153, 0.5);
    border-color: rgba(52, 211, 153, 0.6);
    color: #10b981;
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
    color: #f8fafc;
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
    color: #9ca3af;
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
    color: #94a3b8;
    margin-top: 1px;
  }
  .stat-sun { color: #f59e0b; }
  .stat-supp { color: #10b981; }
  .stat-target { color: #f1f5f9; font-weight: 600; }

  .tile-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .tile-chevron {
    color: #64748b;
    display: flex;
    align-items: center;
    transition: all 0.2s;
  }
  .compact-tile:hover .tile-chevron {
    color: #34d399;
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
    background-color: #374151;
    border: 1px solid rgba(255,255,255,0.1);
    transition: .3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 24px;
  }
  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    transition: .3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }
  input:checked + .slider {
    background-color: #059669;
    box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
  }
  input:checked + .slider:before {
    transform: translateX(20px);
  }

  /* Modal Popup Dialog */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.78);
    backdrop-filter: blur(10px);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    box-sizing: border-box;
    animation: fadeIn 0.2s ease-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .modal-dialog {
    background: linear-gradient(135deg, rgba(20, 29, 25, 0.98) 0%, rgba(13, 20, 18, 0.99) 100%);
    border: 1px solid rgba(52, 211, 153, 0.3);
    border-radius: 20px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.75), 0 0 30px rgba(16, 185, 129, 0.15);
    width: 100%;
    max-width: 520px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 22px;
    box-sizing: border-box;
    position: relative;
    animation: scaleUp 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes scaleUp {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  .modal-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.2s;
  }
  .modal-close-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    color: #f87171;
    border-color: rgba(239, 68, 68, 0.4);
  }

  /* Permanently Expanded Card */
  .expanded-card {
    background: linear-gradient(135deg, rgba(20, 29, 25, 0.95) 0%, rgba(13, 20, 18, 0.98) 100%);
    backdrop-filter: blur(16px);
    border-radius: 18px;
    border: 1px solid rgba(52, 211, 153, 0.18);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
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
    background: rgba(16, 185, 129, 0.14);
    border: 1px solid rgba(52, 211, 153, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .plant-icon-wrap.active {
    box-shadow: 0 0 16px rgba(52, 211, 153, 0.6);
    border-color: rgba(52, 211, 153, 0.7);
  }
  .plant-icon-wrap svg {
    width: 22px;
    height: 22px;
    fill: #34d399;
  }
  .card-title {
    font-size: 17px;
    font-weight: 700;
    color: #f9fafb;
  }
  .card-subtitle {
    font-size: 11px;
    color: #9ca3af;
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
    background: rgba(255, 255, 255, 0.04);
    margin-bottom: 14px;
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
    background: rgba(16, 185, 129, 0.2);
    color: #34d399;
    border: 1px solid rgba(52, 211, 153, 0.4);
  }
  .badge-daylight {
    background: rgba(245, 158, 11, 0.2);
    color: #fbbf24;
    border: 1px solid rgba(245, 158, 11, 0.4);
  }
  .badge-idle {
    background: rgba(107, 114, 128, 0.2);
    color: #9ca3af;
    border: 1px solid rgba(156, 163, 175, 0.3);
  }
  .badge-disabled {
    background: rgba(239, 68, 68, 0.2);
    color: #f87171;
    border: 1px solid rgba(239, 68, 68, 0.3);
  }
  .next-session-text {
    font-size: 12px;
    color: #9ca3af;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Day Timeline */
  .day-timeline-card {
    background: rgba(0, 0, 0, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 14px;
    padding: 12px;
    margin-bottom: 14px;
  }
  .timeline-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .timeline-title {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #9ca3af;
  }
  .earliest-badge {
    font-size: 11px;
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
    border: 1px solid rgba(52, 211, 153, 0.3);
    border-radius: 6px;
    padding: 2px 8px;
  }
  .timeline-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
    font-size: 10px;
    color: #9ca3af;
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
  .sun-dot { background: #f59e0b; }
  .plant-dot { background: #10b981; }
  .overlap-dot {
    background: repeating-linear-gradient(45deg, #f59e0b, #f59e0b 2px, #10b981 2px, #10b981 4px);
  }
  .cutoff-dot { background: rgba(239, 68, 68, 0.8); }

  /* Metrics 3-Grid */
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 14px;
  }
  .metric-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 12px;
    padding: 10px 8px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .metric-card.highlight {
    border-color: rgba(52, 211, 153, 0.3);
    background: rgba(16, 185, 129, 0.05);
  }
  .metric-card.sun {
    border-color: rgba(245, 158, 11, 0.3);
    background: rgba(245, 158, 11, 0.05);
  }
  .metric-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: #9ca3af;
  }
  .metric-value {
    font-size: 18px;
    font-weight: 700;
    color: #f3f4f6;
  }
  .metric-card.highlight .metric-value { color: #10b981; }
  .metric-card.sun .metric-value { color: #f59e0b; }

  /* Controls Panel */
  .controls-panel {
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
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
    color: #d1d5db;
  }
  .control-value {
    color: #34d399;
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
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }
  input[type=range]::-webkit-slider-thumb {
    height: 18px;
    width: 18px;
    border-radius: 50%;
    background: #10b981;
    cursor: pointer;
    -webkit-appearance: none;
    margin-top: -6px;
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
  }
  .mode-btn-group {
    display: flex;
    gap: 6px;
  }
  .mode-btn {
    flex: 1;
    padding: 7px 6px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    color: #9ca3af;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  .mode-btn.active {
    background: rgba(16, 185, 129, 0.2);
    border-color: #10b981;
    color: #34d399;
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
    color: #9ca3af;
  }
  .cutoff-group input[type=time] {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 8px;
    color: #f3f4f6;
    padding: 6px 8px;
    font-size: 12px;
    outline: none;
  }

  /* Seasonal Chart */
  .seasonal-chart-card {
    background: rgba(0, 0, 0, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.08);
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
    color: #9ca3af;
  }
  .seasonal-legend {
    display: flex;
    gap: 8px;
    font-size: 9px;
    color: #9ca3af;
  }
  .target-override-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }
  .target-override-text {
    font-size: 11px;
    color: #9ca3af;
  }
  .manual-btn {
    padding: 6px 12px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(52, 211, 153, 0.3);
    border-radius: 8px;
    color: #34d399;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .manual-btn:hover {
    background: rgba(16, 185, 129, 0.25);
  }
`;
