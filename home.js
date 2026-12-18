// Home page: heart buttons + newsletter

// When the page opens, fill the hearts of products that are already in the wishlist
const savedList = getWishlist();
for (let i = 0; i < perfumes.length; i++) {
  const heart = document.getElementById("heart" + i);
  if (heart && savedList.indexOf(i) !== -1) {
    heart.textContent = "♥";
  }
}

function clickHeart(id) {
  const added = toggleWishlist(id);
  document.getElementById("heart" + id).textContent = added ? "♥" : "♡";
}

function subscribe() {
  const email = document.getElementById("newsEmail").value;
  const msg = document.getElementById("newsMessage");

  if (email.indexOf("@") === -1) {
    msg.className = "message";
    msg.textContent = "Please enter a valid email.";
  } else {
    msg.className = "message success";
    msg.textContent = "Thank you! You are on the Lumière list.";
    document.getElementById("newsEmail").value = "";
  }
}
