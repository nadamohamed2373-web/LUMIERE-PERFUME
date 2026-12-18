// Product details page

// 1) Find the product using the id in the link (product.html?id=2)
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const product = perfumes[id];

if (product) {
  document.getElementById("productImage").src = product.image;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productCategory").textContent = product.category + " fragrance";
  document.getElementById("productPrice").textContent = "EGP " + product.price;
  document.getElementById("productDescription").textContent = product.description;
  document.getElementById("productNotes").textContent = product.notes;
  updateWishlistButton();
} else {
  document.getElementById("details").innerHTML = "<h2>Product not found!</h2>";
}

// 2) Wishlist button
function updateWishlistButton() {
  const button = document.getElementById("wishlistButton");
  if (getWishlist().indexOf(id) === -1) {
    button.textContent = "♡ Add to wishlist";
  } else {
    button.textContent = "♥ Remove from wishlist";
  }
}

function clickWishlist() {
  const added = toggleWishlist(id);
  const msg = document.getElementById("message");
  msg.className = "message success";
  msg.textContent = added ? "Added to wishlist." : "Removed from wishlist.";
  updateWishlistButton();
}

// 3) Add to cart (the cart is an array saved in localStorage)
function addToCart() {
  const quantity = Number(document.getElementById("quantity").value);
  const msg = document.getElementById("message");

  if (quantity < 1 || quantity > 10) {
    msg.className = "message";
    msg.textContent = "Please choose a quantity between 1 and 10.";
    return;
  }

  const cart = JSON.parse(localStorage.getItem("lumiereCart") || "[]");

  // If the product is already in the cart, only increase its quantity
  let found = false;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].quantity += quantity;
      found = true;
    }
  }

  if (!found) {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: quantity });
  }

  localStorage.setItem("lumiereCart", JSON.stringify(cart));
  msg.className = "message success";
  msg.textContent = "Added to cart!";
}
