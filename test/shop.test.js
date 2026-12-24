import assert from "node:assert/strict";
import { test } from "node:test";
import { PRODUCTS } from "../src/products.js";
import { searchProducts, sortProducts } from "../src/catalog.js";
import { addToCart, cartCount, cartTotal, removeFromCart } from "../src/cart.js";
import { cartLabel, formatPrice } from "../src/format.js";

const [loaf, croissant] = PRODUCTS;

test("adds products, and the same one twice as one line", () => {
  const cart = addToCart(addToCart(addToCart([], loaf), croissant), loaf);
  assert.equal(cart.length, 2);
  assert.equal(cartCount(cart), 3);
});

test("adds up one of each", () => {
  assert.equal(cartTotal(addToCart(addToCart([], loaf), croissant)), loaf.price + croissant.price);
  assert.equal(cartTotal([]), 0);
});

test("removing from an empty cart does nothing", () => {
  assert.deepEqual(removeFromCart([], "bagel"), []);
});

test("search finds a name as written, and everything when empty", () => {
  assert.deepEqual(searchProducts(PRODUCTS, "Baguette").map((p) => p.id), ["baguette"]);
  assert.equal(searchProducts(PRODUCTS, "  ").length, PRODUCTS.length);
  assert.equal(searchProducts(PRODUCTS, "pizza").length, 0);
});

test("sorts by price and name without losing a product", () => {
  assert.equal(sortProducts(PRODUCTS, "price-high")[0].id, "cake");
  assert.equal(sortProducts(PRODUCTS, "name")[0].id, "baguette");
  assert.deepEqual(sortProducts(PRODUCTS, "").map((p) => p.id), PRODUCTS.map((p) => p.id));
  assert.equal(sortProducts(PRODUCTS, "price-low").length, PRODUCTS.length);
});

test("shows prices and the cart in words", () => {
  assert.equal(formatPrice(375), "$3.75");
  assert.equal(cartLabel(0), "Your cart is empty");
  assert.equal(cartLabel(3), "3 items in your cart");
});

test("search finds names regardless of case", () => {
  const products = [{ id: "baguette", name: "Baguette" }];
  assert.deepEqual(searchProducts(products, "baguette").map((p) => p.id), ["baguette"]);
});

test("sorts by price low to high correctly", () => {
  const products = [{ id: "a", name: "A", price: 20 }, { id: "b", name: "B", price: 10 }];
  const result = sortProducts(products, "price-low");
  assert.equal(result[0].id, "b");
});
