import { describe, expect, it } from "vitest";
import { PRESET, earnFor } from "@/lib/preset";

describe("earnFor", () => {
  it("matches preset cards by name, case-insensitively", () => {
    expect(earnFor("  sapphire reserve ")[0]).toEqual({ mult: 8, what: "Chase Travel" });
  });
  it("returns [] for custom cards", () => {
    expect(earnFor("My Credit Union Visa")).toEqual([]);
  });
  it("lists every preset card's rates highest first, ending with everything else", () => {
    for (const p of PRESET) {
      const e = p.earn ?? [];
      expect(e.length, p.name).toBeGreaterThan(0);
      expect(e.map((x) => x.mult), p.name).toEqual([...e.map((x) => x.mult)].sort((a, b) => b - a));
      expect(e[e.length - 1].what, p.name).toBe("Everything else");
    }
  });
});
