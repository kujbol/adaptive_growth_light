/**
 * 24-hour Schedule Timeline SVG Generator.
 */

import { parseIsoHour, parseTimeStr } from "./utils.js";

export function renderDayTimeline(options) {
  const {
    sunriseStr,
    sunsetStr,
    mornStartStr,
    mornEndStr,
    eveStartStr,
    eveEndStr,
    earliestCutoffStr,
    latestCutoffStr,
    earliestEff = "--:--",
  } = options;

  const sunriseH = parseIsoHour(sunriseStr) ?? 6.2;
  const sunsetH = parseIsoHour(sunsetStr) ?? 18.8;

  const mornStartH = parseTimeStr(mornStartStr);
  const mornEndH = parseTimeStr(mornEndStr);

  const eveStartH = parseTimeStr(eveStartStr);
  const eveEndH = parseTimeStr(eveEndStr);

  const earliestCutoffH = parseTimeStr(earliestCutoffStr);
  const latestCutoffH = parseTimeStr(latestCutoffStr);

  const now = new Date();
  const nowH = now.getHours() + now.getMinutes() / 60.0;

  const width = 460;
  const height = 48;
  const barY = 16;
  const barH = 14;
  const scaleX = (h) => Math.max(0, Math.min(width, (h / 24.0) * width));

  // Time markers
  let markersSvg = "";
  [0, 3, 6, 9, 12, 15, 18, 21, 24].forEach((h) => {
    const x = scaleX(h);
    markersSvg += `
      <line x1="${x}" y1="2" x2="${x}" y2="12" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
      <text x="${x}" y="10" font-size="8" fill="#9ca3af" text-anchor="${h === 0 ? "start" : h === 24 ? "end" : "middle"}">${String(h).padStart(2, "0")}:00</text>
    `;
  });

  let rectsSvg = "";
  // 1. Dark night background (24h)
  rectsSvg += `<rect x="0" y="${barY}" width="${width}" height="${barH}" rx="4" fill="rgba(255,255,255,0.10)" />`;

  // 2. Suppressed morning cut-off zone (monochrome bronze dashed overlay)
  if (earliestCutoffH && earliestCutoffH > 0) {
    const cutX = scaleX(earliestCutoffH);
    rectsSvg += `<rect x="0" y="${barY}" width="${cutX}" height="${barH}" rx="4" fill="rgba(179, 118, 92, 0.22)" stroke="rgba(201, 143, 117, 0.45)" stroke-dasharray="2,2" stroke-width="1" />`;
  }

  // 3. Suppressed evening cut-off zone (monochrome bronze dashed overlay)
  if (latestCutoffH && latestCutoffH < 24) {
    const cutX = scaleX(latestCutoffH);
    rectsSvg += `<rect x="${cutX}" y="${barY}" width="${width - cutX}" height="${barH}" rx="4" fill="rgba(179, 118, 92, 0.22)" stroke="rgba(201, 143, 117, 0.45)" stroke-dasharray="2,2" stroke-width="1" />`;
  }

  // 4. Pure Natural Daylight Bar (Pale Rose Bronze)
  const sunStartX = scaleX(sunriseH);
  const sunEndX = scaleX(sunsetH);
  rectsSvg += `<rect x="${sunStartX}" y="${barY}" width="${Math.max(2, sunEndX - sunStartX)}" height="${barH}" fill="#e8cec3" rx="2" opacity="0.95" />`;

  // 5. Morning Session (Brushed Copper pre-sunrise + Striped overlap)
  if (mornStartH !== null && mornEndH !== null && mornEndH > mornStartH) {
    const sX = scaleX(mornStartH);
    const sunX = scaleX(sunriseH);
    const eX = scaleX(mornEndH);

    // Dark pre-sunrise portion (Brushed Copper)
    if (mornStartH < sunriseH) {
      const darkEndX = Math.min(eX, sunX);
      rectsSvg += `<rect x="${sX}" y="${barY}" width="${Math.max(2, darkEndX - sX)}" height="${barH}" fill="#b3765c" rx="2" opacity="0.95" />`;
    }

    // Daylight Overlap portion (Striped Pale Rose Bronze + Brushed Copper)
    if (mornEndH > sunriseH) {
      const overlapStartX = Math.max(sX, sunX);
      const overlapEndX = eX;
      if (overlapEndX > overlapStartX) {
        rectsSvg += `<rect x="${overlapStartX}" y="${barY}" width="${Math.max(2, overlapEndX - overlapStartX)}" height="${barH}" fill="url(#overlap-hatch)" rx="2" opacity="0.95" />`;
      }
    }
  }

  // 6. Evening Session (Striped overlap + Brushed Copper post-sunset)
  if (eveStartH !== null && eveEndH !== null && eveEndH > eveStartH) {
    const sX = scaleX(eveStartH);
    const setX = scaleX(sunsetH);
    const maxLimit = latestCutoffH && latestCutoffH < eveEndH ? latestCutoffH : eveEndH;
    const eX = scaleX(maxLimit);

    // Daylight Overlap portion (Striped Pale Rose Bronze + Brushed Copper)
    if (eveStartH < sunsetH) {
      const overlapStartX = sX;
      const overlapEndX = Math.min(eX, setX);
      if (overlapEndX > overlapStartX) {
        rectsSvg += `<rect x="${overlapStartX}" y="${barY}" width="${Math.max(2, overlapEndX - overlapStartX)}" height="${barH}" fill="url(#overlap-hatch)" rx="2" opacity="0.95" />`;
      }
    }

    // Dark post-sunset portion (Brushed Copper)
    if (maxLimit > sunsetH) {
      const darkStartX = Math.max(sX, setX);
      if (eX > darkStartX) {
        rectsSvg += `<rect x="${darkStartX}" y="${barY}" width="${Math.max(2, eX - darkStartX)}" height="${barH}" fill="#b3765c" rx="2" opacity="0.95" />`;
      }
    }
  }

  // 7. Realtime "Now" Pointer (Crisp White Needle)
  const nowX = scaleX(nowH);
  const nowSvg = `
    <line x1="${nowX}" y1="${barY - 3}" x2="${nowX}" y2="${barY + barH + 3}" stroke="#f3f4f6" stroke-width="2" />
    <polygon points="${nowX - 3},${barY - 4} ${nowX + 3},${barY - 4} ${nowX},${barY}" fill="#f3f4f6" />
  `;

  const sunriseLabel = sunriseStr
    ? new Date(sunriseStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "06:12";
  const sunsetLabel = sunsetStr
    ? new Date(sunsetStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "18:48";

  return `
    <div class="day-timeline-card">
      <div class="timeline-title-row">
        <span class="timeline-title">24h Schedule Timeline</span>
        <span class="earliest-badge">Earliest Turn-On: <strong>${earliestEff}</strong></span>
      </div>
      <svg viewBox="0 0 ${width} ${height}" class="timeline-svg" style="width: 100%; height: auto; display: block;">
        <defs>
          <pattern id="overlap-hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#e8cec3" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#b3765c" stroke-width="4" />
          </pattern>
        </defs>
        ${markersSvg}
        ${rectsSvg}
        ${nowSvg}
      </svg>
      <div class="timeline-legend">
        <span class="legend-item"><span class="dot sun-dot"></span>Sunlight (${sunriseLabel} - ${sunsetLabel})</span>
        <span class="legend-item"><span class="dot plant-dot"></span>Grow Light</span>
        <span class="legend-item"><span class="dot overlap-dot"></span>Daylight Overlap</span>
        <span class="legend-item"><span class="dot cutoff-dot"></span>Cut-Off Restricted</span>
      </div>
    </div>
  `;
}
