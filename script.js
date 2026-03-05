const categorySelect = document.getElementById('category');
const bedsheetSection = document.getElementById('bedsheet-section');
const shoeSection = document.getElementById('shoe-section');

categorySelect.addEventListener('change', () => {
  const value = categorySelect.value;

  if (value === 'all') {
    bedsheetSection.style.display = 'block';
    shoeSection.style.display = 'block';
  } else if (value === 'bedsheet') {
    bedsheetSection.style.display = 'block';
    shoeSection.style.display = 'none';
  } else if (value === 'shoe') {
    bedsheetSection.style.display = 'none';
    shoeSection.style.display = 'block';
  }
});

// Modal elements
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalOrder = document.getElementById("modalOrder");
const closeBtn = document.querySelector(".close");

// Select all product cards
const products = document.querySelectorAll(".product-card");

products.forEach(product => {
  const img = product.querySelector("img");
  const titleEl = product.querySelector("h3");
  const priceEl = product.querySelector("p");
  const orderLink = product.querySelector("a");

  // Add click listener to the image itself
  img.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent triggering parent clicks
    modal.style.display = "block";
    modalImg.src = img.src;
    modalTitle.innerText = titleEl ? titleEl.innerText : "Product";
    modalPrice.innerText = priceEl.innerText;
    modalOrder.href = orderLink.href;
  });
});

// Close modal when X is clicked
closeBtn.onclick = () => {
  modal.style.display = "none";
}

// Close when clicking outside modal content
window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
}
