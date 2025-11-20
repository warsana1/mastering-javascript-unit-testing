import { describe, it, expect } from "vitest";
import { calculateDiscount } from "../src/main.js";
describe("calculateDiscount", () => {
    it("should return calculated price after discount", () => {
        expect(calculateDiscount(10, "SAVE10")).toBe(9);
        expect(calculateDiscount(10, "SAVE20")).toBe(8);
    });
    it("should handle negative price", () => {
        expect(calculateDiscount(-10, "SAVE10")).toMatch(/invalid/i);
    });
    it("should return original price for unknown discount code", () => {
        expect(calculateDiscount(10, "UNKNOWN")).toBe(10);
    });
});
//# sourceMappingURL=main.test.js.map