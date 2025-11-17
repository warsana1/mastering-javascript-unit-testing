import { it, expect, describe } from "vitest";
import {
  getCoupons,
  calculateDiscount,
  validateUserInput,
  isPriceInRange,
  isValidUsername,
  canDrive,
} from "../src/core";

describe("Test Suite", () => {
  it("test case", () => {
    const result = { name: "I Nyoman Warsana", id: 1 };
    expect(result).toMatchObject({ name: "I Nyoman Warsana" });
    expect(result).toHaveProperty("name");
    expect(typeof result.name).toBe("string");
  });
});

describe("Get Coupons", () => {
  it("should return an array of coupons", () => {
    const coupons = getCoupons();
    expect(Array.isArray(coupons)).toBe(true);
    expect(coupons.length).toBeGreaterThan(0);
  });

  it("should return an array with a valid coupon codes", () => {
    const coupons = getCoupons();
    coupons.forEach((coupon) => {
      expect(coupon).toHaveProperty("code");
      expect(typeof coupon.code).toBe("string");
      expect(coupon.code).toBeTruthy();
    });
  });

  it("should return an array with valid discount ", () => {
    const coupons = getCoupons();
    coupons.forEach((coupon) => {
      expect(coupon).toHaveProperty("discount");
      expect(typeof coupon.discount).toBe("number");
      expect(coupon.discount).toBeGreaterThan(0);
      expect(coupon.discount).toBeLessThanOrEqual(1);
    });
  });
});

describe("calculateDiscount", () => {
  it("should return calculated price after discount", () => {
    expect(calculateDiscount(10, "SAVE10")).toBe(9);
    expect(calculateDiscount(10, "SAVE20")).toBe(8);
  });

  it("should handle non numeric price", () => {
    expect(calculateDiscount("10", "SAVE10")).toMatch(/invalid/i);
  });

  it("should handle negative price", () => {
    expect(calculateDiscount(-10, "SAVE10")).toMatch(/invalid/i);
  });

  it("should handle non string discount code", () => {
    expect(calculateDiscount(10, 10)).toMatch(/invalid/i);
  });

  it("should return original price for unknown discount code", () => {
    expect(calculateDiscount(10, "UNKNOWN")).toBe(10);
  });
});

describe("validateUserInput", () => {
  it("should return validation successful if it is a correct input", () => {
    expect(validateUserInput("warsana", 21)).toMatch(/validation successful/i);
  });

  it("should return invalid username if it is not a string", () => {
    expect(validateUserInput(1, 21)).toMatch(/invalid username/i);
  });

  it("should return invalid username if the string is less than 3 characters", () => {
    expect(validateUserInput("wa", 21)).toMatch(/invalid username/i);
  });

  it("should return invalid username if the string is longer than 255 characters", () => {
    expect(validateUserInput("W".repeat(256), 21)).toMatch(/invalid username/i);
  });

  it("should return invalid age if it is not a number", () => {
    expect(validateUserInput("warsana", "21")).toMatch(/invalid age/i);
  });

  it("should return invalid age if it is less than 18", () => {
    expect(validateUserInput("warsana", 17)).toMatch(/invalid age/i);
  });

  it("should return invalid age if it is greater than 100", () => {
    expect(validateUserInput("warsana", 101)).toMatch(/invalid age/i);
  });

  it("should return an error if username and age are invalid ", () => {
    expect(validateUserInput("", 0)).toMatch(/invalid username/i);
    expect(validateUserInput("", 0)).toMatch(/invalid age/i);
  });
});

describe("isPriceInRange", () => {
  it("should return false  when the price is outside the range", () => {
    expect(isPriceInRange(-10, 0, 100)).toBe(false);
    expect(isPriceInRange(200, 0, 100)).toBe(false);
  });

  it("should return true  when the price is equal to the min and max ", () => {
    expect(isPriceInRange(0, 0, 100)).toBe(true);
    expect(isPriceInRange(100, 0, 100)).toBe(true);
  });

  it("should return true  when the price is within the range ", () => {
    expect(isPriceInRange(50, 0, 100)).toBe(true);
  });
});

describe("isValidUsername", () => {
  const minLength = 5;
  const maxLength = 15;

  it("should return false if the username is too short", () => {
    expect(isValidUsername("a".repeat(minLength - 1))).toBe(false);
  });

  it("should return false if the username is too long", () => {
    expect(isValidUsername("a".repeat(maxLength + 1))).toBe(false);
  });

  it("should return true if the username is at the min or max length", () => {
    expect(isValidUsername("a".repeat(minLength))).toBe(true);
    expect(isValidUsername("a".repeat(maxLength))).toBe(true);
  });

  it("should return valid if the username is within the minLength and maxLength", () => {
    expect(isValidUsername("a".repeat(minLength + 1))).toBe(true);
    expect(isValidUsername("a".repeat(maxLength - 1))).toBe(true);
  });

  it("should return false if the username is null or undefined", () => {
    expect(isValidUsername(null)).toBe(false);
    expect(isValidUsername(undefined)).toBe(false);
  });
});

describe("canDrive", () => {
  it("should return true if age in the US is equal to 16", () => {
    expect(canDrive(16, "US")).toBe(true);
  });

  it("should return true if age in the US is greater than 16", () => {
    expect(canDrive(17, "US")).toBe(true);
  });

  it("should return false if age in the US is less than 16", () => {
    expect(canDrive(15, "US")).toBe(false);
  });

  it("should return true if age in the UK is equal to 17", () => {
    expect(canDrive(17, "UK")).toBe(true);
  });

  it("should return true if age in the UK is greater than 17", () => {
    expect(canDrive(18, "UK")).toBe(true);
  });

  it("should return false if age in the UK is less than 17", () => {
    expect(canDrive(16, "UK")).toBe(false);
  });

  it("should return error if given invalid country code ", () => {
    expect(canDrive(17, "IND")).toMatch(/invalid/i);
  });
});
