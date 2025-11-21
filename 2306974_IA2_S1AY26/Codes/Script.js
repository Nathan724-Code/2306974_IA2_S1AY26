/* ==============================
RUGBY STORE — SCRIPT.JS
============================== */

// ====== PRODUCT DATA ======
const PRODUCTS = [
{ id: 1, name: 'White Rugby Shorts', price: 7110 , image: '../Assests/CCC-Professional-Cotton-Short-White.jpg' },
{ id: 2, name: 'Black Rugby Shorts', price: 13430, image: '../Assests/Drill_Shorts_black_10_large.jpg' },
{ id: 3, name: 'Advantage Rugby Shorts Black', price: 5846, image: '../Assests/Advantage-Rugby-Short-Black-Front_8b1ee88a-fdcc-4d97-876d-406a8fbd8feb_large.jpg' },
{ id: 4, name: 'Harlequin Cotton Shorts navy white', price: 5846, image: '../Assests/-Classics-Harlequin-Cotton-Short-Navy-White-Detail_large.jpg' },
{ id: 5, name: 'Gilbert Kiwi Pro Rugby Shorts Black', price: 4582, image: '../Assests/Gilbert_KiwiProRugbyShorts-Black_01.jpg' },
{ id: 6, name: 'Uglies 5 Tactic Shorts Black', price: 2212, image: '../Assests/CCCUglies5TacticShortblack01_large.jpg' },
{ id: 7, name: 'Womens Canterbury Advantage Short 2.0', price: 7105.42, image: '../Assests/Q-A008696989-Y1_large.jpg' },
{ id: 8, name: 'Canterbury Fundamental 3 Harlequin Shorts', price: 6318.42, image: '../Assests/CCCFundamentalHarlequinShortgold01_large.jpg' },
{ id: 9, name: 'England International Jersey', price: 5528.42, image: '../Assests/eotr9-NOR-England-Front_77492a4d-bded-4427-ad4a-effb5e25566d_large.jpg' },
{ id: 10, name: 'USA International Jersey', price: 5528.42, image: '../Assests/k28tz-NOR-United-States-Front_62e4d5f1-5f4f-43bb-bcc5-dac3104934ce_large.jpg' },
{ id: 11, name: 'Argentina International Jersey', price:5528.42, image: '../Assests/NOR-Argentina-Front_.jpg'},
{ id: 12, name: 'New Zealand International Jersey', price: 5528.42, image: '../Assests/NOR-New-Zealand-Front_.jpg' },
{ id: 13, name: 'Classic All Blacks Long Sleeve Jersey', price: 12638.42, image: '../Assests/Classic-Long-Sleeve-Solid-Rugby-Jersey-black-front_large.jpg' },
{ id: 14, name: 'British & Irish Lions 2025 Jersey', price: 16588.42, image: '../Assests/-CCCBILPlayersJerseyred01_large.jpg' },
{ id: 15, name: 'England Women Home Replica Jersey', price: 1578.42, image: '../Assests/England-Women-Home-Replica-Jersey-White-Front_large.jpg' },
{ id: 16, name: 'Maori All Blacks Jersey', price: 22908.42, image: '../Assests/maori-all-blacks-rugby-home-jersey_large.jpg'},
{ id: 17, name: 'Gilbert Atom Macth Rugby Ball', price: 10268.42, image: '../Assests/greenrugbyball_large.jpg' },
{ id: 18, name: 'Gilbert Rebounder Training Rugby Ball', price: 5212, image: '../Assests/gilbertrebounder_large.jpg' },
{ id: 19, name: 'Gilbert Morgan Pass Development Weighted ball', price: 8672.42, image: '../Assests/gilbertmorganpassdeveloper_large.jpg' },
{ id: 20, name: 'Gilbert Large Ball Bag', price: 5212, image: '../Assests/gilbert-large-ball-bag-sturdy_large.jpg' },
{ id: 21, name: 'Gilbert Telesopic Rugby Kicking Tee', price: 3849.42, image: '../Assests/unnamed_4e599e84-84ac-41a8-b4f7-7623a144600d_large.jpg' },
{ id: 22, name: 'Rugby Bricks Kicking Tee', price: 3158.42, image: '../Assests/88pink1_large.jpg' },
{ id: 23, name: 'Adidas Adizero RS15 Ultimate SG - Core Black', price: 38708.42, image: '../Assests/IE3598-adidas-Adizero_RS15_Untimate_SG_black_010_large.jpg' },
{ id: 24, name: 'Caterbury Speed Falcon Elite SG - White', price: 38708.42, image: '../Assests/Q-B000187001-CCCSpeedFalconEliteSGwhite06_large.jpg' },
{ id: 25, name: 'Adidas Adizero RS15 Pro Sg - Lucid Red', price: 39498.42, image: '../Assests/IH2759-adidas_Adizero_RS15_Pro_SG_lucid_red_08_large.jpg' },
{ id: 26, name: 'Adidas Adizero RS15 Pro SG - Off White', price: 39498.42, image: '../Assests/JH8802-adidas_Adizero_RS15_Pro_SG_off_white_06x_8b74a64c-c488-49ec-91ce-9909781956ac_large.jpg' },
];

