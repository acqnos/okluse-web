import { showInputHint, hideInputHint, validateInput } from "./utils.js";

const form = document.getElementById("form");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const nameHint = document.getElementById("name-input-hint");
const emailHint = document.getElementById("email-input-hint");

let isNameTouched = false;
let isEmailTouched = false;

// Name events.
nameInput.addEventListener("blur", () => {
  isNameTouched = true;
  validateInput(nameInput, nameHint, "name", "full");
});

nameInput.addEventListener("input", () => {
  if (!isNameTouched) return;
  validateInput(nameInput, nameHint, "name", "full");
});

// Email events.
emailInput.addEventListener("blur", () => {
  isEmailTouched = true;
  validateInput(emailInput, emailHint, "email", "full");
});

emailInput.addEventListener("input", () => {
  if (!isEmailTouched) return;
  validateInput(emailInput, emailHint, "email", "full");
});

// Form events handling.
form.addEventListener("submit", (e) => {
  e.preventDefault();

  isNameTouched = true;
  isEmailTouched = true;

  const isValidName = validateInput(nameInput, nameHint, "name", "full");
  const isValidEmail = validateInput(emailInput, emailHint, "email", "full");

  if (!isValidName) {
    nameInput.focus();
    return;
  }

  if (!isValidEmail) {
    emailInput.focus();
    return;
  }

  const trimmedName = nameInput.value.trim();
  const trimmedEmail = emailInput.value.trim();

  // Stores user data temporary for next sign-up page.
  sessionStorage.setItem("name", trimmedName);
  sessionStorage.setItem("email", trimmedEmail);

  // Route to password setup page.
  window.location.assign("/pages/complete-sign-up.html");
});
