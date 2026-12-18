// Wishlist page

function showWishlist() {
  const list = getWishlist();
  let html = "";

  for (let i = 0; i < list.length; i++) {
    const p = perfumes[list[i]];
    html += "<div class='card'>";
    html += "<img src='" + p.image + "' alt='" + p.name + "'>";
    html += "<h3>" + p.name + "</h3>";
    html += "<p class='price'>EGP " + p.price + "</p>";
    html += "<a class='btn' href='product.html?id=" + p.id + "'>View details</a>";
    html += "<button class='btn btn-outline' onclick='removeFromWishlist(" + p.id + ")'>Remove</button>";
    html += "</div>";
  }

  if (list.length === 0) {
    html = "<h3>Your wishlist is empty!</h3><a class='btn' href='products.html'>Explore products</a>";
  }

  document.getElementById("wishlistList").innerHTML = html;
}

function removeFromWishlist(id) {
  toggleWishlist(id);
  showWishlist();
}

showWishlist();
