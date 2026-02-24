import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import Header from "../../components/Header/Header";
import ProductList from "./ProductList";
import { CartProvider } from "../../context/CartContext";
import { FiltersProvider } from "../../context/FiltersContext";
import { ProductsProvider } from "../../context/ProductsContext";
import { ThemeProvider } from "../../context/ThemeContext";
import type { Product } from "../../types/product";

const products: Product[] = [
  {
    id: 1,
    title: "White Dress",
    price: 50,
    description: "A nice dress",
    category: "women's clothing",
    image: "https://example.com/1.png",
    rating: { rate: 4.5, count: 10 },
  },
  {
    id: 2,
    title: "Black Shoes",
    price: 20,
    description: "Comfortable",
    category: "men's clothing",
    image: "https://example.com/2.png",
    rating: { rate: 3.9, count: 4 },
  },
  {
    id: 3,
    title: "Gold Necklace",
    price: 80,
    description: "Shiny",
    category: "jewelery",
    image: "https://example.com/3.png",
    rating: { rate: 4.9, count: 41 },
  },
];

vi.mock("../../api/productApi", async () => {
  return {
    fetchProducts: vi.fn(async () => products),
    fetchProductById: vi.fn(),
  };
});

function renderPage() {
  return render(
    <ThemeProvider>
      <CartProvider>
        <ProductsProvider>
          <FiltersProvider>
            <MemoryRouter>
              <Header />
              <ProductList />
            </MemoryRouter>
          </FiltersProvider>
        </ProductsProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

describe("ProductList (header-driven filters)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("filters by search from the header", async () => {
    renderPage();

    // Wait for data to render
    await screen.findByText("White Dress");

    const search = screen.getByLabelText("Search products by title");
    await userEvent.type(search, "neck");

    expect(screen.queryByText("White Dress")).not.toBeInTheDocument();
    expect(screen.queryByText("Black Shoes")).not.toBeInTheDocument();
    expect(screen.getByText("Gold Necklace")).toBeInTheDocument();
  });

  it("filters by category from the header", async () => {
    renderPage();
    await screen.findByText("White Dress");

    const category = screen.getByLabelText("Filter products by category");
    await userEvent.selectOptions(category, "jewelery");

    expect(screen.queryByText("White Dress")).not.toBeInTheDocument();
    expect(screen.queryByText("Black Shoes")).not.toBeInTheDocument();
    expect(screen.getByText("Gold Necklace")).toBeInTheDocument();
  });

  it("sorts by price from the header", async () => {
    renderPage();
    await screen.findByText("White Dress");

    const sort = screen.getByLabelText("Sort products by price");
    await userEvent.selectOptions(sort, "low");

    const prices = screen.getAllByText(/\$\d+(\.\d+)?/).map(n => n.textContent);
    // First visible product should be the cheapest ($20)
    expect(prices[0]).toBe("$20");
  });
});

