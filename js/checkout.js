/**
 * Checkout page specific JavaScript
 * Handles form validation, payment processing, and order completion
 */

document.addEventListener("DOMContentLoaded", function () {
  initializeCheckoutForms();
  initializePaymentMethods();
  initializeFormValidation();
  initializeOrderPlacement();
});

/**
 * Initialize checkout forms
 */
function initializeCheckoutForms() {
  // Add form input formatters
  initializeCardNumberFormatter();
  initializeExpiryFormatter();
  initializeCVVFormatter();
  initializePhoneFormatter();

  // Auto-fill cardholder name from contact form
  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const cardholderNameInput = document.getElementById("cardholder-name");

  if (firstNameInput && lastNameInput && cardholderNameInput) {
    [firstNameInput, lastNameInput].forEach((input) => {
      input.addEventListener("input", function () {
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        if (firstName || lastName) {
          cardholderNameInput.value = `${firstName} ${lastName}`.trim();
        }
      });
    });
  }
}

/**
 * Initialize payment method selection
 */
function initializePaymentMethods() {
  const paymentMethodButtons = document.querySelectorAll(".payment-method");
  const cardForm = document.querySelector(".payment-form-card");
  const paypalForm = document.querySelector(".payment-form-paypal");

  paymentMethodButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const method = this.getAttribute("data-method");

      // Update button states
      paymentMethodButtons.forEach((btn) => {
        btn.classList.remove(
          "active",
          "border-primary-500",
          "bg-primary-50",
          "dark:bg-primary-900/20"
        );
        btn.classList.add("border-neutral-200", "dark:border-neutral-700");
      });

      this.classList.add(
        "active",
        "border-primary-500",
        "bg-primary-50",
        "dark:bg-primary-900/20"
      );
      this.classList.remove("border-neutral-200", "dark:border-neutral-700");

      // Show/hide payment forms
      if (method === "card") {
        cardForm.classList.remove("hidden");
        paypalForm.classList.add("hidden");
      } else if (method === "paypal") {
        cardForm.classList.add("hidden");
        paypalForm.classList.remove("hidden");
      }
    });
  });
}

/**
 * Initialize card number formatter
 */
function initializeCardNumberFormatter() {
  const cardNumberInput = document.getElementById("card-number");

  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", function () {
      let value = this.value.replace(/\s/g, "").replace(/[^0-9]/gi, "");
      let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;

      this.value = formattedValue;

      // Detect card type
      detectCardType(value);
    });
  }
}

/**
 * Initialize expiry date formatter
 */
function initializeExpiryFormatter() {
  const expiryInput = document.getElementById("expiry");

  if (expiryInput) {
    expiryInput.addEventListener("input", function () {
      let value = this.value.replace(/\D/g, "");

      if (value.length >= 2) {
        value = value.substring(0, 2) + "/" + value.substring(2, 4);
      }

      this.value = value;
    });
  }
}

/**
 * Initialize CVV formatter
 */
function initializeCVVFormatter() {
  const cvvInput = document.getElementById("cvv");

  if (cvvInput) {
    cvvInput.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "");
    });
  }
}

/**
 * Initialize phone formatter
 */
