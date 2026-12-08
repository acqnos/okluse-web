// Form
const form = document.getElementById("form");

// Inputs
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");

// Hints
const emailHint = document.getElementById("email-input-hint");
const passwordHint = document.getElementById("password-input-hint");

// Buttons
const formButton = document.getElementById("form-button");

// Status
const formStatus = document.getElementById("form-status");

/**
 * Displays input field hint.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} inputHint
 * @param {string} message
 * @param {"success" | "error"} [type = "error"]
 * @returns {void}
 */
const showInputHint = (input, inputHint, message, type = "error") => {
  inputHint.classList.remove(
    "form__hint--success",
    "form__hint--error",
    "form__hint--hidden",
  );
  inputHint.textContent = message;
  inputHint.classList.add(
    type === "success" ? "form__hint--success" : "form__hint--error",
    "form__hint--visible",
  );
  input.classList.remove("form__input--success", "form__input--error");
  input.classList.add(
    type === "success" ? "form__input--success" : "form__input--error",
  );
};

/**
 * Removes input field hint and clears input state styling.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} inputHint
 * @returns {void}
 */
const hideInputHint = (input, inputHint) => {
  inputHint.classList.remove(
    "form__hint--success",
    "form__hint--error",
    "form__hint--visible",
  );
  inputHint.textContent = "";
  inputHint.classList.add("form__hint--hidden");
  input.classList.remove("form__input--success", "form__input--error");
};

/**
 * Displays form status message.
 * @param {HTMLElement} formStatus
 * @param {string} message
 * @param {"success" | "error"} [type = "success"]
 * @returns {void}
 */
const showFormStatus = (formStatus, message, type = "success") => {
  formStatus.classList.remove(
    "form__status--success",
    "form__status--error",
    "form__status--hidden",
  );
  formStatus.textContent = message;
  formStatus.classList.add(
    type === "success" ? "form__status--success" : "form__status--error",
    "form__status--visible",
  );
};

/**
 * Removes form status message.
 * @param {HTMLElement} formStatus
 * @returns {void}
 */
const hideFormStatus = (formStatus) => {
  formStatus.classList.remove(
    "form__status--success",
    "form__status--error",
    "form__status--visible",
  );
  formStatus.textContent = "";
  formStatus.classList.add("form__status--hidden");
};

/**
 * Validates input field's value.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} inputHint
 * @param {"email" | "password"} type
 * @param {"min" | "full"} [level = "full"]
 * @returns {boolean}
 */
const validateInput = (input, inputHint, type, level = "full") => {
  if (type === "email") {
    const trimmedEmail = input.value.trim();

    if (input.validity.valueMissing || trimmedEmail === "") {
      showInputHint(input, inputHint, "Email is required", "error");
      return false;
    }

    if (input.validity.typeMismatch) {
      showInputHint(
        input,
        inputHint,
        "Please provide a valid email address",
        "error",
      );
      return false;
    }

    hideInputHint(input, inputHint);
    return true;
  }

  if (type === "password") {
    const trimmedPassword = input.value.trim();
    const passwordLength = input.value.length;

    if (input.validity.valueMissing || trimmedPassword === "") {
      showInputHint(input, inputHint, "Password is required", "error");
      return false;
    }

    if (level === "full" && (passwordLength < 8 || passwordLength > 30)) {
      showInputHint(
        input,
        inputHint,
        "Password must be between 8 - 30 characters",
        "error",
      );
      return false;
    }

    hideInputHint(input, inputHint);
    return true;
  }

  return false;
};

let isEmailTouched = false;
let isPasswordTouched = false;

// Email events handling.
emailInput.addEventListener("blur", () => {
  isEmailTouched = true;
  validateInput(emailInput, emailHint, "email", "full");
});

emailInput.addEventListener("input", () => {
  if (!isEmailTouched) return;
  validateInput(emailInput, emailHint, "email", "full");
});

// Password events handling.
passwordInput.addEventListener("blur", () => {
  isPasswordTouched = true;
  validateInput(passwordInput, passwordHint, "password", "min");
});

passwordInput.addEventListener("input", () => {
  if (!isPasswordTouched) return;
  validateInput(passwordInput, passwordHint, "password", "min");
});

// Form events handler.
form.addEventListener("submit", (e) => {
  e.preventDefault();

  hideFormStatus(formStatus);
  isEmailTouched = true;
  isPasswordTouched = true;

  const isValidEmail = validateInput(emailInput, emailHint, "email", "full");
  const isValidPassword = validateInput(
    passwordInput,
    passwordHint,
    "password",
    "full",
  );

  if (!isValidEmail) {
    emailInput.focus();
    return;
  }

  if (!isValidPassword) {
    passwordInput.focus();
    return;
  }

  formButton.disabled = true;

  const email = emailInput.value.trim();
  let isLoginSuccess = false;

  // Backend simulation.
  try {
    localStorage.setItem("currentUser", JSON.stringify({ email }));
    showFormStatus(formStatus, "User logged in successfully.", "success");
    isLoginSuccess = true;
  } catch (error) {
    console.error("Failed to save session:", error);
    showFormStatus(formStatus, "User logged in unsuccessfully.", "error");
  } finally {
    setTimeout(() => {
      formButton.disabled = false;
      hideFormStatus(formStatus);
      passwordInput.value = "";
      hideInputHint(passwordInput, passwordHint);

      if (isLoginSuccess) {
        emailInput.value = "";
        hideInputHint(emailInput, emailHint);
      }
    }, 2000);
  }
});
