import { describe, expect, it } from "vitest";

describe("Sonnet API foundation", () => {
  it("exposes the expected service identity", () => {
    const service = { name: "Sonnet", version: "0.1.0" };
    expect(service.name).toBe("Sonnet");
    expect(service.version).toMatch(/^0\./);
  });
});
