// Product List
const products = [
  {id:1, title:"Wireless Bluetooth Headphones", link:"YOUR_AMAZON_LINK"},
  {id:2, title:"Smart Digital Alarm Clock", link:"YOUR_AMAZON_LINK"},
  {id:3, title:"Ergonomic Office Chair", link:"YOUR_AMAZON_LINK"},
  {id:4, title:"Portable USB Fan", link:"YOUR_AMAZON_LINK"},
  {id:5, title:"LED Desk Lamp", link:"YOUR_AMAZON_LINK"}
];

// Generate Description
function generateDesc(title) {
  return `The ${title} is designed to improve daily convenience and usability.
It offers reliable performance, practical design, and is suitable for everyday use.
Recommended for users looking for quality and value.`;
}

// Display products in grid
function displayProducts(containerId, excludeId = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  products.forEach(p => {
    if (excludeId && p.id == excludeId) return;
    const div = document.createElement('div');
    div.className = 'product';
    div.onclick = () => openProduct(p.id);
    div.innerHTML = `
      <img src="https://via.placeholder.com/400x300?text=${encodeURIComponent(p.title)}">
      <div class="product-info">
        <h3>${p.title}</h3>
        <p>${generateDesc(p.title)}</p>
      </div>`;
    container.appendChild(div);
  });
}

// Open Product
function openProduct(id) {
  localStorage.setItem('pid', id);
  window.location = 'product.html';
}

// Load product page
function loadProductPage() {
  const pid = localStorage.getItem('pid');
  if (!pid) return;
  const p = products.find(x => x.id == pid);
  if (!p) return;

  const pTitle = document.getElementById('pTitle');
  const pDesc = document.getElementById('pDesc');
  const pLink = document.getElementById('pLink');
  const pImage = document.getElementById('pImage');
  const otherProducts = document.getElementById('otherProducts');

  if (pTitle) pTitle.innerText = p.title;
  if (pDesc) pDesc.innerText = generateDesc(p.title);
  if (pLink) pLink.href = p.link;
  if (pImage) pImage.src = `https://via.placeholder.com/500x350?text=${encodeURIComponent(p.title)}`;
  if (otherProducts) displayProducts('otherProducts', p.id);
}

// Display grids on homepage/products
document.addEventListener('DOMContentLoaded', () => {
  displayProducts('productsGrid');
  loadProductPage();

  // Responsive Navbar
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navbar nav');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
});
