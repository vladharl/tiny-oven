import { PRODUCTS } from "./products.js";
import { searchProducts, sortProducts } from "./catalog.js";
import { addToCart, cartCount, cartTotal, removeFromCart } from "./cart.js";
import { cartLabel, formatPrice } from "./format.js";

const $ = (selector) => document.querySelector(selector);
let cart = [];

function drawProducts() {
  const shown = sortProducts(searchProducts(PRODUCTS, $("#search").value), $("#sort").value);
  $("#products").innerHTML = shown.map((product) => `
    <li class="product">
      <div class="art" style="background:${product.tint}" aria-hidden="true">${product.art}</div>
      <h3>${product.name}</h3>
      <p>${formatPrice(product.price)}</p>
      <button type="button" data-add="${product.id}" aria-label="Add ${product.name}">Add</button>
    </li>`).join("");
  $("#none").hidden = shown.length > 0;
}

function drawCart() {
  $("#cart-label").textContent = cartLabel(cartCount(cart));
  $("#lines").innerHTML = cart.map((line) => `
    <li>
      <span>${line.quantity} × ${line.name}</span>
      <span class="price">${formatPrice(line.price)} each</span>
      <button type="button" class="plain" data-remove="${line.id}" aria-label="Remove ${line.name}">Remove</button>
    </li>`).join("");
  $("#total").textContent = formatPrice(cartTotal(cart));
  $("#total-row").hidden = cart.length === 0;
}

$("#search").addEventListener("input", drawProducts);
$("#sort").addEventListener("change", drawProducts);
document.addEventListener("click", (event) => {
  const { add, remove } = event.target.dataset ?? {};
  if (add) cart = addToCart(cart, PRODUCTS.find((product) => product.id === add));
  if (remove) cart = removeFromCart(cart, remove);
  if (add || remove) drawCart();
});

drawProducts();
drawCart();
