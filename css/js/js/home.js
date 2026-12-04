document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS
    .filter(p => p.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const categoryClass = cat.toLowerCase().replace("é", "e");
    return `
      <a class="category category-${categoryClass}" href="shop.html?category=${encodeURIComponent(cat)}">
        <span class="category-mark" aria-hidden="true">${cat.charAt(0)}</span>
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} wines</span>
      </a>
    `;
  }).join("");
});