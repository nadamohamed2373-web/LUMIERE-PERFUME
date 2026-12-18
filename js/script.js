// Shared code for ALL pages: navbar user name + wishlist helpers

// 1) Show the user's name in the navbar if somebody is signed in
const currentUser = localStorage.getItem("lumiereCurrentUser");
const userArea = document.getElementById("userArea");

if (currentUser && userArea) {
  userArea.innerHTML = "Hi, " + currentUser + " | <a href='#' onclick='signOut()'>Sign out</a>";
}

function signOut() {
  localStorage.removeItem("lumiereCurrentUser");
  window.location.href = "index.html";
}

// 2) Wishlist helpers (the wishlist is an array of product ids saved in localStorage)
function getWishlist() {
  return JSON.parse(localStorage.getItem("lumiereWishlist") || "[]");
}

// Adds the id if it is not in the wishlist, removes it if it is.
// Returns true when the product was added.
function toggleWishlist(id) {
  const list = getWishlist();
  const position = list.indexOf(id);

  if (position === -1) {
    list.push(id);
  } else {
    list.splice(position, 1);
  }

  localStorage.setItem("lumiereWishlist", JSON.stringify(list));
  return position === -1;
}

// 3) Cart helpers (used by the cart and checkout pages)
function getCart() {
  return JSON.parse(localStorage.getItem("lumiereCart") || "[]");
}

// Discount rate: 20% if the promo code LUMIERE20 was applied in the cart
function getDiscountRate() {
  if (localStorage.getItem("lumierePromo") === "LUMIERE20") {
    return 0.2;
  }
  return 0;
}

// Calculates subtotal, discount and total of the cart
function getTotals() {
  const cart = getCart();
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].quantity;
  }

  const discount = Math.round(subtotal * getDiscountRate());
  return { subtotal: subtotal, discount: discount, total: subtotal - discount };
}
