/**
 * Product detail page specific JavaScript
 * Handles image gallery, size/color selection, quantity controls, and tabs
 */

document.addEventListener("DOMContentLoaded", function () {
  initializeImageGallery();
  initializeProductOptions();
  initializeQuantityControls();
  initializeProductTabs();
  initializeAddToCart();
});

/**
 * Image Gallery Functionality
 */
function initializeImageGallery() {
  const mainImage = document.getElementById("main-product-image");
  const thumbnailButtons = document.querySelectorAll(".thumbnail-btn");

  // Array of image URLs for the gallery
  const imageUrls = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
  ];

  thumbnailButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      // Update main image
      if (mainImage && imageUrls[index]) {
        mainImage.src = imageUrls[index];
        mainImage.classList.add("animate-fade-in");

        // Remove animation class after animation completes
        setTimeout(() => {
          mainImage.classList.remove("animate-fade-in");
        }, 500);
      }

      // Update active thumbnail
      thumbnailButtons.forEach((btn) => {
        btn.classList.remove("border-primary-500");
        btn.classList.add("border-neutral-200", "dark:border-neutral-600");
      });

      this.classList.remove("border-neutral-200", "dark:border-neutral-600");
      this.classList.add("border-primary-500");
    });
  });
}

/**
 * Product Options (Color & Size Selection)
 */
function initializeProductOptions() {
  // Color selection
  const colorOptions = document.querySelectorAll(".color-option");
  colorOptions.forEach((option) => {
    option.addEventListener("click", function () {
      // Remove active state from all color options
      colorOptions.forEach((opt) => {
        opt.classList.remove("border-primary-500");
        opt.classList.add("border-neutral-300", "dark:border-neutral-600");
        const checkIcon = opt.querySelector(".fas.fa-check");
        if (checkIcon) {
          checkIcon.style.display = "none";
        }
      });

      // Add active state to clicked option
      this.classList.remove("border-neutral-300", "dark:border-neutral-600");
      this.classList.add("border-primary-500");

      // Show check icon for selected color
      const checkIcon = this.querySelector(".fas.fa-check");
      if (checkIcon) {
        checkIcon.style.display = "flex";
      }
    });
  });

  // Size selection
  const sizeOptions = document.querySelectorAll(".size-option");
  sizeOptions.forEach((option) => {
    option.addEventListener("click", function () {
      // Remove active state from all size options
      sizeOptions.forEach((opt) => {
        opt.classList.remove(
          "border-primary-500",
          "bg-primary-500",
          "text-white"
        );
        opt.classList.add(
          "border-neutral-300",
          "dark:border-neutral-600",
          "text-neutral-700",
          "dark:text-neutral-300"
        );
      });

      // Add active state to clicked option
      this.classList.remove(
        "border-neutral-300",
        "dark:border-neutral-600",
        "text-neutral-700",
        "dark:text-neutral-300"
      );
      this.classList.add("border-primary-500", "bg-primary-500", "text-white");
    });
  });
}

/**
 * Quantity Controls
 */
function initializeQuantityControls() {
  const quantityInput = document.getElementById("quantity");
  const decreaseBtn = document.getElementById("decrease-qty");
  const increaseBtn = document.getElementById("increase-qty");

  if (decreaseBtn && quantityInput) {
    decreaseBtn.addEventListener("click", function () {
      const currentValue = parseInt(quantityInput.value);
      const minValue = parseInt(quantityInput.min) || 1;

      if (currentValue > minValue) {
        quantityInput.value = currentValue - 1;
        updateQuantityButtons();
      }
    });
  }

  if (increaseBtn && quantityInput) {
    increaseBtn.addEventListener("click", function () {
      const currentValue = parseInt(quantityInput.value);
      const maxValue = parseInt(quantityInput.max) || 10;

      if (currentValue < maxValue) {
        quantityInput.value = currentValue + 1;
        updateQuantityButtons();
      }
    });
  }

  // Handle direct input changes
  if (quantityInput) {
    quantityInput.addEventListener("change", function () {
      const value = parseInt(this.value);
      const min = parseInt(this.min) || 1;
      const max = parseInt(this.max) || 10;

      if (value < min) {
        this.value = min;
      } else if (value > max) {
        this.value = max;
      }

      updateQuantityButtons();
    });
  }

  // Initial button state update
  updateQuantityButtons();
}

function updateQuantityButtons() {
  const quantityInput = document.getElementById("quantity");
  const decreaseBtn = document.getElementById("decrease-qty");
  const increaseBtn = document.getElementById("increase-qty");

  if (!quantityInput || !decreaseBtn || !increaseBtn) return;

  const currentValue = parseInt(quantityInput.value);
  const minValue = parseInt(quantityInput.min) || 1;
  const maxValue = parseInt(quantityInput.max) || 10;

  // Update decrease button state
  if (currentValue <= minValue) {
    decreaseBtn.classList.add("text-neutral-400", "cursor-not-allowed");
    decreaseBtn.classList.remove(
      "text-neutral-600",
      "dark:text-neutral-300",
      "hover:text-primary-500"
    );
  } else {
    decreaseBtn.classList.remove("text-neutral-400", "cursor-not-allowed");
    decreaseBtn.classList.add(
      "text-neutral-600",
      "dark:text-neutral-300",
      "hover:text-primary-500"
    );
  }

  // Update increase button state
  if (currentValue >= maxValue) {
    increaseBtn.classList.add("text-neutral-400", "cursor-not-allowed");
    increaseBtn.classList.remove(
      "text-neutral-600",
      "dark:text-neutral-300",
      "hover:text-primary-500"
    );
  } else {
    increaseBtn.classList.remove("text-neutral-400", "cursor-not-allowed");
    increaseBtn.classList.add(
      "text-neutral-600",
      "dark:text-neutral-300",
      "hover:text-primary-500"
    );
  }
}

