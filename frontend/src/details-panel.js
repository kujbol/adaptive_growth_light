/**
 * Unified Details Panel Template (used by both Modal Dialog and Expanded Card view).
 */

import { SPROUT_ICON } from "./constants.js";
import { renderDayTimeline } from "./timeline.js";
import { renderSeasonalChart } from "./seasonal-chart.js";

export function renderDetailsPanel(d) {
  return `
    <div class="details-header" style="${d.isModal ? "padding-right: 36px;" : ""}">
      <div class="header-title-area">
        <div class="plant-icon-wrap ${d.isEnabled ? "active" : ""}">
          <svg viewBox="0 0 24 24"><path d="${SPROUT_ICON}"/></svg>
        </div>
        <div>
          <div class="card-title">${d.friendlyName}</div>
          <div class="card-subtitle">${String(d.lightingMode || "both").toUpperCase()} ROUTINE</div>
        </div>
      </div>
      <label class="toggle-switch" id="master-toggle-wrap">
        <input type="checkbox" id="master-toggle" ${d.isEnabled ? "checked" : ""}>
        <span class="slider"></span>
      </label>
    </div>

    <div class="status-bar">
      <div class="badge ${d.badge.class}">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="${d.badge.icon}"/></svg>
        <span>${d.badge.label}</span>
      </div>
      <div class="next-session-text">
        <span>⏰</span>
        <span>${d.nextSessionText}</span>
      </div>
    </div>

    ${renderDayTimeline({
      sunriseStr: d.sunriseStr,
      sunsetStr: d.sunsetStr,
      mornStartStr: d.mornStartStr,
      mornEndStr: d.mornEndStr,
      eveStartStr: d.eveStartStr,
      eveEndStr: d.eveEndStr,
      lightingMode: d.lightingMode,
      earliestCutoffStr: d.earliestStartVal,
      latestCutoffStr: d.latestEndVal,
      earliestEff: d.earliestEff,
    })}

    <div class="metrics-grid">
      <div class="metric-card highlight">
        <span class="metric-label">Supplement</span>
        <span class="metric-value">${d.suppHours}h</span>
      </div>
      <div class="metric-card sun">
        <span class="metric-label">Natural Sun</span>
        <span class="metric-value">${d.daylightHours}h</span>
      </div>
      <div class="metric-card">
        <span class="metric-label">Target</span>
        <span class="metric-value">${d.targetHours}h</span>
      </div>
    </div>

    <div class="controls-panel">
      <div class="control-group">
        <div class="control-label-row">
          <span>Target Photoperiod</span>
          <span class="control-value">${d.targetHours} hours / day</span>
        </div>
        <input type="range" id="target-slider" min="6" max="18" step="0.5" value="${d.targetHours}">
      </div>

      <div class="control-group">
        <div class="control-label-row">
          <span>Lighting Routine</span>
          <span class="control-value">${String(d.lightingMode || "both").toUpperCase()}</span>
        </div>
        <div class="mode-btn-group">
          <button class="mode-btn ${d.lightingMode === "morning" ? "active" : ""}" data-mode="morning">Morning</button>
          <button class="mode-btn ${d.lightingMode === "evening" ? "active" : ""}" data-mode="evening">Evening</button>
          <button class="mode-btn ${d.lightingMode === "both" ? "active" : ""}" data-mode="both">Both (Split)</button>
        </div>
      </div>

      ${d.lightingMode === "both" ? `
        <div class="control-group">
          <div class="control-label-row">
            <span>Morning / Evening Ratio</span>
            <span class="control-value">${d.morningSplit}% Morning / ${100 - d.morningSplit}% Evening</span>
          </div>
          <input type="range" id="split-slider" min="0" max="100" step="5" value="${d.morningSplit}">
        </div>
      ` : ""}

      <div class="control-group">
        <div class="control-label-row">
          <span>Daylight Overlap Buffer</span>
          <span class="control-value">${d.daylightOverlap} hours</span>
        </div>
        <input type="range" id="overlap-slider" min="0" max="3" step="0.25" value="${d.daylightOverlap}">
      </div>

      <div class="control-group">
        <div class="control-label-row">
          <span>Sleep Protection Cut-Offs</span>
          <span class="control-value">${(d.earliestStartVal || d.latestEndVal) ? `${d.earliestStartVal || "No limit"} - ${d.latestEndVal || "No limit"}` : "None"}</span>
        </div>
        <div class="cutoff-row">
          <div class="cutoff-group">
            <label>Earliest Morning Start</label>
            <input type="time" id="earliest-start-input" value="${d.earliestStartVal}">
          </div>
          <div class="cutoff-group">
            <label>Latest Evening End</label>
            <input type="time" id="latest-end-input" value="${d.latestEndVal}">
          </div>
        </div>
      </div>

      ${renderSeasonalChart(d.seasonalMonths, d.targetHours)}

      ${d.targetEntityId ? `
        <div class="target-override-row">
          <span class="target-override-text">Target: <strong>${d.targetEntityId}</strong> ${d.targetState ? `(${d.targetState})` : ""}</span>
          <button class="manual-btn" id="manual-light-btn">Toggle Light</button>
        </div>
      ` : ""}
    </div>
  `;
}
