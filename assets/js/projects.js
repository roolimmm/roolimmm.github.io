
"use strict";

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterButtons = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

function filterProjects(category) {
    const normalized = category.trim().toLowerCase();

    filterItems.forEach(item => {
        const matches = normalized === "all" ||
            item.dataset.category === normalized;

        item.classList.toggle("active", matches);
    });

    filterButtons.forEach(button => {
        const isActive = button.textContent.trim().toLowerCase() === normalized;
        button.classList.toggle("active", isActive);
    });

    if (selectValue) {
        selectValue.textContent = category.trim();
    }
}

// Mobile Filter
if (select && selectValue) {
    select.addEventListener("click", () => {
        const isOpen = select.classList.toggle("active");
        select.setAttribute("aria-expanded", String(isOpen));
    });

    selectItems.forEach(item => {
        item.addEventListener("click", () => {
            filterProjects(item.textContent.trim());
            select.classList.remove("active");
            select.setAttribute("aria-expanded", "false");
        });
    });
}

// Desktop Filter
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterProjects(button.textContent.trim());
    });
});

// Project Data
const projectData = {
    outbreak: {
        title: "OutBreak",
        description: "OutBreak is a horror-inspired game built in Unity, developed as part of a school design project. I designed the layout of the game's map, shaping the environment and spatial flow to build tension and guide player movement, and contributed to parts of the user interface.",
        images: [
            "./assets/images/outbreak_layout.jpg",
            "./assets/images/outbreak_still1.png",
            "./assets/images/outbreak_still2.png"
        ]
    },

    rytbookstore: {
        title: "RyT Bookstore",
        description: "RyT Bookstore is a full-stack e-commerce website built using MySQL for the database and Apache Tomcat as the server environment. The site lets users browse and search for books, add items to a functional shopping cart, and complete purchases through a checkout page.",
        images: [
            "./assets/images/rytbookstore_still1.png",
            "./assets/images/rytbookstore_still2.png",
            "./assets/images/rytbookstore_still3.png"
        ]
    },

    bahoot: {
        title: "BaHoot!",
        description: "BaHoot! is a Kahoot-inspired Android mobile app. Users answer 5 trivia questions by selecting from multiple-choice options (A–D), with live statistics and results reflected on a companion web browser dashboard.",
        images: [
            "./assets/images/bahoot_still1.png",
            "./assets/images/bahoot_still2.png",
            "./assets/images/bahoot_still3.png",
            "./assets/images/bahoot_still4.png"
        ]
    },

    projectcinema: {
        title: "Razor Theatres",
        description: "Razor Theatres is a web application for browsing and booking movie tickets. It features a responsive design, user authentication, and integration with a movie database.",
        images: [
            "./assets/images/projectcinema_still1.png",
            "./assets/images/projectcinema_still2.png",
            "./assets/images/projectcinema_still3.png"
        ]
    },

    sleeploop: {
        title:"SleepLoop",
        description: "SleepLoop is a mobile app designed to help users track and improve their sleep patterns. It provides insights into sleep quality, duration, and offers personalized recommendations.",
        images: [
            "./assets/images/sleeploop_still1.png",
            "./assets/images/sleeploop_still2.png",
            "./assets/images/sleeploop_still3.png"
        ]
    }
};

// Project Modal
const modal = document.querySelector("[data-modal]");
const modalCloseBtns = document.querySelectorAll("[data-modal-close]");
const modalTitle = document.querySelector(".modal-title");
const modalDescription = document.querySelector(".modal-description");
const modalGallery = document.querySelector(".modal-gallery");
const projectLinks = document.querySelectorAll(".project-link");

// Open Project Modal
projectLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const key = this.dataset.project;
        const data = projectData[key];

        if (!data) return;

        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;

        modalGallery.innerHTML = data.images
            .map(src => `<img src="${src}" alt="${data.title}" loading="lazy">`)
            .join("");

        modal.classList.add("active");
    });
});

// Close Project Modal
modalCloseBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.classList.remove("active");
    });
});

// Image Lightbox
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector(".image-lightbox-img");
const lightboxCloseBtns = document.querySelectorAll("[data-lightbox-close]");

// Open Lightbox
modalGallery.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        lightboxImg.src = e.target.src;
        lightboxImg.alt = e.target.alt;
        lightbox.classList.add("active");
    }
});

// Close Lightbox
lightboxCloseBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
});

// Close Modal or Lightbox with Escape Key
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        if (lightbox.classList.contains("active")) {
            lightbox.classList.remove("active");
        } else {
            modal.classList.remove("active");
        }
    }
});
