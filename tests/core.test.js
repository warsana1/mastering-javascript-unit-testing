import {
  it,
  expect,
  describe,
  beforeAll,
  beforeEach,
  afterEach,
  afterAll,
} from "vitest";
import {
  getCoupons,
  calculateDiscount,
  validateUserInput,
  isPriceInRange,
  isValidUsername,
  canDrive,
  fetchData,
  Stack,
  createProduct,
  isStrongPassword,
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
  it.each([
    { scenario: "price < min", price: -10, result: false },
    { scenario: "price = min", price: 0, result: true },
    { scenario: "price between min and max", price: 50, result: true },
    { scenario: "price = max", price: 100, result: true },
    { scenario: "price > max", price: 200, result: false },
  ])("should return $result for $scenario", ({ price, result }) => {
    expect(isPriceInRange(price, 0, 100)).toBe(result);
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
  it.each([
    { age: 15, country: "US", result: false },
    { age: 16, country: "US", result: true },
    { age: 17, country: "US", result: true },
    { age: 16, country: "UK", result: false },
    { age: 17, country: "UK", result: true },
    { age: 18, country: "UK", result: true },
  ])("should return $result for $age, $country", ({ age, country, result }) => {
    expect(canDrive(age, country)).toBe(result);
  });
});

describe("fetchData", () => {
  it("should return a promise that will resolve to an array of numbers", async () => {
    try {
      const result = await fetchData();
    } catch (error) {
      expect(error).toHaveProperty("reason");
      expect(error.reason).toMatch(/fail/i);
    }
  });
});

describe("test suite", () => {
  beforeAll(() => {
    console.log("beforeAll called");
  });

  beforeEach(() => {
    console.log("beforeEach called");
  });

  afterEach(() => {
    console.log("afterEach called");
  });

  afterAll(() => {
    console.log("afterAll called");
  });

  it("test case 1", () => {});

  it("test case 2", () => {});
});

describe("Stack", () => {
  let stack;
  beforeEach(() => {
    stack = new Stack();
  });
  it("should push a new stack when it is added", () => {
    stack.push(1);
    expect(stack.size()).toBe(1);
  });

  it("should pop the last stack and return the new stack", () => {
    stack.push(1);
    stack.push(2);

    const poppedItem = stack.pop();

    expect(poppedItem).toBe(2);
    expect(stack.size()).toBe(1);
  });

  it("pop should throw an error if stack is empty", () => {
    expect(() => stack.pop()).toThrow(/empty/i);
  });

  it("peek should return the top item from the stack without removing it", () => {
    stack.push(1);
    stack.push(2);

    const peekedItem = stack.peek();

    expect(peekedItem).toBe(2);
    expect(stack.size()).toBe(2);
  });

  it("peek should throw an error if stack is empty", () => {
    expect(() => stack.peek()).toThrow(/empty/i);
  });

  it("should return true if stack is empty", () => {
    expect(stack.isEmpty()).toBe(true);
  });

  it("should return false if stack is not empty", () => {
    stack.push(1);

    expect(stack.isEmpty()).toBe(false);
  });

  it("should return the number of items in the stack", () => {
    stack.push(1);
    stack.push(2);

    expect(stack.size()).toBe(2);
  });

  it("should remove all items from the stack", () => {
    stack.push(1);
    stack.push(2);

    stack.clear();

    expect(stack.size()).toBe(0);
  });
});

describe("createProduct", () => {
  it("should return error when name is missing", () => {
    const result = createProduct({ price: 100 });
    expect(result.success).toBe(false);
    expect(result.error.code).toBe("invalid_name");
    expect(result.error.message).toBe("Name is missing");
  });

  it("should return error when price is missing or invalid", () => {
    const result = createProduct({ name: "Laptop", price: 0 });
    expect(result.success).toBe(false);
    expect(result.error.code).toBe("invalid_price");
    expect(result.error.message).toBe("Price is missing");
  });

  it("should return success when product is valid", () => {
    const result = createProduct({ name: "Laptop", price: 500 });
    expect(result.success).toBe(true);
    expect(result.message).toBe("Product was successfully published");
  });
});

describe("isStrongPassword", () => {
  it("returns false if password is shorter than 8 characters", () => {
    expect(isStrongPassword("Aa1")).toBe(false);
  });

  it("returns false if missing uppercase letter", () => {
    expect(isStrongPassword("abc12345")).toBe(false);
  });

  it("returns false if missing lowercase letter", () => {
    expect(isStrongPassword("ABC12345")).toBe(false);
  });

  it("returns false if missing number", () => {
    expect(isStrongPassword("Abcdefgh")).toBe(false);
  });

  it("returns true if password is strong", () => {
    expect(isStrongPassword("Abcdef12")).toBe(true);
  });

  it("returns true for stronger passwords", () => {
    expect(isStrongPassword("StrongPass123")).toBe(true);
  });
});
