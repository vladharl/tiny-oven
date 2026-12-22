// Text the shop shows.

export function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function cartLabel(count) {
  if (count === 0) return "Your cart is empty";
  return `${count} items in your cart`;
}
