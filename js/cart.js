/**
 * Shopping cart page specific JavaScript
 * Handles cart display, quantity updates, item removal, and price calculations
 */

document.addEventListener("DOMContentLoaded", function () {
  initializeCart();
  initializeCartControls();
  initializePromoCode();
  updateCartDisplay();
});

// Cart data structure
let cartData = [];

/**
 * Initialize cart from localStorage and display items
 */
function initializeCart() {
  // Load cart from localStorage
  cartData = JSON.parse(localStorage.getItem("cart")) || [];

  // If cart is empty, show empty state
  if (cartData.length === 0) {
    showEmptyCart();
  } else {
    showCartContent();
    renderCartItems();
    updateCartSummary();
  }
}

/**
 * Show empty cart state
 */
function showEmptyCart() {
  const emptyCart = document.getElementById("empty-cart");
  const cartContent = document.getElementById("cart-content");

  if (emptyCart && cartContent) {
    emptyCart.classList.remove("hidden");
    cartContent.classList.add("hidden");
  }
}

/**
 * Show cart content
 */
function showCartContent() {
  const emptyCart = document.getElementById("empty-cart");
  const cartContent = document.getElementById("cart-content");

  if (emptyCart && cartContent) {
    emptyCart.classList.add("hidden");
    cartContent.classList.remove("hidden");
  }
}

/**
 * Render cart items dynamically
 */
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartItemsCount = document.getElementById("cart-items-count");

  if (!cartItemsContainer) return;

  // Update items count
  if (cartItemsCount) {
    cartItemsCount.textContent = cartData.length;
  }

  // Clear existing items (except static ones for demo)
  // In a real app, you would clear all and render from cartData

  // For now, we'll update the existing static items with proper event listeners
  // In a real implementation, you would generate the HTML from cartData
}

/**
 * Initialize cart control event listeners
 */
function initializeCartControls() {
  // Quantity controls
  const quantityDecreaseButtons =
    document.querySelectorAll(".quantity-decrease");
  const quantityIncreaseButtons =
    document.querySelectorAll(".quantity-increase");
  const quantityInputs = document.querySelectorAll(".quantity-input");
  const removeButtons = document.querySelectorAll(".remove-item");
  const clearCartButton = document.getElementById("clear-cart");

  // Decrease quantity
  quantityDecreaseButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      const quantityInput = cartItem.querySelector(".quantity-input");
      const currentValue = parseInt(quantityInput.value);

      if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
        updateItemQuantity(cartItem, currentValue - 1);
      }
    });
  });

  // Increase quantity
  quantityIncreaseButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      const quantityInput = cartItem.querySelector(".quantity-input");
      const currentValue = parseInt(quantityInput.value);
      const maxValue = parseInt(quantityInput.max) || 10;

      if (currentValue < maxValue) {
        quantityInput.value = currentValue + 1;
        updateItemQuantity(cartItem, currentValue + 1);
      }
    });
  });

  // Direct quantity input
  quantityInputs.forEach((input) => {
    input.addEventListener("change", function () {
      const cartItem = this.closest(".cart-item");
      let value = parseInt(this.value);
      const min = parseInt(this.min) || 1;
      const max = parseInt(this.max) || 10;

      // Validate input
      if (value < min) {
        value = min;
        this.value = min;
      } else if (value > max) {
        value = max;
        this.value = max;
      }

      updateItemQuantity(cartItem, value);
    });
  });

  // Remove item
  removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const cartItem = this.closest(".cart-item");
      removeCartItem(cartItem);
    });
  });

  // Clear entire cart
  if (clearCartButton) {
    clearCartButton.addEventListener("click", function () {
      if (confirm("Are you sure you want to clear your cart?")) {
        clearCart();
      }
    });
  }
}

/**
 * Update item quantity
 */
