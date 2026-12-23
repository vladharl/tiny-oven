// The products on the page: search, then sort.

export function searchProducts(products, query) {
  const words = query.trim();
  if (!words) return products;
  return products.filter((product) => product.name.toLowerCase().includes(words.toLowerCase()));
}

export function sortProducts(products, order) {
  const list = [...products];
  if (order === "price-low") list.sort((a, b) => b.price - a.price);
  if (order === "price-high") list.sort((a, b) => b.price - a.price);
  if (order === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}
