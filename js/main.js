/**
 * Main JavaScript file for ShopEase e-commerce site
 * Handles theme switching, mobile navigation, cart functionality, and other UI interactions
 */

// DOM Elements
const themeToggle = document.getElementById("theme-toggle");
const mobileThemeToggle = document.getElementById("mobile-theme-toggle");
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");
const closeIcon = document.getElementById("close-icon");
const cartCount = document.getElementById("cart-count");

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeTheme();
  initializeMobileMenu();
  initializeCartFunctionality();
  initializeSmoothScrolling();
  initializeFormHandling();
});

/**
 * Theme Management
 * Handles dark/light mode switching with localStorage persistence
 */
function initializeTheme() {
  // Check for saved theme preference or default to light mode
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // Theme toggle event listeners
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (mobileThemeToggle) {
    mobileThemeToggle.addEventListener("click", toggleTheme);
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark");

  if (isDark) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }

  // Add animation class for smooth transition
  document.body.style.transition = "background-color 0.3s, color 0.3s";
  setTimeout(() => {
    document.body.style.transition = "";
  }, 300);
}

/**
 * Mobile Navigation
 * Handles mobile menu toggle and overlay functionality
 */
function initializeMobileMenu() {
  if (mobileMenuButton) {
    mobileMenuButton.addEventListener("click", openMobileMenu);
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", closeMobileMenu);
  }

  // Close menu when clicking outside
  if (mobileMenu) {
    mobileMenu.addEventListener("click", function (e) {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  // Close menu on escape key
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      !mobileMenu.classList.contains("translate-x-full")
    ) {
      closeMobileMenu();
    }
  });
}

function openMobileMenu() {
  if (mobileMenu) {
    mobileMenu.classList.remove("translate-x-full");
    document.body.style.overflow = "hidden"; // Prevent scrolling

    // Toggle icons
    if (menuIcon && closeIcon) {
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    }
  }
}

function closeMobileMenu() {
  if (mobileMenu) {
    mobileMenu.classList.add("translate-x-full");
    document.body.style.overflow = ""; // Restore scrolling

    // Toggle icons
    if (menuIcon && closeIcon) {
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  }
}

/**
 * Cart Functionality
 * Handles adding items to cart and updating cart count
 */
function initializeCartFunctionality() {
  // Initialize cart from localStorage or empty array
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount(cart.length);

  // Add event listeners to all "Add to Cart" buttons
  const addToCartButtons = document.querySelectorAll(
    '[data-action="add-to-cart"]'
  );
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productId = this.getAttribute("data-product-id");
      addToCart(productId);
    });
  });

  // For buttons without data attributes (fallback)
  const genericAddToCartButtons = document.querySelectorAll(
    'button[class*="btn-primary"]:not([data-action])'
  );
  genericAddToCartButtons.forEach((button) => {
    if (button.textContent.includes("Add to Cart")) {
      button.addEventListener("click", function () {
        // Generate a random product ID for demo purposes
        const productId = "product-" + Math.random().toString(36).substr(2, 9);
        addToCart(productId);
      });
    }
  });
}

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if item already exists in cart
  const existingItemIndex = cart.findIndex((item) => item.id === productId);

  if (existingItemIndex > -1) {
    // Increase quantity if item exists
    cart[existingItemIndex].quantity += 1;
  } else {
    // Add new item to cart
    cart.push({
      id: productId,
      quantity: 1,
      addedAt: new Date().toISOString(),
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update cart count
  updateCartCount(cart.reduce((total, item) => total + item.quantity, 0));

  // Show success message
  showNotification("Item added to cart!", "success");
}

function updateCartCount(count) {
  if (cartCount) {
    cartCount.textContent = count;

    // Add animation when count changes
    cartCount.classList.add("animate-bounce-gentle");
    setTimeout(() => {
      cartCount.classList.remove("animate-bounce-gentle");
    }, 1000);
  }
}

/**
 * Smooth Scrolling
 * Enhanced smooth scrolling for anchor links
 */
function initializeSmoothScrolling() {
  // Handle all anchor links that start with #
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = 80; // Account for sticky header
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

/**
 * Form Handling
 * Handles newsletter subscription and other forms
 */
function initializeFormHandling() {
  // Newsletter form
  const newsletterForm = document.querySelector("form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();

      if (validateEmail(email)) {
        // Simulate successful subscription
        showNotification("Successfully subscribed to newsletter!", "success");
        emailInput.value = "";
      } else {
        showNotification("Please enter a valid email address.", "error");
      }
    });
  }
}

/**
 * Utility Functions
 */

// Email validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Notification system
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg max-w-sm transition-all duration-300 transform translate-x-full`;

  // Set color based on type
  switch (type) {
    case "success":
      notification.classList.add("bg-green-500", "text-white");
      break;
    case "error":
      notification.classList.add("bg-red-500", "text-white");
      break;
    case "warning":
      notification.classList.add("bg-yellow-500", "text-white");
      break;
    default:
      notification.classList.add("bg-blue-500", "text-white");
  }

  notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

  // Add to DOM
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.classList.remove("translate-x-full");
  }, 100);

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.add("translate-x-full");
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 300);
  }, 5000);
}

// Debounce function for performance optimization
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

// Lazy loading for images (if needed for large product catalogs)
function initializeLazyLoading() {
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          imageObserver.unobserve(img);
        }
      });
    });

    const lazyImages = document.querySelectorAll("img[data-src]");
    lazyImages.forEach((img) => imageObserver.observe(img));
  }
}

// Product filtering and sorting (for product pages)
function initializeProductFilters() {
  const sortSelect = document.getElementById("sort-select");
  const filterButtons = document.querySelectorAll("[data-filter]");

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      const sortValue = this.value;
      sortProducts(sortValue);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");
      filterProducts(filter);

      // Update active state
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

function sortProducts(sortBy) {
  // Implementation would depend on the product data structure
  console.log("Sorting products by:", sortBy);
}

function filterProducts(category) {
  // Implementation would depend on the product data structure
  console.log("Filtering products by:", category);
}

// Export functions for use in other files
window.ShopEase = {
  addToCart,
  updateCartCount,
  showNotification,
  toggleTheme,
  openMobileMenu,
  closeMobileMenu,
};
