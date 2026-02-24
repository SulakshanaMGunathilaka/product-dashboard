import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CartProvider, useCart } from "./CartContext";
import type { Product } from "../types/product";

const sample: Product = {
  id: 1,
  title: "Sample Product",
  price: 10,
  description: "Desc",
  category: "cat",
  image: "https://example.com/x.png",
  rating: { rate: 4, count: 1 },
};

function TestHarness() {
  const { cart, addToCart } = useCart();
  return (
    <div>
      <button type="button" onClick={() => addToCart(sample)}>
        add
      </button>
      <div data-testid="count">{cart.length}</div>
    </div>
  );
}

describe("CartProvider", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists cart to localStorage", async () => {
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    await userEvent.click(screen.getByText("add"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");

    const stored = localStorage.getItem("cart");
    expect(stored).toBeTruthy();
    expect(JSON.parse(stored ?? "[]")).toHaveLength(1);
  });
});

