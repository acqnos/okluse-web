import {
  showInputHint,
  hideInputHint,
  showFormStatus,
  hideFormStatus,
  validateInput,
} from "./utils.js";

const form = document.getElementById("form");
const passwordInput = document.getElementById("password-input");
const confirmPasswordInput = document.getElementById("confirm-password-input");
const passwordHint = document.getElementById("password-input-hint");
const confirmPasswordHint = document.getElementById(
  "confirm-password-input-hint",
);
const formButton = document.getElementById("form-button");
const formStatus = document.getElementById("form-status");

const userName = sessionStorage.getItem("name")?.trim();
const userEmail = sessionStorage.getItem("email")?.trim();

if (!userName || !userEmail) {
  alert("Please provide your full name and email.");
  window.location.assign("../pages/sign-up.html");
} else {
  let isPasswordTouched = false;
  let isConfirmPasswordTouched = false;
  let isSignUpSuccessful = false;

  const validateConfirmPassword = () => {
    const isPasswordValid = validateInput(
      passwordInput,
      passwordHint,
      "password",
      "full",
    );

    if (!isPasswordValid) {
      hideInputHint(confirmPasswordInput, confirmPasswordHint);
      return false;
    }

    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword.trim() === "") {
      showInputHint(
        confirmPasswordInput,
        confirmPasswordHint,
        "Please confirm your password",
        "error",
      );
      return false;
    }

    if (confirmPassword !== password) {
      showInputHint(
        confirmPasswordInput,
        confirmPasswordHint,
        "Passwords do not match",
        "error",
      );
      return false;
    }

    hideInputHint(confirmPasswordInput, confirmPasswordHint);
    return true;
  };

  // Password events.
  passwordInput.addEventListener("blur", () => {
    isPasswordTouched = true;
    validateInput(passwordInput, passwordHint, "password", "full");
    if (isConfirmPasswordTouched) {
      validateConfirmPassword();
    }
  });

  passwordInput.addEventListener("input", () => {
    if (!isPasswordTouched) return;
    validateInput(passwordInput, passwordHint, "password", "full");
    if (isConfirmPasswordTouched) {
      validateConfirmPassword();
    }
  });

  // Confirm password events.
  confirmPasswordInput.addEventListener("blur", () => {
    isConfirmPasswordTouched = true;
    validateConfirmPassword();
  });

  confirmPasswordInput.addEventListener("input", () => {
    if (!isConfirmPasswordTouched) return;
    validateConfirmPassword();
  });

  // Form events handler.
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    hideFormStatus(formStatus);
    isSignUpSuccessful = false;

    isPasswordTouched = true;
    isConfirmPasswordTouched = true;

    const isValidPassword = validateInput(
      passwordInput,
      passwordHint,
      "password",
      "full",
    );

    if (!isValidPassword) {
      passwordInput.focus();
      return;
    }

    const isMatchedPassword = validateConfirmPassword();

    if (!isMatchedPassword) {
      confirmPasswordInput.focus();
      return;
    }

    formButton.disabled = true;
    showFormStatus(formStatus, "Saving simulated sign-up data...", "success");

    try {
      // Front-end simulation only: do not store passwords in sessionStorage.
      sessionStorage.setItem(
        "userCredentials",
        JSON.stringify({
          name: userName,
          email: userEmail,
        }),
      );
      sessionStorage.removeItem("name");
      sessionStorage.removeItem("email");

      showFormStatus(
        formStatus,
        "Simulated sign-up complete (saved locally; no backend account created).",
        "success",
      );
      isSignUpSuccessful = true;
    } catch (error) {
      console.error("Failed to save session:", error);
      showFormStatus(formStatus, "Simulated sign-up failed.", "error");
    } finally {
      setTimeout(() => {
        formButton.disabled = false;
        hideFormStatus(formStatus);

        confirmPasswordInput.value = "";
        hideInputHint(confirmPasswordInput, confirmPasswordHint);

        passwordInput.value = "";
        hideInputHint(passwordInput, passwordHint);

        if (isSignUpSuccessful) {
          window.location.assign("/index.html");
        } else {
          passwordInput.focus();
        }
      }, 2000);
    }
  });
}
