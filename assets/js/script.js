
"use strict";

// Page Navigation
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Portfolio Categories
const projectItems = document.querySelectorAll(".project-item");
const portfolioTitle = document.querySelector("[data-portfolio-title]");
const portfolioIntro = document.querySelector(".portfolio-intro");
const viewAllProjects = document.querySelector(".view-all-projects");

const categoryTitles = {
    "ui-ux-design": "UI/UX Design",
    "product-design": "Product Design",
    "software-development": "Software Development"
};

let currentPage = "";

// Display Selected Page
function showPage(pageName) {
    const validPage = Array.from(pages).some(page => page.dataset.page === pageName);
    if (!validPage) pageName = "portfolio";

    pages.forEach(page => {
        const isActive = page.dataset.page === pageName;
        page.classList.toggle("active", isActive);
        page.hidden = !isActive;
    });

    navigationLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${pageName}`;
        link.classList.toggle("active", isActive);

        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}

// Display Selected Project Category
function showProjects(category) {
    const validCategory = Object.hasOwn(categoryTitles, category);
    const selectedCategory = validCategory ? category : "";

    portfolioTitle.textContent = validCategory
        ? categoryTitles[selectedCategory]
        : "Selected Work";

    portfolioTitle.hidden = !validCategory;
    portfolioIntro.hidden = validCategory;
    viewAllProjects.hidden = !validCategory;

    projectItems.forEach(item => {
        const categories = (item.dataset.categories || "").split(" ");
        item.hidden = selectedCategory !== "" && !categories.includes(selectedCategory);
    });
}

// Handle URL Navigation
function updatePage() {
    const hash = window.location.hash.slice(1) || "portfolio";
    const [requestedPage, category] = hash.split("/");

    const pageName = Array.from(pages).some(page => page.dataset.page === requestedPage)
        ? requestedPage
        : "portfolio";

    const pageChanged = currentPage !== pageName;

    if (pageChanged) {
        showPage(pageName);
        currentPage = pageName;
    }

    if (pageName === "portfolio") {
        showProjects(category);
    }

    if (pageChanged) {
        window.scrollTo(0, 0);
    }
}

// View All Projects
viewAllProjects.addEventListener("click", event => {
    event.preventDefault();

    window.history.pushState(null, "", "#portfolio");
    updatePage();
});

// Navigation Events
window.addEventListener("hashchange", updatePage);
window.addEventListener("popstate", updatePage);

updatePage();
