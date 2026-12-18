// Checkout page: show total, validate the form, save the order

const cart = getCart();

if (cart.length === 0) {
  // Nothing to buy: hide the form
  document.getElementById("checkoutForm").style.display = "none";
  document.getElementById("emptyMessage").style.display = "block";
} else {
  document.getElementById("checkoutTotal").innerHTML = "<h3>Total: EGP " + getTotals().total + "</h3>";
}

function placeOrder() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const payment = document.getElementById("payment").value;
  const msg = document.getElementById("message");
  msg.className = "message";

  if (name.length < 3) {
    msg.textContent = "Please enter your full name.";
    return;
  }
  if (phone.length !== 11 || isNaN(phone)) {
    msg.textContent = "Phone number must be 11 digits.";
    return;
  }
  if (address.length < 10) {
    msg.textContent = "Please enter your full address.";
    return;
  }

  // Save the order (an object) so the confirmation page can show it
  const order = {
    orderNumber: "LUM-" + Math.floor(Math.random() * 90000 + 10000),
    name: name,
    email: email,
    phone: phone,
    address: address,
    payment: payment,
    total: getTotals().total
  };
  localStorage.setItem("lumiereLastOrder", JSON.stringify(order));

  // Empty the cart and the promo code, then go to the confirmation page
  localStorage.removeItem("lumiereCart");
  localStorage.removeItem("lumierePromo");
  window.location.href = "order_confirmation.html";
}
