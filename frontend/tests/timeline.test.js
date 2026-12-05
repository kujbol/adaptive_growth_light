import { describe, it } from "node:test";
import assert from "node:assert";
import { renderDayTimeline } from "../src/timeline.js";

describe("Frontend Timeline - renderDayTimeline", () => {
  it("should render morning routine without phantom evening light", () => {
    const html = renderDayTimeline({
      sunriseStr: "2026-09-16T06:12:00+02:00",
      sunsetStr: "2026-09-16T18:48:00+02:00",
      mornStartStr: "05:48",
      mornEndStr: "07:12",
      eveStartStr: null,
      eveEndStr: null,
      lightingMode: "morning",
      earliestEff: "05:48",
    });

    assert(html.includes("24h Schedule Timeline"));
    assert(html.includes("Earliest Turn-On: <strong>05:48</strong>"));

    // Pre-sunrise grow light (Emerald Green: #10b981)
    assert(html.includes('fill="#10b981"'));

    // Daylight overlap pattern (Striped: url(#overlap-hatch))
    assert(html.includes('fill="url(#overlap-hatch)"'));

    // Natural sunlight (Amber: #f59e0b)
    assert(html.includes('fill="#f59e0b"'));

    // Since eveStartStr is null and mode is morning, no evening grow light bar should be rendered!
    // Verify that the sunset to midnight rect is NOT present
    const sunsetScalePos = ((18.8 / 24.0) * 460).toFixed(1);
    assert(!html.includes(`x="${sunsetScalePos}" width="`));
  });

  it("should render evening routine without morning light", () => {
    const html = renderDayTimeline({
      sunriseStr: "2026-09-16T06:12:00+02:00",
      sunsetStr: "2026-09-16T18:48:00+02:00",
      mornStartStr: null,
      mornEndStr: null,
      eveStartStr: "17:48",
      eveEndStr: "19:12",
      lightingMode: "evening",
      earliestEff: "17:48",
    });

    // Contains sunlight and evening grow light
    assert(html.includes('fill="#f59e0b"'));
    assert(html.includes('fill="#10b981"'));
    assert(html.includes('fill="url(#overlap-hatch)"'));
  });

  it("should render sleep protection cut-off zones when configured", () => {
    const html = renderDayTimeline({
      sunriseStr: "2026-09-16T06:12:00+02:00",
      sunsetStr: "2026-09-16T18:48:00+02:00",
      mornStartStr: "05:48",
      mornEndStr: "07:12",
      earliestCutoffStr: "06:30",
      latestCutoffStr: "22:00",
      lightingMode: "both",
    });

    // Morning and evening cut-off zones (Red stroke with dasharray)
    assert(html.includes('rgba(239, 68, 68, 0.18)'));
    assert(html.includes('stroke-dasharray="2,2"'));
  });
});
