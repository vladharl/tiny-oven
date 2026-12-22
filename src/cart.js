// The cart is a list of lines: { id, name, price, quantity }. Every function
// returns a new list.

export function addToCart(cart, product) {
  const line = cart.find((l) => l.id === product.id);
  if (line) return cart.map((l) => (l.id === product.id ? { ...l, quantity: l.quantity + 1 } : l));
  return [...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
}

export function removeFromCart(cart, id) {
  return cart.filter((line) => line.id === id);
}

export function cartCount(cart) {
  return cart.reduce((count, line) => count + line.quantity, 0);
}

export function cartTotal(cart) {
  return cart.reduce((total, line) => total + line.price * line.quantity, 0);
}