function updateItemQuantity(cartItemElement, newQuantity) {
  const productId = cartItemElement.getAttribute("data-product-id");

  // Update in cartData if using dynamic rendering
  const cartItemIndex = cartData.findIndex((item) => item.id === productId);
  if (cartItemIndex > -1) {
    cartData[cartItemIndex].quantity = newQuantity;
    localStorage.setItem("cart", JSON.stringify(cartData));
  }

  // Update display
  updateCartSummary();
  updateGlobalCartCount();

  // Show update notification
  if (window.ShopEase && window.ShopEase.showNotification) {
    window.ShopEase.showNotification("Cart updated", "info");
  }

  // Add animation
  cartItemElement.classList.add("animate-fade-in");
  setTimeout(() => {
    cartItemElement.classList.remove("animate-fade-in");
  }, 300);
}

/**
 * Remove item from cart
 */
function removeCartItem(cartItemElement) {
  const productId = cartItemElement.getAttribute("data-product-id");

  // Remove from cartData
  cartData = cartData.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cartData));

  // Remove from DOM with animation
  cartItemElement.style.transition = "all 0.3s ease-out";
  cartItemElement.style.transform = "translateX(100%)";
  cartItemElement.style.opacity = "0";

  setTimeout(() => {
    cartItemElement.remove();

    // Check if cart is now empty
    const remainingItems = document.querySelectorAll(".cart-item");
    if (remainingItems.length === 0) {
      showEmptyCart();
    } else {
      updateCartSummary();
    }

    updateGlobalCartCount();
  }, 300);

  // Show notification
  if (window.ShopEase && window.ShopEase.showNotification) {
    window.ShopEase.showNotification("Item removed from cart", "info");
  }
}

/**
 * Clear entire cart
 */
function clearCart() {
  cartData = [];
  localStorage.setItem("cart", JSON.stringify(cartData));

  const cartItems = document.querySelectorAll(".cart-item");
  cartItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.transition = "all 0.3s ease-out";
      item.style.transform = "translateX(100%)";
      item.style.opacity = "0";

      setTimeout(() => {
        item.remove();

        // Show empty cart after last item is removed
        if (index === cartItems.length - 1) {
          showEmptyCart();
          updateGlobalCartCount();
        }
      }, 300);
    }, index * 100);
  });

  // Show notification
  if (window.ShopEase && window.ShopEase.showNotification) {
    window.ShopEase.showNotification("Cart cleared", "info");
  }
}

/**
 * Update cart summary (subtotal, tax, total)
 */
function updateCartSummary() {
  const subtotalElement = document.getElementById("subtotal");
  const taxElement = document.getElementById("tax");
  const totalElement = document.getElementById("total");

  // Calculate totals from DOM elements (in a real app, use cartData)
  let subtotal = 0;
  const cartItems = document.querySelectorAll(".cart-item");

  cartItems.forEach((item) => {
    const priceElement = item.querySelector(".font-bold");
    const quantityInput = item.querySelector(".quantity-input");

    if (priceElement && quantityInput) {
      const price = parseFloat(priceElement.textContent.replace("$", ""));
      const quantity = parseInt(quantityInput.value);
      subtotal += price * quantity;
    }
  });

  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal >= 50 ? 0 : 9.99; // Free shipping over $50
  const total = subtotal + tax + shipping;

  // Update display
  if (subtotalElement) {
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  }

  if (taxElement) {
    taxElement.textContent = `$${tax.toFixed(2)}`;
  }

  if (totalElement) {
    totalElement.textContent = `$${total.toFixed(2)}`;
  }

  // Update shipping display
  const shippingElement = document.getElementById("shipping");
  if (shippingElement) {
    if (shipping === 0) {
      shippingElement.textContent = "Free";
      shippingElement.className =
        "font-medium text-green-600 dark:text-green-400";
    } else {
      shippingElement.textContent = `$${shipping.toFixed(2)}`;
      shippingElement.className =
        "font-medium text-neutral-900 dark:text-white";
    }
  }
}

