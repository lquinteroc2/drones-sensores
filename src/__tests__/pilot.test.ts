import { describe, expect, it } from "vitest";
import { calculatePilotCoverage, formatWhatsAppMessage } from "@/lib/pilot";
import { brand, featureFlags } from "@/data/site";

describe("pilot utilities", () => {
  it("calculates pilot coverage from farm inputs", () => {
    const result = calculatePilotCoverage({ blocks: 10, sensorsPerBlock: 2, flightsPerWeek: 3 });

    expect(result.totalSensors).toBe(20);
    expect(result.weeklyObservations).toBe(30);
    expect(result.readinessScore).toBeGreaterThan(80);
  });

  it("keeps the MVP backend-free", () => {
    expect(featureFlags.requiresBackend).toBe(false);
    expect(featureFlags.storesLeadsLocally).toBe(true);
  });

  it("formats a shareable commercial message", () => {
    expect(formatWhatsAppMessage("Alejandro", "Flores Andinas", 16)).toContain("Flores Andinas");
    expect(brand.name).toBe("FloraSentinel");
  });
});
