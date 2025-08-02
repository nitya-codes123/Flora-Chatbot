let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  alert(`${name} added to cart!`);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const totalDisplay = document.getElementById('total');
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - Rs. ${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  totalDisplay.textContent = `Total: Rs. ${total}`;

  // Show Checkout Button if cart is not empty
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.style.display = cart.length > 0 ? 'block' : 'none';
  }
}

function toggleCart() {
  const modal = document.getElementById('cart-modal');
  const form = document.getElementById('order-form');
  modal.style.display = modal.style.display === 'none' ? 'block' : 'none';
  if (form) {
    form.style.display = 'none'; // Hide form when toggling cart
  }
}

function checkout() {
  const form = document.getElementById('order-form');
  if (form) {
    form.style.display = 'block';
  }
}

function submitOrder(event) {
  event.preventDefault(); // Prevent form from reloading page

  const name = document.getElementById("customerName").value;
  const email = document.getElementById("customerEmail").value;
  const phone = document.getElementById("customerPhone").value;

  if (!name || !email || !phone) {
    alert("Please fill in all customer details.");
    return;
  }

  alert("Thank you🥰 For your Shopping here, " + name + "! Your order has been received.\nWe’ll contact you soon at " + email + " or " + phone);

  // Clear everything
  cart = [];
  updateCart();
  document.getElementById("order-form").reset();
  document.getElementById("order-form").style.display = "none";
  toggleCart();
}

function filterCategory(category) {
  const products = document.querySelectorAll('.product');
  products.forEach(product => {
    const match = product.getAttribute('data-category') === category;
    product.style.display = match || category === '' ? 'block' : 'none';
  });
}

function chooseCity(select) {
  const city = select.value;
  if (city) alert(`You selected: ${city}`);
}

document.getElementById('search-bar').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  const products = document.querySelectorAll('.product');

  products.forEach(product => {
    const name = product.querySelector('h3').textContent.toLowerCase();
    product.style.display = name.includes(query) ? 'block' : 'none';
  });
});
