import { describe, expect, it } from "vitest";
import { en } from "./en";
import { vi } from "./vi";

describe("locales", () => {
  it("have the same keys in Vietnamese and English", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(vi).sort());
  });

  it("have no empty text", () => {
    for (const text of [...Object.values(vi), ...Object.values(en)]) {
      expect(text.trim()).not.toBe("");
    }
  });
});
