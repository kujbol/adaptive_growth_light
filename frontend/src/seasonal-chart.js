/**
 * 12-Month Seasonal Daylight vs. Supplementary Matrix SVG Generator.
 */

export function renderSeasonalChart(seasonalMonths, currentTarget) {
  if (!seasonalMonths || !seasonalMonths.length) {
    return `<div style="text-align: center; color: #9ca3af; font-size: 11px; padding: 12px;">No seasonal profile data available</div>`;
  }

  const currentMonthIdx = new Date().getMonth() + 1;
  const maxHourScale = 20.0;
  const chartHeight = 120;
  const chartWidth = 340;
  const barWidth = 18;
  const gap = (chartWidth - barWidth * 12) / 13;

  let barsSvg = "";
  seasonalMonths.forEach((m, idx) => {
    const x = gap + idx * (barWidth + gap);
    const natH = Math.min(maxHourScale, m.natural_hours || 0);
    const suppH = Math.min(maxHourScale - natH, m.supplementary_hours || 0);

    const natPixelH = (natH / maxHourScale) * (chartHeight - 20);
    const suppPixelH = (suppH / maxHourScale) * (chartHeight - 20);

    const natY = chartHeight - 20 - natPixelH;
    const suppY = natY - suppPixelH;
    const isCurrent = m.month === currentMonthIdx;

    barsSvg += `
      <rect x="${x}" y="${natY}" width="${barWidth}" height="${natPixelH}" fill="url(#sun-grad)" rx="2" opacity="${isCurrent ? "1.0" : "0.75"}" />
      ${suppPixelH > 0 ? `<rect x="${x}" y="${suppY}" width="${barWidth}" height="${suppPixelH}" fill="url(#plant-grad)" rx="2" opacity="${isCurrent ? "1.0" : "0.8"}" />` : ""}
      ${isCurrent ? `<rect x="${x - 1}" y="${suppPixelH > 0 ? suppY - 1 : natY - 1}" width="${barWidth + 2}" height="${natPixelH + suppPixelH + 2}" fill="none" stroke="#f3f4f6" stroke-width="1.2" rx="3" />` : ""}
      <text x="${x + barWidth / 2}" y="${chartHeight - 6}" text-anchor="middle" font-size="8" fill="${isCurrent ? "#f3f4f6" : "#9ca3af"}" font-weight="${isCurrent ? "700" : "500"}">
        ${m.month_name ? m.month_name.substring(0, 1) : m.month}
      </text>
    `;
  });

  const targetY = chartHeight - 20 - (currentTarget / maxHourScale) * (chartHeight - 20);

  return `
    <div class="seasonal-chart-card">
      <div class="seasonal-header">
        <span class="seasonal-title">Seasonal Daylight vs. Supplementary Matrix</span>
        <div class="seasonal-legend">
          <span class="legend-item"><span class="dot sun-dot"></span>Sun</span>
          <span class="legend-item"><span class="dot plant-dot"></span>Grow Light</span>
        </div>
      </div>
      <svg viewBox="0 0 ${chartWidth} ${chartHeight}" style="width: 100%; height: auto; display: block;">
        <defs>
          <linearGradient id="sun-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#efe0d8" />
            <stop offset="100%" stop-color="#e8cec3" />
          </linearGradient>
          <linearGradient id="plant-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c98f75" />
            <stop offset="100%" stop-color="#b3765c" />
          </linearGradient>
        </defs>
        <line x1="0" y1="${chartHeight - 20 - (8 / maxHourScale) * (chartHeight - 20)}" x2="${chartWidth}" y2="${chartHeight - 20 - (8 / maxHourScale) * (chartHeight - 20)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3" />
        <line x1="0" y1="${chartHeight - 20 - (12 / maxHourScale) * (chartHeight - 20)}" x2="${chartWidth}" y2="${chartHeight - 20 - (12 / maxHourScale) * (chartHeight - 20)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3" />
        <line x1="0" y1="${chartHeight - 20 - (16 / maxHourScale) * (chartHeight - 20)}" x2="${chartWidth}" y2="${chartHeight - 20 - (16 / maxHourScale) * (chartHeight - 20)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3" />
        ${barsSvg}
        <line x1="0" y1="${targetY}" x2="${chartWidth}" y2="${targetY}" stroke="#e4bfb0" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.85" />
        <text x="${chartWidth - 2}" y="${targetY - 3}" text-anchor="end" font-size="8" fill="#e4bfb0" font-weight="600">Target ${currentTarget}h</text>
      </svg>
    </div>
  `;
}
