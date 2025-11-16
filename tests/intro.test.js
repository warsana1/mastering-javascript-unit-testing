import { describe, test, it, expect } from "vitest";
import { max, fizzBuzz, calculateAverage, factorial } from "../src/intro.js";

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

describe("Calculate Average", () => {
  it("should return NaN for an empty array", () => {
    expect(calculateAverage([])).toBeNaN();
  });

  it("should calculate the average of an array with a single number", () => {
    expect(calculateAverage([5])).toBe(5);
  });

  it("should calculate the average of an array with two numbers", () => {
    expect(calculateAverage([5, 15])).toBe(10);
  });

  it("should calculate the average of an array with three numbers", () => {
    expect(calculateAverage([10, 20, 30])).toBe(20);
  });
});

describe("Factorial", () => {
  it("should return 1 for 0!", () => {
    expect(factorial(0)).toBe(1);
  });

  it("should return 1 for 1!", () => {
    expect(factorial(1)).toBe(1);
  });

  it("should return 2 for 2!", () => {
    expect(factorial(2)).toBe(2);
  });

  it("should return 6 for 3!", () => {
    expect(factorial(3)).toBe(6);
  });

  it("should return 24 for 4!", () => {
    expect(factorial(4)).toBe(24);
  });

  it("should return undefined for negative numbers", () => {
    expect(factorial(-5)).toBeUndefined();
  });
});
