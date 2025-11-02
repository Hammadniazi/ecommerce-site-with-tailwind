/**
 * Products page specific JavaScript
 * Handles filtering, sorting, and view switching functionality
 */

document.addEventListener("DOMContentLoaded", function () {
  initializeProductFilters();
  initializeViewSwitcher();
});

/**
 * Product Filtering and Sorting
 */
function initializeProductFilters() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortSelect = document.getElementById("sort-select");
  const productsGrid = document.getElementById("products-grid");

  // Filter functionality
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      // Update active state
      filterButtons.forEach((btn) => {
        btn.classList.remove(
          "bg-primary-500",
          "text-white",
          "border-primary-500"
        );
        btn.classList.add("border-primary-500", "text-primary-500");
      });

      this.classList.remove("border-primary-500", "text-primary-500");
      this.classList.add("bg-primary-500", "text-white", "border-primary-500");

      // Filter products
      filterProducts(filter);
    });
  });

  // Sort functionality
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      const sortValue = this.value;
      sortProducts(sortValue);
    });
  }
}

function filterProducts(category) {
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    const productCategory = product.getAttribute("data-category");

    if (category === "all" || productCategory === category) {
      product.style.display = "block";
      product.classList.add("animate-fade-in");
    } else {
      product.style.display = "none";
      product.classList.remove("animate-fade-in");
    }
  });

  // Update results count
  updateResultsCount();
}

function sortProducts(sortBy) {
  const productsGrid = document.getElementById("products-grid");
  const products = Array.from(document.querySelectorAll(".product-card"));

  products.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return getPrice(a) - getPrice(b);
      case "price-high":
        return getPrice(b) - getPrice(a);
      case "rating":
        return getRating(b) - getRating(a);
      case "newest":
        // For demo purposes, we'll use a random sort
        return Math.random() - 0.5;
      default:
        // Featured - maintain original order
        return 0;
    }
  });

  // Re-append sorted products
  products.forEach((product) => {
    productsGrid.appendChild(product);
  });

  // Add animation to sorted products
  products.forEach((product, index) => {
    setTimeout(() => {
      product.classList.add("animate-slide-in");
    }, index * 50);
  });
}

function getPrice(productElement) {
  const priceText = productElement.querySelector(".font-bold").textContent;
  return parseFloat(priceText.replace("$", ""));
}

function getRating(productElement) {
  const stars = productElement.querySelectorAll(".fas.fa-star");
  return stars.length;
}

function updateResultsCount() {
  const visibleProducts = document.querySelectorAll(
    '.product-card[style*="block"], .product-card:not([style])'
  );
  const totalProducts = document.querySelectorAll(".product-card");

  // You could add a results counter here
  console.log(
    `Showing ${visibleProducts.length} of ${totalProducts.length} products`
  );
}

/**
 * View Switcher (Grid/List view)
 */
function initializeViewSwitcher() {
  const gridViewBtn = document.getElementById("grid-view");
  const listViewBtn = document.getElementById("list-view");
  const productsGrid = document.getElementById("products-grid");

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener("click", function () {
      setGridView();
      updateViewButtons("grid");
    });

    listViewBtn.addEventListener("click", function () {
      setListView();
      updateViewButtons("list");
    });
  }
}

function setGridView() {
  const productsGrid = document.getElementById("products-grid");
  productsGrid.className =
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";

  // Reset any list-specific styles
  const products = document.querySelectorAll(".product-card");
  products.forEach((product) => {
    product.classList.remove("flex", "flex-row");
    product.classList.add("flex-col");
  });
}

function setListView() {
  const productsGrid = document.getElementById("products-grid");
  productsGrid.className = "space-y-4";

  // Apply list-specific styles
  const products = document.querySelectorAll(".product-card");
  products.forEach((product) => {
    product.classList.add("flex", "flex-row");
    product.classList.remove("flex-col");

    // Adjust image and content layout for list view
    const img = product.querySelector("img");
    const content = product.querySelector(".p-4");

    if (img && content) {
      img.parentElement.classList.add("w-48", "flex-shrink-0");
      content.classList.add("flex-1");
    }
  });
}

function updateViewButtons(activeView) {
  const gridViewBtn = document.getElementById("grid-view");
  const listViewBtn = document.getElementById("list-view");

  // Reset both buttons
  [gridViewBtn, listViewBtn].forEach((btn) => {
    btn.classList.remove("text-primary-500", "border-primary-500");
    btn.classList.add("text-neutral-400", "border-neutral-300");
  });

  // Highlight active button
  if (activeView === "grid") {
    gridViewBtn.classList.remove("text-neutral-400", "border-neutral-300");
    gridViewBtn.classList.add("text-primary-500", "border-primary-500");
  } else {
    listViewBtn.classList.remove("text-neutral-400", "border-neutral-300");
    listViewBtn.classList.add("text-primary-500", "border-primary-500");
  }
}

/**
 * Advanced filtering (can be extended)
 */
function initializePriceFilter() {
  // Implementation for price range slider
  const priceRange = document.getElementById("price-range");
  if (priceRange) {
    priceRange.addEventListener("input", function () {
      const maxPrice = this.value;
      filterByPrice(maxPrice);
    });
  }
}

function filterByPrice(maxPrice) {
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    const price = getPrice(product);

    if (price <= maxPrice) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

/**
 * Search functionality
 */
function initializeProductSearch() {
  const searchInput = document.getElementById("product-search");
  if (searchInput) {
    searchInput.addEventListener(
      "input",
      debounce(function () {
        const searchTerm = this.value.toLowerCase();
        searchProducts(searchTerm);
      }, 300)
    );
  }
}

function searchProducts(searchTerm) {
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    const title = product.querySelector("h3").textContent.toLowerCase();
    const description = product.querySelector("p").textContent.toLowerCase();

    if (title.includes(searchTerm) || description.includes(searchTerm)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

// Utility function from main.js
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}
