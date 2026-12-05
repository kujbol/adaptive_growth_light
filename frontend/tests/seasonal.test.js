import { describe, it } from "node:test";
import assert from "node:assert";
import { renderSeasonalChart } from "../src/seasonal-chart.js";

describe("Frontend Seasonal Chart - renderSeasonalChart", () => {
  it("should render placeholder when seasonal data is empty", () => {
    const html = renderSeasonalChart([], 14.0);
    assert(html.includes("No seasonal profile data available"));
  });

  it("should render 12 monthly bars with target line", () => {
    const months = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      month_name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
      natural_hours: 8 + i * 0.5,
      supplementary_hours: 14 - (8 + i * 0.5),
    }));

    const html = renderSeasonalChart(months, 14.0);
    assert(html.includes("Seasonal Daylight vs. Supplementary Matrix"));
    assert(html.includes("Target 14h"));
    assert(html.includes("url(#sun-grad)"));
    assert(html.includes("url(#plant-grad)"));
  });
});
