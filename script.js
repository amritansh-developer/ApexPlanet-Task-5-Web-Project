let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image) {
  let existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart!");
}


function updateCartCount() {
  let cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}


function loadCart() {
  let container = document.getElementById("cart-container");
  if (!container) return;
  container.innerHTML = "";
  let total = 0;
  if (cart.length === 0) {
    container.innerHTML = "<h3>Your cart is empty</h3>";
    document.getElementById("total").textContent = "0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    let cartItem = `
      <div class="cart-item"> 
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-info">       
                <h3>${item.name}</h3>    
                <p>₹${item.price}</p>
                <div class="qty">
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
                <button class="remove" onclick="removeItem(${index})">
                    Remove
                </button>        
            </div>       
        </div>        
        `;
    container.innerHTML += cartItem;
  });
  document.getElementById("total").textContent = total;
}

function changeQty(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadCart();
});