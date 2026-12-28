import { describe, it, expect } from "vitest";
import { calculateSubtotal } from "./cart";

describe("calculateSubtotal", () => {
  it("calculates the subtotal correctly", () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 200, quantity: 2 },
    ];

    expect(calculateSubtotal(items)).toBe(600);
  });

  it("returns zero when cart is empty", () => {
    expect(calculateSubtotal([])).toBe(0);
  });
});
