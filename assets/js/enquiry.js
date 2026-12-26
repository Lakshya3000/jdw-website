// enquiry.js: validates the enquiry form and sends it to the Supabase Edge Function.

// ===== CONFIGURATION (fill in when connecting Supabase Edge Function) =====
const ENQUIRY_ENDPOINT = "";   // e.g. https://YOUR-PROJECT-REF.supabase.co/functions/v1/submit-enquiry
const SUPABASE_ANON_KEY = "";  // Public anon key only

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const statusBox = document.getElementById("form-status");
  const submitButton = document.getElementById("submit-button");

  // Pre-fill brand/product when arriving from "Enquire Now" or "Request Official Quote"
  const params = new URLSearchParams(location.search);
  if (params.get("brand") && form.brand_name) form.brand_name.value = params.get("brand");
  if (params.get("product") && form.product_name) form.product_name.value = params.get("product");

  const rules = {
    customer_name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
    phone: (v) => {
      const digits = v.replace(/\D/g, "");
      return /^[0-9+\-()\s]+$/.test(v) && digits.length >= 7 && digits.length <= 15
        ? ""
        : "Enter a valid phone number (7 to 15 digits).";
    },
    email: (v) =>
      v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
        ? ""
        : "Enter a valid email address.",
    message: (v) => (v.length > 1000 ? "Keep your message under 1000 characters." : "")
  };

  function showFieldError(name, message) {
    const input = form.elements[name];
    const errEl = document.getElementById("error-" + name);
    if (errEl) errEl.textContent = message;
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateForm() {
    let valid = true;
    for (const name in rules) {
      if (!form.elements[name]) continue;
      const message = rules[name](form.elements[name].value);
      showFieldError(name, message);
      if (message) valid = false;
    }
    return valid;
  }

  for (const name in rules) {
    if (form.elements[name]) {
      form.elements[name].addEventListener("blur", () =>
        showFieldError(name, rules[name](form.elements[name].value))
      );
    }
  }

  function showStatus(message, isSuccess = false) {
    statusBox.textContent = message;
    statusBox.classList.toggle("success", isSuccess);
    statusBox.hidden = false;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusBox.hidden = true;

    if (!validateForm()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // If Supabase endpoint is not yet configured, inform user clearly
    if (!ENQUIRY_ENDPOINT) {
      showStatus(
        "Thank you! To activate instant email delivery, connect ENQUIRY_ENDPOINT in assets/js/enquiry.js — or call us directly at +91 6299540144.",
        true
      );
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: "Bearer " + SUPABASE_ANON_KEY
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("Server returned " + response.status);
      window.location.href = "thank-you.html";
    } catch (error) {
      console.error("Enquiry failed:", error);
      showStatus("Your enquiry could not be sent right now. Please try again or call +91 6299540144.");
      submitButton.disabled = false;
      submitButton.textContent = "Submit Enquiry";
    }
  });
});
