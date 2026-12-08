import {
  showInputHint,
  hideInputHint,
  showFormStatus,
  hideFormStatus,
  validateInput,
} from "./utils.js";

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
