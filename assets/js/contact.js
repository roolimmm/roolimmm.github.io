
"use strict";

const contactForm = document.querySelector("[data-form]");
const formBtn = document.querySelector("[data-form-btn]");
const formSuccessMsg = document.querySelector("[data-form-success]");

let isSubmitting = false;
let successTimeout;

// Form Validation
function validateForm() {
    formBtn.disabled = isSubmitting || !contactForm.checkValidity();
}

contactForm.addEventListener("input", validateForm);

contactForm.addEventListener("reset", () => {
    setTimeout(validateForm, 0);
});

validateForm();

// Form Submission
contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (isSubmitting || !contactForm.checkValidity()) return;

    const formData = new FormData(contactForm);

    isSubmitting = true;
    validateForm();

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            contactForm.reset();
            formSuccessMsg.classList.add("active");

            // Hide success message after 5 seconds
            clearTimeout(successTimeout);

            successTimeout = setTimeout(() => {
                formSuccessMsg.classList.remove("active");
            }, 5000);
        } else {
            alert("Oops! Something went wrong. Please try again.");
        }
    } catch (error) {
        alert("Oops! Something went wrong. Please try again.");
    } finally {
        isSubmitting = false;
        validateForm();
    }
});
