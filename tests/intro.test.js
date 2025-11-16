import { describe, test, it, expect } from "vitest";
import { max } from "../src/intro.js";

describe("Max", () => {
  it("should return the first argument when it is greater", () => {
    expect(max(10, 5)).toBe(10);
  });

  it("should return the second argument when it is greater", () => {
    expect(max(5, 10)).toBe(10);
  });

  it("should return the first argument when arguments are equal", () => {
    expect(max(5, 5)).toBe(5);
  });
});
