// A considered selection of wines from independent growers.
const PRODUCTS = [
  { id: 1, name: "Les Roches", category: "Red", region: "Burgundy, France · 2021", price: 98, featured: true, image: "picss/download.jpg", description: "Pinot Noir with wild cherry, fine spice and a long, graceful finish." },
  { id: 2, name: "Clos de l’Aube", category: "White", region: "Loire Valley, France · 2022", price: 72, featured: true, image: "picss/Les%20Arums%20de%20Lagrange%20_%20Bordeaux%20Blanc%202023.jpg", description: "Bright Chenin Blanc, orchard fruit and a mineral edge. A natural at the table." },
  { id: 3, name: "La Petite Côte", category: "Rosé", region: "Provence, France · 2023", price: 64, featured: true, image: "picss/wine%20%F0%9F%8D%B7.jpg", description: "Pale, dry and quietly complex, with wild strawberry and a soft herbal note." },
  { id: 4, name: "Fleur de Nuit", category: "Sparkling", region: "Champagne, France · NV", price: 128, featured: true, image: "picss/Age%20appears%20best%20in%20four%20things_%20old%20wood%20to%20burn,%20old%20wine%20to%20drink,%20old%20friends%20to%20trust%20and%20old%20authors%20to%20read_%E2%80%9D%20%E2%80%95%20Francis%20Bacon%20%F0%9F%8D%B7%F0%9F%92%AF.jpg", description: "Elegant, fine-bubbled Chardonnay with citrus, toasted almond and poise." },
  { id: 5, name: "Terre Rouge", category: "Red", region: "Rhône Valley, France · 2020", price: 86, featured: false, image: "picss/Molecular%20Filtration_%20The%20Invisible%20Hand%20Reshaping___.jpg", description: "A generous Syrah, all blackberry, pepper and warmth from old-vine fruit." },
  { id: 6, name: "Campo Alto", category: "Red", region: "Tuscany, Italy · 2019", price: 115, featured: false, image: "picss/download%20%282%29.jpg", description: "Sangiovese with ripe cherry, savoury earth and a beautifully fine frame." },
  { id: 7, name: "Les Silex", category: "White", region: "Loire Valley, France · 2022", price: 105, featured: false, image: "picss/download%20%281%29.jpg", description: "A quietly expressive Sauvignon Blanc, with citrus blossom and flint." },
  { id: 8, name: "Alto Mare", category: "White", region: "Sicily, Italy · 2021", price: 78, featured: false, image: "picss/alto-mare.jpg", description: "A textural island white with white peach, wild herbs and a sea-breeze finish." },
  { id: 9, name: "Rose des Pins", category: "Rosé", region: "Provence, France · 2022", price: 82, featured: false, image: "picss/rose-wine-ice.jpg", description: "Grenache and Cinsault, soft red berries and the faintest hint of sea salt." },
  { id: 10, name: "Soleil Couchant", category: "Rosé", region: "Loire Valley, France · 2023", price: 58, featured: false, image: "picss/rose-wine-sunny.jpg", description: "Fresh, easy-going Cabernet Franc rosé with raspberry and a little lift." },
  { id: 11, name: "Maison des Bulles", category: "Sparkling", region: "Burgundy, France · NV", price: 94, featured: false, image: "picss/maison-des-bulles.jpg", description: "Traditional-method Crémant with orchard fruit, fresh pastry and delicate fizz." },
  { id: 12, name: "L’Étoile", category: "Sparkling", region: "Champagne, France · NV", price: 185, featured: false, image: "picss/letoile.jpg", description: "A poised, cellar-aged blend: ripe citrus, brioche and beautifully fine bubbles." }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name} wine" loading="lazy">`;
  }

  const tones = { Red: "#632c35", White: "#9b947d", "Rosé": "#895560", Sparkling: "#84734c" };
  return `
    <div class="wine-placeholder" style="--bottle-tone:${tones[p.category]}" role="img" aria-label="${p.category} wine illustration">
      <span class="bottle-shape">
        <span class="bottle-neck"><span class="bottle-cap"></span></span>
        <span class="bottle-body"><span class="bottle-label"><strong>SL</strong><small>ESTATE<br>SELECTION</small></span></span>
      </span>
    </div>
  `;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}<span class="wine-tag">${p.category}</span></div>
      <div class="card-body">
        <p class="card-cat">${p.region}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}" aria-label="Add ${p.name} to cellar">Add to cellar <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>
  `;
}
