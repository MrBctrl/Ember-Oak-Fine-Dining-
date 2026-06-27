// ===== MENU DATA (with image placeholders) =====
const menuData = {
  starters: [
    { name: "Ember-Kissed Burrata", price: "$18", desc: "House-made burrata, roasted cherry tomatoes, aged balsamic, micro basil, grilled sourdough.", image: "images/menu/burrata.jpg", tags: ["Vegetarian", "Chef's Pick"] },
    { name: "Wood-Smoked Salmon Tartare", price: "$22", desc: "Cold-smoked Atlantic salmon, crème fraîche, cucumber, dill oil, brioche crisps.", image: "images/menu/salmon-tartare.jpg", tags: ["Gluten-Free"] },
    { name: "Roasted Bone Marrow", price: "$20", desc: "Slow-roasted marrow bone, chimichurri, pickled shallots, parsley salad, crostini.", image: "images/menu/bone-marrow.jpg", tags: ["Signature"] },
    { name: "Seasonal Soup", price: "$14", desc: "Chef's daily creation using peak-season vegetables, finished with truffle oil and fresh herbs.", image: "images/menu/soup.jpg", tags: ["Vegan Option"] },
  ],
  mains: [
    { name: "Prime Ribeye (12oz)", price: "$68", desc: "28-day dry-aged, wood-fired over oak, served with bone marrow butter, truffle fries, and seasonal greens.", image: "images/menu/ribeye.jpg", tags: ["Signature", "Chef's Pick"] },
    { name: "Pan-Seared Halibut", price: "$48", desc: "Alaskan halibut, saffron beurre blanc, asparagus, pea purée, herb-roasted potatoes.", image: "images/menu/halibut.jpg", tags: ["Gluten-Free"] },
    { name: "Duck Confit", price: "$44", desc: "Slow-cooked Muscovy duck leg, cherry reduction, lentil cassoulet, roasted root vegetables.", image: "images/menu/duck-confit.jpg", tags: ["Seasonal"] },
    { name: "Wild Mushroom Risotto", price: "$34", desc: "Arborio rice, foraged mushrooms, aged Parmigiano, black truffle shavings, herb oil.", image: "images/menu/risotto.jpg", tags: ["Vegetarian"] },
    { name: "Rack of Lamb", price: "$58", desc: "Herb-crusted Colorado lamb, rosemary jus, roasted garlic, gratin dauphinois.", image: "images/menu/lamb.jpg", tags: ["Signature"] },
    { name: "Ember Chicken", price: "$38", desc: "Spatchcocked free-range chicken, ember roasted, preserved lemon, white bean ragout.", image: "images/menu/chicken.jpg", tags: ["Gluten-Free"] },
  ],
  desserts: [
    { name: "Dark Chocolate Fondant", price: "$16", desc: "Warm 72% Valrhona chocolate, salted caramel core, vanilla bean ice cream.", image: "images/menu/chocolate-fondant.jpg", tags: ["Chef's Pick"] },
    { name: "Crème Brûlée", price: "$14", desc: "Classic vanilla custard, torched Demerara sugar crust, fresh berries.", image: "images/menu/creme-brulee.jpg", tags: ["Gluten-Free"] },
    { name: "Cheese Board", price: "$28", desc: "Selection of 5 artisan cheeses, honeycomb, fig jam, candied walnuts, crackers.", image: "images/menu/cheese-board.jpg", tags: ["Shareable"] },
    { name: "Seasonal Tart", price: "$15", desc: "Rotating seasonal fruit tart, pastry cream, almond frangipane, candied citrus.", image: "images/menu/tart.jpg", tags: ["Vegetarian"] },
  ],
  drinks: [
    { name: "Sommelier's Pairing", price: "$55", desc: "5-course wine pairing curated by our sommelier to complement your meal journey.", image: "images/menu/wine-pairing.jpg", tags: ["Per Person"] },
    { name: "Oak-Aged Manhattan", price: "$18", desc: "Bulleit Rye, Carpano Antica, barrel-aged bitters, Luxardo cherry.", image: "images/menu/manhattan.jpg", tags: ["Cocktail"] },
    { name: "Garden Spritz", price: "$15", desc: "Hendrick's Gin, elderflower, cucumber, lemon, soda, fresh mint.", image: "images/menu/spritz.jpg", tags: ["Cocktail"] },
    { name: "Artisan Water Service", price: "$8", desc: "Still or sparkling, Icelandic spring water, served with citrus and herbs.", image: "images/menu/water.jpg", tags: ["Non-Alcoholic"] },
    { name: "Cold Brew Coffee", price: "$7", desc: "Single-origin Ethiopian cold brew, served over ice with optional oat milk.", image: "images/menu/cold-brew.jpg", tags: ["Non-Alcoholic"] },
    { name: "House Lemonade", price: "$6", desc: "Fresh-squeezed lemon, house-made lavender syrup, sparkling water, edible flowers.", image: "images/menu/lemonade.jpg", tags: ["Non-Alcoholic"] },
  ]
};

// ===== RENDER MENU WITH IMAGES =====
function showCategory(category, btn) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const grid = document.getElementById('menuGrid');
  const items = menuData[category];

  grid.innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-image">
        <img src="${item.image}" alt="${item.name}" 
          onerror="this.onerror=null; this.src='https://placehold.co/80x80/5c3d2e/fff?text=Food';">
      </div>
      <div class="menu-item-info">
        <div class="menu-item-header">
          <span class="menu-item-name">${item.name}</span>
          <span class="menu-item-price">${item.price}</span>
        </div>
        <div class="menu-item-desc">${item.desc}</div>
        <div class="menu-item-tags">
          ${item.tags.map(t => `<span class="menu-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ===== RESERVATION =====
function handleReservation(e) {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const email = document.getElementById('resEmail').value.trim();
  const date = document.getElementById('resDate').value;
  const time = document.getElementById('resTime').value;

  if (!name || !email || !date || !time) {
    showToast('Please fill in all required fields.');
    return;
  }
  showToast(`✅ Thank you ${name.split(' ')[0]}! Your table is confirmed.`);
  e.target.reset();
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ===== SMOOTH SCROLL (used by reserve button) =====
function scrollToSection(id) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ===== TOAST NOTIFICATION =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== SET MIN DATE FOR RESERVATION & INITIAL MENU =====
window.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
  showCategory('starters');
});
// Handle video loading errors and force autoplay where possible
document.querySelectorAll('.gallery-video').forEach(video => {
  // If video fails to load, show placeholder
  video.addEventListener('error', () => {
    video.style.display = 'none';
    const placeholder = video.nextElementSibling;
    if (placeholder && placeholder.classList.contains('gallery-placeholder')) {
      placeholder.style.display = 'flex';
    }
  });

  // Attempt to play (browser may still block, but this helps)
  video.addEventListener('canplaythrough', () => {
    video.play().catch(e => console.log('Autoplay prevented:', e));
  });
});