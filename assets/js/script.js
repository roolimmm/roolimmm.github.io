
"use strict";

// ==========================================
// PORTFOLIO FILTERS
// ==========================================

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterButtons = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

// Filter projects by category
function filterProjects(category) {
    filterItems.forEach((item) => {
        const matches =
            category === "all" ||
            category === item.dataset.category;

        item.classList.toggle("active", matches);
    });

    // Update desktop filter buttons
    filterButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.textContent.trim().toLowerCase() === category
        );
    });
}

// Mobile dropdown
if (select && selectValue) {
    select.addEventListener("click", () => {
        select.classList.toggle("active");
    });

    selectItems.forEach((item) => {
        item.addEventListener("click", () => {
            const category = item.textContent.trim();

            selectValue.textContent = category;
            select.classList.remove("active");

            filterProjects(category.toLowerCase());
        });
    });
}

// Desktop filter buttons
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.textContent.trim();

        if (selectValue) {
            selectValue.textContent = category;
        }

        filterProjects(category.toLowerCase());
    });
});


// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const form = document.querySelector("[data-form]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {
    function validateForm() {
        formBtn.disabled = !form.checkValidity();
    }

    form.addEventListener("input", validateForm);

    validateForm();
}
