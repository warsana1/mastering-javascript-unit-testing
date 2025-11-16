import { describe, test, it, expect } from "vitest";
import { max, fizzBuzz } from "../src/intro.js";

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

describe("FizzBuzz", () => {
  it("should returns 'Fizz' if arg is only divisible by 3", () => {
    expect(fizzBuzz(9)).toBe("Fizz");
  });

  it("should returns 'Buzz' if arg is only divisible by 5", () => {
    expect(fizzBuzz(10)).toBe("Buzz");
  });

  it("should returns 'FizzBuzz' if arg is divisible by 3 or 5", () => {
    expect(fizzBuzz(15)).toBe("FizzBuzz");
  });

  it("should returns the number as a string if arg is not divisible by 3 or 5", () => {
    expect(fizzBuzz(7)).toBe("7");
  });
});
