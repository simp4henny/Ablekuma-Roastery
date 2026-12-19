// Feature 1: Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Feature 2: Accessible Form Validation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

function setFieldError(input, message) {
  input.setAttribute("aria-invalid", "true");
  formFeedback.textContent = message;
  formFeedback.className = "form-feedback error";
  input.focus();
}

function clearFieldErrors(inputs) {
  inputs.forEach((input) => input.removeAttribute("aria-invalid"));
}

if (contactForm && formFeedback) {
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const allInputs = [nameInput, emailInput, messageInput];

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldErrors(allInputs);

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      setFieldError(nameInput, "Please enter your full name (at least 2 characters).");
      return;
    }

    if (!emailPattern.test(email)) {
      setFieldError(emailInput, "Please enter a valid email address.");
      return;
    }

    if (message.length < 10) {
      setFieldError(messageInput, "Please enter a message (at least 10 characters).");
      return;
    }

    formFeedback.textContent = `Thanks, ${name}! Your message has been validated (demo mode—no email was sent).`;
    formFeedback.className = "form-feedback success";
    contactForm.reset();
  });
}
