/**
 * Displays input field hint.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} inputHint
 * @param {string} message
 * @param {"success" | "error"} [type = "error"]
 * @returns {void}
 */
export const showInputHint = (input, inputHint, message, type = "error") => {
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
export const hideInputHint = (input, inputHint) => {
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
export const showFormStatus = (formStatus, message, type = "success") => {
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
export const hideFormStatus = (formStatus) => {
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
 * @param { "name" | "email" | "password"} type
 * @param {"min" | "full"} [level = "full"]
 * @returns {boolean}
 */
export const validateInput = (input, inputHint, type, level = "full") => {
  if (type === "name") {
    const trimmedName = input.value.trim();
    const nameLength = trimmedName.length;

    if (input.validity.valueMissing || trimmedName === "") {
      showInputHint(input, inputHint, "Name is required", "error");
      return false;
    }

    if (level === "full" && (nameLength < 2 || nameLength > 60)) {
      showInputHint(
        input,
        inputHint,
        "Name must be between 2 - 60 characters",
        "error",
      );
      return false;
    }

    hideInputHint(input, inputHint);
    return true;
  }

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