/**
 * Update global cart count
 */
function updateGlobalCartCount() {
  const totalItems = cartData.reduce((total, item) => total + item.quantity, 0);

  if (window.ShopEase && window.ShopEase.updateCartCount) {
    window.ShopEase.updateCartCount(totalItems);
  }
}

/**
 * Initialize promo code functionality
 */
function initializePromoCode() {
  const promoCodeInput = document.getElementById("promo-code");
  const applyPromoButton = document.getElementById("apply-promo");

  if (applyPromoButton && promoCodeInput) {
    applyPromoButton.addEventListener("click", function () {
      const promoCode = promoCodeInput.value.trim().toUpperCase();
      applyPromoCode(promoCode);
    });

    // Apply on Enter key
    promoCodeInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        const promoCode = this.value.trim().toUpperCase();
        applyPromoCode(promoCode);
      }
    });
  }
}

/**
 * Apply promo code
 */
function applyPromoCode(code) {
  const promoCodeInput = document.getElementById("promo-code");
  const applyPromoButton = document.getElementById("apply-promo");

  // Simulate promo code validation
  const validPromoCodes = {
    SAVE10: { discount: 0.1, type: "percentage" },
    WELCOME20: { discount: 0.2, type: "percentage" },
    SAVE5: { discount: 5.0, type: "fixed" },
  };

  if (validPromoCodes[code]) {
    const promo = validPromoCodes[code];

    // Apply discount logic here
    if (window.ShopEase && window.ShopEase.showNotification) {
      const discountText =
        promo.type === "percentage"
          ? `${promo.discount * 100}% off`
          : `$${promo.discount} off`;
      window.ShopEase.showNotification(
        `Promo code applied! ${discountText}`,
        "success"
      );
    }

    // Update button state
    applyPromoButton.textContent = "Applied";
    applyPromoButton.classList.remove("btn-outline");
    applyPromoButton.classList.add(
      "bg-green-500",
      "text-white",
      "border-green-500"
    );
    applyPromoButton.disabled = true;
    promoCodeInput.disabled = true;

    // In a real app, recalculate totals with discount
    updateCartSummary();
  } else {
    // Invalid promo code
    if (window.ShopEase && window.ShopEase.showNotification) {
      window.ShopEase.showNotification("Invalid promo code", "error");
    }

    // Add error animation
    promoCodeInput.classList.add("border-red-500");
    setTimeout(() => {
      promoCodeInput.classList.remove("border-red-500");
    }, 2000);
  }
}

/**
 * Update cart display on page load
 */
function updateCartDisplay() {
  // Load cart from localStorage and update global count
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  if (window.ShopEase && window.ShopEase.updateCartCount) {
    window.ShopEase.updateCartCount(totalItems);
  }
}

/**
 * Save cart state to localStorage
 */
function saveCartToStorage() {
  localStorage.setItem("cart", JSON.stringify(cartData));
}

/**
 * Add recommended item to cart
 */
function addRecommendedToCart(productElement) {
  // This would be called by the "Add to Cart" buttons on recommended products
  const productName = productElement.querySelector("h3").textContent;
  const priceText = productElement.querySelector(".font-bold").textContent;
  const price = parseFloat(priceText.replace("$", ""));
  const image = productElement.querySelector("img").src;

  const product = {
    id: "recommended-" + Math.random().toString(36).substr(2, 9),
    name: productName,
    price: price,
    quantity: 1,
    image: image,
    color: "Default",
    size: "Default",
  };

  cartData.push(product);
  saveCartToStorage();
  updateGlobalCartCount();

  if (window.ShopEase && window.ShopEase.showNotification) {
    window.ShopEase.showNotification(
      `${productName} added to cart!`,
      "success"
    );
  }
}

// Export functions for global access
window.CartPage = {
  addRecommendedToCart,
  updateCartSummary,
  clearCart,
};
