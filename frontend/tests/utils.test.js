import { describe, it } from "node:test";
import assert from "node:assert";
import { parseTimeStr, parseIsoHour, getStatusBadge } from "../src/utils.js";

describe("Frontend Utils - parseTimeStr", () => {
  it("should parse standard HH:MM time strings", () => {
    assert.strictEqual(parseTimeStr("06:30"), 6.5);
    assert.strictEqual(parseTimeStr("18:45"), 18.75);
    assert.strictEqual(parseTimeStr("00:00"), 0.0);
    assert.strictEqual(parseTimeStr("24:00"), 24.0);
  });

  it("should parse HH:MM:SS strings ignoring seconds", () => {
    assert.strictEqual(parseTimeStr("07:15:30"), 7.25);
  });

  it("should return null for invalid or empty values", () => {
    assert.strictEqual(parseTimeStr(""), null);
    assert.strictEqual(parseTimeStr(null), null);
    assert.strictEqual(parseTimeStr(undefined), null);
    assert.strictEqual(parseTimeStr("unknown"), null);
    assert.strictEqual(parseTimeStr("invalid:time"), null);
    assert.strictEqual(parseTimeStr("25:00"), null);
    assert.strictEqual(parseTimeStr("06:60"), null);
  });
});

describe("Frontend Utils - parseIsoHour", () => {
  it("should parse valid ISO timestamps", () => {
    // Testing parsing of a known ISO string
    const iso = "2026-09-16T06:30:00Z";
    const hour = parseIsoHour(iso);
    assert(typeof hour === "number");
    assert(hour >= 0 && hour <= 24);
  });

  it("should return null for empty or invalid ISO dates", () => {
    assert.strictEqual(parseIsoHour(null), null);
    assert.strictEqual(parseIsoHour(""), null);
    assert.strictEqual(parseIsoHour("not-a-date"), null);
  });
});

describe("Frontend Utils - getStatusBadge", () => {
  it("should return disabled badge when isEnabled is false", () => {
    const badge = getStatusBadge("daylight_active", false);
    assert.strictEqual(badge.label, "Disabled");
    assert.strictEqual(badge.class, "badge-disabled");
  });

  it("should return correct status badge configurations when enabled", () => {
    assert.strictEqual(getStatusBadge("supplementing_morning", true).class, "badge-active-morn");
    assert.strictEqual(getStatusBadge("supplementing_evening", true).class, "badge-active-eve");
    assert.strictEqual(getStatusBadge("daylight_active", true).class, "badge-daylight");
    assert.strictEqual(getStatusBadge("night_idle", true).class, "badge-idle");
  });
});