function initializePhoneFormatter() {
  const phoneInput = document.getElementById("phone");

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      let value = this.value.replace(/\D/g, "");

      if (value.length > 0) {
        if (value.length <= 3) {
          value = `(${value}`;
        } else if (value.length <= 6) {
          value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
          value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(
            6,
            10
          )}`;
        }
      }

      this.value = value;
    });
  }
}

/**
 * Detect card type based on number
 */
function detectCardType(cardNumber) {
  const cardIcon = document.querySelector("#card-number + div i");

  if (!cardIcon) return;

  // Remove existing card type classes
  cardIcon.className = "fas fa-credit-card text-neutral-400";

  // Detect card type
  if (/^4/.test(cardNumber)) {
    cardIcon.className = "fab fa-cc-visa text-blue-600";
  } else if (/^5[1-5]/.test(cardNumber)) {
    cardIcon.className = "fab fa-cc-mastercard text-red-600";
  } else if (/^3[47]/.test(cardNumber)) {
    cardIcon.className = "fab fa-cc-amex text-blue-500";
  } else if (/^6(?:011|5)/.test(cardNumber)) {
    cardIcon.className = "fab fa-cc-discover text-orange-600";
  }
}

/**
 * Initialize form validation
 */
function initializeFormValidation() {
  const forms = [
    document.getElementById("contact-form"),
    document.getElementById("shipping-form"),
    document.getElementById("payment-form"),
  ];

  forms.forEach((form) => {
    if (form) {
      const inputs = form.querySelectorAll("input[required], select[required]");

      inputs.forEach((input) => {
        input.addEventListener("blur", function () {
          validateField(this);
        });

        input.addEventListener("input", function () {
          if (this.classList.contains("error")) {
            validateField(this);
          }
        });
      });
    }
  });
}

/**
 * Validate individual field
 */
function validateField(field) {
  const value = field.value.trim();
  const fieldType = field.type;
  const fieldName = field.name;

  let isValid = true;
  let errorMessage = "";

  // Check if required field is empty
  if (field.required && !value) {
    isValid = false;
    errorMessage = "This field is required";
  }

  // Specific validation based on field type
  if (value && !isValid !== true) {
    switch (fieldType) {
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = "Please enter a valid email address";
        }
        break;

      case "text":
        if (fieldName === "cardNumber") {
          const cardNumber = value.replace(/\s/g, "");
          if (cardNumber.length < 13 || cardNumber.length > 19) {
            isValid = false;
            errorMessage = "Please enter a valid card number";
          }
        } else if (fieldName === "expiry") {
          const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
          if (!expiryRegex.test(value)) {
            isValid = false;
            errorMessage = "Please enter a valid expiry date (MM/YY)";
          } else {
            // Check if expiry date is in the future
            const [month, year] = value.split("/");
            const expiryDate = new Date(
              2000 + parseInt(year),
              parseInt(month) - 1
            );
            const currentDate = new Date();
            currentDate.setDate(1); // Set to first day of month for comparison

            if (expiryDate < currentDate) {
              isValid = false;
              errorMessage = "Card has expired";
            }
          }
        } else if (fieldName === "cvv") {
          if (value.length < 3 || value.length > 4) {
            isValid = false;
            errorMessage = "Please enter a valid CVV";
          }
        }
        break;
    }
  }

  // Update field appearance
  if (isValid) {
    field.classList.remove("border-red-500", "error");
    field.classList.add("border-green-500");
    removeErrorMessage(field);
  } else {
    field.classList.remove("border-green-500");
    field.classList.add("border-red-500", "error");
    showErrorMessage(field, errorMessage);
  }

  return isValid;
}

/**
 * Show error message for field
 */
function showErrorMessage(field, message) {
  removeErrorMessage(field);

  const errorDiv = document.createElement("div");
  errorDiv.className = "field-error text-red-500 text-sm mt-1";
  errorDiv.textContent = message;

  field.parentNode.appendChild(errorDiv);
}

/**
 * Remove error message for field
 */
function removeErrorMessage(field) {
  const existingError = field.parentNode.querySelector(".field-error");
  if (existingError) {
    existingError.remove();
  }
}

/**
 * Initialize order placement
 */
function initializeOrderPlacement() {
  const placeOrderBtn = document.getElementById("place-order-btn");

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", function (e) {
      e.preventDefault();
      processOrder();
    });
  }
}

/**
 * Process order
 */
function processOrder() {
  const placeOrderBtn = document.getElementById("place-order-btn");

  // Validate all forms
  if (!validateAllForms()) {
    if (window.ShopEase && window.ShopEase.showNotification) {
      window.ShopEase.showNotification(
        "Please fill in all required fields correctly",
        "error"
      );
    }
    return;
  }

  // Show loading state
  placeOrderBtn.innerHTML =
    '<i class="fas fa-spinner animate-spin mr-2"></i>Processing...';
  placeOrderBtn.disabled = true;

  // Simulate payment processing
  setTimeout(() => {
    // Reset button
    placeOrderBtn.innerHTML = '<i class="fas fa-lock mr-2"></i>Place Order';
    placeOrderBtn.disabled = false;

    // Clear cart
    localStorage.removeItem("cart");

    // Show success modal
    showSuccessModal();

    // Update cart count
    if (window.ShopEase && window.ShopEase.updateCartCount) {
      window.ShopEase.updateCartCount(0);
    }
  }, 2000); // Simulate 2 second processing time
}

/**
 * Validate all forms
 */
function validateAllForms() {
  const requiredFields = document.querySelectorAll(
    "input[required], select[required]"
  );
  let allValid = true;

  requiredFields.forEach((field) => {
    if (!validateField(field)) {
      allValid = false;
    }
  });

  return allValid;
}

/**
 * Show success modal
 */
function showSuccessModal() {
  const modal = document.getElementById("success-modal");
  const viewOrderBtn = document.getElementById("view-order-btn");

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    // Add animation
    const modalContent = modal.querySelector(".relative");
    modalContent.classList.add("animate-slide-in");

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Handle view order button
    if (viewOrderBtn) {
      viewOrderBtn.addEventListener("click", function () {
        // In a real app, this would redirect to order details page
        if (window.ShopEase && window.ShopEase.showNotification) {
          window.ShopEase.showNotification(
            "Order details feature coming soon!",
            "info"
          );
        }
        closeSuccessModal();
      });
    }

    // Close modal when clicking outside
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeSuccessModal();
      }
    });
  }
}

/**
 * Close success modal
 */
function closeSuccessModal() {
  const modal = document.getElementById("success-modal");

  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");

    // Restore body scroll
    document.body.style.overflow = "";
  }
}

/**
 * Collect form data for order processing
 */
function collectOrderData() {
  const formData = {
    contact: {
      firstName: document.getElementById("first-name")?.value,
      lastName: document.getElementById("last-name")?.value,
      email: document.getElementById("email")?.value,
      phone: document.getElementById("phone")?.value,
      newsletter: document.getElementById("newsletter")?.checked,
    },
    shipping: {
      address: document.getElementById("address")?.value,
      apartment: document.getElementById("apartment")?.value,
      city: document.getElementById("city")?.value,
      state: document.getElementById("state")?.value,
      zip: document.getElementById("zip")?.value,
      saveAddress: document.getElementById("save-address")?.checked,
    },
    payment: {
      method: document
        .querySelector(".payment-method.active")
        ?.getAttribute("data-method"),
      cardNumber: document.getElementById("card-number")?.value,
      expiry: document.getElementById("expiry")?.value,
      cvv: document.getElementById("cvv")?.value,
      cardholderName: document.getElementById("cardholder-name")?.value,
    },
  };

  return formData;
}

/**
 * Generate order number
 */
function generateOrderNumber() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `SE${timestamp}${random}`.toUpperCase();
}

// Export functions for global access
window.CheckoutPage = {
  validateAllForms,
  processOrder,
  collectOrderData,
  generateOrderNumber,
};