// ====== CART MANAGEMENT ======
function getCart() {
return JSON.parse(localStorage.getItem('rugbyCart') || '[]');
}

function saveCart(cart) {
localStorage.setItem('rugbyCart', JSON.stringify(cart));
updateCartBadge();
}

// ====== RENDER PRODUCTS TO PAGE ======
function renderProducts() {
const container = document.getElementById('product-list');
if (!container) return;

container.innerHTML = PRODUCTS.map(product => `     <div class="product-card">       <img src="${product.image}" alt="${product.name}" class="product-img">       <h3>${product.name}</h3>       <p>$${product.price.toFixed(2)}</p>       <button onclick="addToCart(${product.id})">Add to Cart</button>     </div>
  `).join('');
}

// ====== ADD ITEM TO CART ======
function addToCart(id) {
const cart = getCart();
const product = PRODUCTS.find(p => p.id === id);
const existing = cart.find(item => item.id === id);

if (existing) {
existing.qty += 1;
} else {
cart.push({ ...product, qty: 1 });
}

saveCart(cart);
alert(`${product.name} added to cart!`);
}

// ====== DISPLAY CART ITEMS ======
function renderCart() {
const container = document.getElementById('cart-container');
const totalEl = document.getElementById('cart-total');
const cart = getCart();

if (!container || !totalEl) return;

if (cart.length === 0) {
container.innerHTML = '<p>Your cart is empty.</p>';
totalEl.textContent = '$0.00';
return;
}

let total = 0;
container.innerHTML = cart.map(item => {
total += item.price * item.qty;
return `       <div class="cart-item">         <img src="${item.image}" alt="${item.name}" class="cart-img">         <div>           <h4>${item.name}</h4>           <p>$${item.price.toFixed(2)} × ${item.qty}</p>           <div class="cart-controls">             <button onclick="changeQty(${item.id}, -1)">−</button>             <button onclick="changeQty(${item.id}, 1)">+</button>             <button onclick="removeFromCart(${item.id})">Remove</button>           </div>         </div>       </div>
    `;
}).join('');

totalEl.textContent = `$${total.toFixed(2)}`;
}

// ====== CHECKOUT SUMMARY ======
function renderCheckout() {
const container = document.getElementById('checkout-summary');
if (!container) return;

const cart = getCart();
if (cart.length === 0) {
container.innerHTML = '<p>Your cart is empty.</p>';
return;
}

let total = 0;
container.innerHTML = `    <ul class="checkout-list">
      ${cart.map(item => {
        total += item.price * item.qty;
        return`<li>${item.name} × ${item.qty} — $${(item.price * item.qty).toFixed(2)}</li>`;
      }).join('')}     </ul>     <h3>Total: $${total.toFixed(2)}</h3>
  `;
}

// ====== CART ITEM CONTROLS ======
function changeQty(id, delta) {
const cart = getCart();
const item = cart.find(i => i.id === id);
if (!item) return;

item.qty += delta;
if (item.qty <= 0) {
removeFromCart(id);
} else {
saveCart(cart);
renderCart();
}
}

function removeFromCart(id) {
let cart = getCart();
cart = cart.filter(i => i.id !== id);
saveCart(cart);
renderCart();
}

// ====== CHECKOUT ======
function checkout() {
const cart = getCart();
if (cart.length === 0) {
alert('Your cart is empty.');
return;
}

localStorage.removeItem('rugbyCart');
updateCartBadge();
alert('Thank you for your purchase!');
renderCart();
}

// ====== UPDATE CART BADGE ======
function updateCartBadge() {
const badge = document.getElementById('cart-count');
const cart = getCart();
if (badge) badge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

// ====== INIT PAGE ======
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  renderCheckout();
  updateCartBadge();

  // ==== CLEAR CART BUTTON ====
  const clearBtn = document.getElementById('clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('rugbyCart');
        renderCart();
        updateCartBadge();
      }
    });
  }
});

