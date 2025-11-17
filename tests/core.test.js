import { it, expect, describe } from "vitest";

describe("Test Suite", () => {
  it("test case", () => {
    const result = { name: "I Nyoman Warsana", id: 1 };
    expect(result).toMatchObject({ name: "I Nyoman Warsana" });
    expect(result).toHaveProperty("name");
    expect(typeof result.name).toBe("string");
  });
});
