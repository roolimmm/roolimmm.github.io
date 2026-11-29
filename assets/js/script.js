"use strict";

// Page Navigation
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

function showPage(pageName) {
    const validPage = Array.from(pages).some(
        page => page.dataset.page === pageName
    );

    if (!validPage) {
        pageName = "about";
    }

    pages.forEach(page => {
        const isActive = page.dataset.page === pageName;
        page.classList.toggle("active", isActive);
        page.hidden = !isActive;
    });

    navigationLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${pageName}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    window.scrollTo(0, 0);
}

function updatePage() {
    const pageName = window.location.hash.slice(1) || "about";
    showPage(pageName);
}

window.addEventListener("hashchange", updatePage);

updatePage();