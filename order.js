// Order confirmation page: show the last order

const order = JSON.parse(localStorage.getItem("lumiereLastOrder"));

if (order) {
  document.getElementById("orderNumber").textContent = order.orderNumber;
  document.getElementById("customerName").textContent = order.name;
  document.getElementById("customerEmail").textContent = order.email;
  document.getElementById("customerAddress").textContent = order.address;
  document.getElementById("paymentMethod").textContent = order.payment;
  document.getElementById("orderTotal").textContent = "EGP " + order.total;
} else {
  document.getElementById("orderDetails").innerHTML = "<p>No recent order found.</p>";
}
