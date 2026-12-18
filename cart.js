// Cart page: show items, change quantity, remove items, promo code, total

function showCart() {
  const cart = getCart();

  // Empty cart
  if (cart.length === 0) {
    document.getElementById("cartItems").innerHTML = "<h3>Your cart is empty.</h3>";
    document.getElementById("cartSummary").innerHTML = "";
    document.getElementById("promoBox").style.display = "none";
    document.getElementById("checkoutBtn").style.display = "none";
    return;
  }

  // Build the table of products
  let html = "<table><thead><tr><th></th><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th></th></tr></thead><tbody>";

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    html += "<tr>";
    html += "<td><img src='" + perfumes[item.id].image + "' alt='" + item.name + "' width='60'></td>";
    html += "<td>" + item.name + "</td>";
    html += "<td>EGP " + item.price + "</td>";
    html += "<td><button class='heart' onclick='changeQuantity(" + i + ", -1)'>-</button> " + item.quantity +
            " <button class='heart' onclick='changeQuantity(" + i + ", 1)'>+</button></td>";
    html += "<td>EGP " + (item.price * item.quantity) + "</td>";
    html += "<td><button class='btn btn-outline' onclick='removeItem(" + i + ")'>Remove</button></td>";
    html += "</tr>";
  }
  html += "</tbody></table>";
  document.getElementById("cartItems").innerHTML = html;

  // Summary: subtotal, discount, total
  const totals = getTotals();
  let summary = "<p>Subtotal: EGP " + totals.subtotal + "</p>";
  if (totals.discount > 0) {
    summary += "<p>Discount (LUMIERE20): - EGP " + totals.discount + "</p>";
  }
  summary += "<h3>Total: EGP " + totals.total + "</h3>";
  document.getElementById("cartSummary").innerHTML = summary;
}

// change = +1 or -1 (quantity stays between 1 and 10)
function changeQuantity(index, change) {
  const cart = getCart();
  const newQuantity = cart[index].quantity + change;

  if (newQuantity >= 1 && newQuantity <= 10) {
    cart[index].quantity = newQuantity;
    localStorage.setItem("lumiereCart", JSON.stringify(cart));
    showCart();
  }
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem("lumiereCart", JSON.stringify(cart));
  showCart();
}

function applyPromo() {
  const code = document.getElementById("promoCode").value.trim().toUpperCase();
  const msg = document.getElementById("promoMessage");

  if (code === "LUMIERE20") {
    localStorage.setItem("lumierePromo", "LUMIERE20");
    msg.className = "message success";
    msg.textContent = "Code applied: 20% off!";
    showCart();
  } else {
    msg.className = "message";
    msg.textContent = "This code is not valid.";
  }
}

showCart();