/**
 * Product Tabs Functionality
 */
function initializeProductTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetTab = this.getAttribute("data-tab");

      // Remove active state from all tabs
      tabButtons.forEach((btn) => {
        btn.classList.remove("text-primary-500", "border-primary-500");
        btn.classList.add("text-neutral-600", "dark:text-neutral-300");
        btn.style.borderBottom = "none";
      });

      // Add active state to clicked tab
      this.classList.remove("text-neutral-600", "dark:text-neutral-300");
      this.classList.add("text-primary-500", "border-primary-500");
      this.style.borderBottom = "2px solid";

      // Hide all tab panels
      tabPanels.forEach((panel) => {
        panel.classList.add("hidden");
        panel.classList.remove("active");
      });

      // Show target tab panel
      const targetPanel = document.getElementById(targetTab);
      if (targetPanel) {
        targetPanel.classList.remove("hidden");
        targetPanel.classList.add("active", "animate-fade-in");
      }
    });
  });
}

/**
 * Add to Cart Functionality
 */
function initializeAddToCart() {
  const addToCartBtn = document.getElementById("add-to-cart-btn");

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function () {
      const quantity = document.getElementById("quantity").value;
      const selectedColor = getSelectedColor();
      const selectedSize = getSelectedSize();

      // Create product object
      const product = {
        id: "headphones-premium",
        name: "Premium Wireless Headphones",
        price: 89.99,
        quantity: parseInt(quantity),
        color: selectedColor,
        size: selectedSize,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      };

      // Add to cart
      addProductToCart(product);

      // Show success message
      if (window.ShopEase && window.ShopEase.showNotification) {
        window.ShopEase.showNotification(
          `Added ${quantity} item(s) to cart!`,
          "success"
        );
      }

      // Update cart count
      updateCartDisplay();

      // Add button animation
      this.classList.add("animate-bounce-gentle");
      setTimeout(() => {
        this.classList.remove("animate-bounce-gentle");
      }, 1000);
    });
  }
}

function getSelectedColor() {
  const selectedColorOption = document.querySelector(
    ".color-option.border-primary-500"
  );
  if (selectedColorOption) {
    // Get color from background class or data attribute
    const classList = selectedColorOption.classList;
    if (classList.contains("bg-black")) return "Black";
    if (classList.contains("bg-white")) return "White";
    if (classList.contains("bg-blue-500")) return "Blue";
    if (classList.contains("bg-red-500")) return "Red";
  }
  return "Black"; // Default
}

function getSelectedSize() {
  const selectedSizeOption = document.querySelector(
    ".size-option.bg-primary-500"
  );
  return selectedSizeOption ? selectedSizeOption.textContent.trim() : "Medium";
}

function addProductToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product with same ID, color, and size already exists
  const existingItemIndex = cart.findIndex(
    (item) =>
      item.id === product.id &&
      item.color === product.color &&
      item.size === product.size
  );

  if (existingItemIndex > -1) {
    // Update quantity if item exists
    cart[existingItemIndex].quantity += product.quantity;
  } else {
    // Add new item to cart
    cart.push({
      ...product,
      addedAt: new Date().toISOString(),
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  if (window.ShopEase && window.ShopEase.updateCartCount) {
    window.ShopEase.updateCartCount(totalItems);
  }
}

/**
 * Image Zoom Functionality (optional enhancement)
 */
function initializeImageZoom() {
  const mainImage = document.getElementById("main-product-image");
  const zoomOverlay = document.createElement("div");

  if (mainImage) {
    mainImage.addEventListener("mousemove", function (e) {
      // Implementation for image zoom on hover
      // This would show a zoomed version of the image
    });
  }
}

/**
 * Review Submission (if review form exists)
 */
function initializeReviewForm() {
  const reviewForm = document.getElementById("review-form");

  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const reviewData = Object.fromEntries(formData);

      // Here you would typically send the review to a server
      console.log("Review submitted:", reviewData);

      // Show success message
      if (window.ShopEase && window.ShopEase.showNotification) {
        window.ShopEase.showNotification(
          "Thank you for your review!",
          "success"
        );
      }

      // Reset form
      this.reset();
    });
  }
}

/**
 * Wishlist Functionality
 */
function initializeWishlist() {
  const wishlistBtn = document.querySelector(".fa-heart").parentElement;

  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", function () {
      const isWishlisted = this.classList.contains("text-red-500");

      if (isWishlisted) {
        // Remove from wishlist
        this.classList.remove("text-red-500", "bg-red-500");
        this.classList.add("text-primary-500", "border-primary-500");

        if (window.ShopEase && window.ShopEase.showNotification) {
          window.ShopEase.showNotification("Removed from wishlist", "info");
        }
      } else {
        // Add to wishlist
        this.classList.remove("text-primary-500", "border-primary-500");
        this.classList.add("text-red-500", "bg-red-500", "text-white");

        if (window.ShopEase && window.ShopEase.showNotification) {
          window.ShopEase.showNotification("Added to wishlist!", "success");
        }
      }
    });
  }
}
