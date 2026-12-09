
"use strict";

// Project Data
const projectData = {
    outbreak: {
        title: "OutBreak",
        date: "Jan 2025 - Mar 2025",
        description: "OutBreak is a horror-inspired game built in Unity, developed as part of a school design project. I designed the layout of the game's map, shaping the environment and spatial flow to build tension and guide player movement, and contributed to parts of the user interface.",
        images: [
            "./assets/images/outbreak_layout.jpg",
            "./assets/images/outbreak_still1.png",
            "./assets/images/outbreak_still2.png"
        ]
    },
    rytbookstore: {
        title: "RyT Bookstore",
        date: "Feb 2025 - Apr 2025",
        description: "RyT Bookstore is a full-stack e-commerce website built using MySQL for the database and Apache Tomcat as the server environment. The site lets users browse and search for books, add items to a functional shopping cart, and complete purchases through a checkout page.",
        images: [
            "./assets/images/rytbookstore_still1.png",
            "./assets/images/rytbookstore_still2.png",
            "./assets/images/rytbookstore_still3.png"
        ]
    },
    bahoot: {
        title: "BaHoot!",
        date: "Mar 2025 - May 2025",
        description: "BaHoot! is a Kahoot-inspired Android mobile app. Users answer 5 trivia questions by selecting from multiple-choice options (A–D), with live statistics and results reflected on a companion web browser dashboard.",
        images: [
            "./assets/images/bahoot_still1.png",
            "./assets/images/bahoot_still2.png",
            "./assets/images/bahoot_still3.png",
            "./assets/images/bahoot_still4.png"
        ]
    },
    projectcinema: {
        title: "RaZor Theatres",
        date: "Sep 2026 - Nov 2026",
        description: "RaZor Theatres is a full-stack cinema ticket booking website designed to provide a seamless booking experience. Developed using PHP and MySQL, it features a responsive user interface, movie discovery, interactive seat selection, a session-based shopping cart, and booking retrieval. \n\n The interactive wireframe illustrates the user journey from movie discovery to ticket booking, demonstrating the intended navigation and interactions across screens.",
        figma: "https://www.figma.com/proto/Syk8EMHwUzea0lIsAqeD5t/PROJECT-CINEMA?node-id=78-12&p=f&t=ZPws1JLMPTJ6HUNJ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=78%3A12",
        images: [
            "./assets/images/razor_still1.png",
            "./assets/images/razor_still2.png",
            "./assets/images/razor_still3.png",
            "./assets/images/razor_still4.png"
        ]
    },
    sleeploop: {
        title: "SleepLoop",
        date: "Aug 2026 - Present",
        description: "SleepLoop is a mobile app designed to help users track and improve their sleep patterns. It provides insights into sleep quality, duration, and offers personalized recommendations. \n Coming Soon.",
        images: []
    }  
};

// Project Modal
const modal = document.querySelector("[data-modal]");
const modalCloseBtns = document.querySelectorAll("[data-modal-close]");
const modalTitle = document.querySelector(".modal-title");
const modalDate = document.querySelector(".modal-date");
const modalDescription = document.querySelector(".modal-description");
const modalLinks = document.querySelector(".modal-links");
const modalGallery = document.querySelector(".modal-gallery");
const projectLinks = document.querySelectorAll(".project-link");

// Open Project Modal
projectLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const data = projectData[this.dataset.project];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;
        modalDate.textContent = data.date;

        modalLinks.innerHTML = data.figma
            ? `<a href="${data.figma}" class="project-external-link" target="_blank" rel="noopener noreferrer">
                <ion-icon name="logo-figma"></ion-icon>
                View Wireframe Flow
                <ion-icon name="open-outline"></ion-icon>
               </a>`
            : "";

        modalGallery.innerHTML = (data.images || [])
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
