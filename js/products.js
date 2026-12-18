// Products page: show products + category + search + sort

let category = "all";
let searchWord = "";
let sortOrder = "";

// If we came from the home page collections (products.html?cat=men), use that category
const params = new URLSearchParams(window.location.search);
if (params.get("cat")) {
  category = params.get("cat");
}

function showProducts() {
  // 1) Pick the products that match the category and the search word
  let list = [];
  for (let i = 0; i < perfumes.length; i++) {
    const p = perfumes[i];
    const categoryOk = category === "all" || p.category === category;
    const searchOk = p.name.toLowerCase().includes(searchWord.toLowerCase());

    if (categoryOk && searchOk) {
      list.push(p);
    }
  }

  // 2) Sort by price
  if (sortOrder === "low") {
    list.sort(function (a, b) { return a.price - b.price; });
  }
  if (sortOrder === "high") {
    list.sort(function (a, b) { return b.price - a.price; });
  }

  // 3) Build the cards
  let html = "";
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    html += "<div class='card'>";
    html += "<img src='" + p.image + "' alt='" + p.name + "'>";
    html += "<h3>" + p.name + "</h3>";
    html += "<p>" + p.category + " fragrance</p>";
    html += "<p class='price'>EGP " + p.price + "</p>";
    html += "<a class='btn' href='product.html?id=" + p.id + "'>View details</a>";
    html += "</div>";
  }

  if (list.length === 0) {
    html = "<p>No perfumes found.</p>";
  }

  document.getElementById("productList").innerHTML = html;
}

function setCategory(name) {
  category = name;
  showProducts();
}

function searchPerfume(word) {
  searchWord = word;
  showProducts();
}

function sortPerfumes(order) {
  sortOrder = order;
  showProducts();
}

showProducts();
