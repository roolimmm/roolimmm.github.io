"use strict";

// ==================================================
// 1. PROJECT DATA
// ==================================================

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
        description: "RaZor Theatres is a full-stack cinema ticket booking website designed to provide a seamless booking experience. Developed using PHP and MySQL, it features a responsive user interface, movie discovery, interactive seat selection, a session-based shopping cart, and booking retrieval.\n\nThe interactive wireframe illustrates the user journey from movie discovery to ticket booking, demonstrating the intended navigation and interactions across screens.",

        figma: "https://www.figma.com/proto/Syk8EMHwUzea0lIsAqeD5t/PROJECT-CINEMA?node-id=78-12&p=f&t=ZPws1JLMPTJ6HUNJ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=78%3A12",

        images: [
            "./assets/images/razor_still1.png",
            "./assets/images/razor_still2.png",
            "./assets/images/razor_still3.png",
            "./assets/images/razor_still4.png"
        ],

        designProcess: {
            sections: [
                {
                    title: "Design Brief",
                    description: "The project brief was to design and develop a web portal for booking cinema tickets or theatre shows. We chose to develop a cinema booking platform, focusing on creating an intuitive booking experience."
                },
                {
                    title: "Competitive Analysis",
                    description: "I explored existing cinema websites to understand common interface layouts and navigation structures. I observed that many websites featured visually cluttered homepages, which could distract users from their primary objective of finding and booking a movie.\n\nThis informed my decision to design a cleaner, more focused homepage that prioritises movie discovery and provides direct access to movies."
                },
                {
                    title: "User Journey",
                    description: "Rather than restricting users to a single booking pathway, the website accommodates different browsing intentions. Users can access movies directly from the homepage, explore the movie catalogue, or browse screenings based on their preferred theatre location.",

                    images: [
                        "./assets/images/razor_userflow.png"
                    ]
                }
            ]
        }
    },

    sleeploop: {
        title: "SleepLoop",
        date: "Aug 2026 - Present",
        description: "SleepLoop is a mobile app designed to help users track and improve their sleep patterns. It provides insights into sleep quality, duration, and offers personalized recommendations.\n\nComing Soon.",
        images: []
    }
};


// ==================================================
// 2. PROJECT MODAL ELEMENTS
// ==================================================

const modal = document.querySelector("[data-modal]");
const modalCloseBtns = document.querySelectorAll("[data-modal-close]");

const modalContent = document.querySelector(".project-modal-content");
const modalHeader = document.querySelector(".modal-header");

const modalTitle = document.querySelector(".modal-title");
const modalDate = document.querySelector(".modal-date");
const modalDescription = document.querySelector(".modal-description");
const modalLinks = document.querySelector(".modal-links");
const modalGallery = document.querySelector(".modal-gallery");

const projectLinks = document.querySelectorAll(".project-link");

// Design process elements
const modalTrack = document.querySelector(".modal-track");
const modalOverview = document.querySelector(".modal-overview");
const modalProcess = document.querySelector(".modal-process");

const designProcessBtn = document.querySelector(".design-process-btn");
const processBackBtn = document.querySelector(".process-back-btn");
const processSections = document.querySelector(".process-sections");

let activeProjectLink = null;
let hasDesignProcess = false;


// ==================================================
// 3. HELPER FUNCTION
// ==================================================

function createElement(tag, className, content) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content !== undefined) {
        element.textContent = content;
    }

    return element;
}


// ==================================================
// 4. DESIGN PROCESS CONTENT
// ==================================================

function renderDesignProcess(data) {

    // Clear previous project content
    processSections.replaceChildren();

    if (!data || !data.sections) {
        return;
    }

    data.sections.forEach((section, index) => {

        const sectionBlock = createElement(
            "section",
            "process-section"
        );

        // Section number
        const sectionNumber = createElement(
            "span",
            "process-number",
            String(index + 1).padStart(2, "0")
        );

        // Section title
        const sectionTitle = createElement(
            "h5",
            "",
            section.title
        );

        // Section description
        const sectionDescription = createElement(
            "p",
            "",
            section.description
        );

        sectionBlock.append(
            sectionNumber,
            sectionTitle,
            sectionDescription
        );

        // Optional images for each design process section
        if (section.images && section.images.length > 0) {

            const imageContainer = createElement(
                "div",
                "process-images"
            );

            section.images.forEach(src => {

                const image = document.createElement("img");

                image.alt = section.title;
                image.loading = "lazy";

                // Hide image if the file does not exist
                image.addEventListener("error", () => {

                    image.remove();

                    if (!imageContainer.children.length) {
                        imageContainer.remove();
                    }

                }, { once: true });

                image.src = src;

                imageContainer.appendChild(image);
            });

            sectionBlock.appendChild(imageContainer);
        }

        processSections.appendChild(sectionBlock);
    });
}


// ==================================================
// 5. MODAL SCREEN NAVIGATION
// ==================================================

function showModalScreen(showProcess, moveFocus = true) {

    showProcess = showProcess && hasDesignProcess;

    modalTrack.classList.toggle(
        "show-process",
        showProcess
    );

    // Prevent interaction with the inactive panel
    modalOverview.inert = showProcess;
    modalProcess.inert = !showProcess;

    modalOverview.setAttribute(
        "aria-hidden",
        String(showProcess)
    );

    modalProcess.setAttribute(
        "aria-hidden",
        String(!showProcess)
    );

    if (showProcess) {
        modalProcess.scrollTop = 0;
    }

    if (moveFocus) {

        const target = showProcess
            ? processBackBtn
            : designProcessBtn;

        target.focus({ preventScroll: true });
    }
}

// Navigate to Design Process
designProcessBtn.addEventListener("click", () => {
    showModalScreen(true);
});

// Return to Project Overview
processBackBtn.addEventListener("click", () => {
    showModalScreen(false);
});


// ==================================================
// 6. MODAL HEIGHT
// ==================================================

function updateModalHeight() {

    modalTrack.style.height = "auto";

    const contentStyle = getComputedStyle(modalContent);
    const headerStyle = getComputedStyle(modalHeader);

    const availableHeight =
        parseFloat(contentStyle.maxHeight) -
        parseFloat(contentStyle.paddingTop) -
        parseFloat(contentStyle.paddingBottom) -
        modalHeader.offsetHeight -
        parseFloat(headerStyle.marginBottom) -
        2;

    const panelHeight = Math.min(
        modalOverview.scrollHeight,
        Math.max(100, availableHeight)
    );

    modalTrack.style.height = `${panelHeight}px`;
}

// Update modal height when screen size changes
window.addEventListener("resize", () => {

    if (modal.classList.contains("active")) {
        updateModalHeight();
    }
});


// ==================================================
// 7. OPEN PROJECT MODAL
// ==================================================

projectLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const project = this.dataset.project;
        const data = projectData[project];

        if (!data) {
            return;
        }

        activeProjectLink = this;

        // Project information
        modalTitle.textContent = data.title;
        modalDate.textContent = data.date;
        modalDescription.textContent = data.description;

        // External Figma link
        modalLinks.innerHTML = "";

        if (data.figma) {

            modalLinks.innerHTML = `
                <a href="${data.figma}"
                   class="project-external-link"
                   target="_blank"
                   rel="noopener noreferrer">

                    <ion-icon name="logo-figma"></ion-icon>

                    View Wireframe Flow

                    <ion-icon name="open-outline"></ion-icon>
                </a>
            `;
        }

        // Project image gallery
        modalGallery.innerHTML = (data.images || [])
            .map(src => `
                <img
                    src="${src}"
                    alt="${data.title}"
                    loading="lazy"
                >
            `)
            .join("");

        // Check whether the project has design process content
        hasDesignProcess = Boolean(
            data.designProcess?.sections?.length
        );

        // Show button only when content is available
        designProcessBtn.hidden = !hasDesignProcess;
        modalProcess.hidden = !hasDesignProcess;

        // Generate design process content
        renderDesignProcess(data.designProcess);

        // Reset to Overview
        showModalScreen(false, false);

        // Open modal
        modal.classList.add("active");

        // Maintain consistent modal height
        updateModalHeight();

        // Reset scroll positions
        modalOverview.scrollTop = 0;
        modalProcess.scrollTop = 0;
        modalGallery.scrollLeft = 0;

        modal.querySelector(
            ".project-modal-close-btn"
        ).focus();
    });
});


// ==================================================
// 8. CLOSE PROJECT MODAL
// ==================================================

function closeModal() {

    modal.classList.remove("active");

    // Reset to Overview for the next project
    showModalScreen(false, false);

    // Return focus to selected project
    activeProjectLink?.focus({
        preventScroll: true
    });
}

modalCloseBtns.forEach(button => {
    button.addEventListener("click", closeModal);
});


// ==================================================
// 9. IMAGE LIGHTBOX
// ==================================================

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector(".image-lightbox-img");
const lightboxCloseBtns = document.querySelectorAll("[data-lightbox-close]");

// Enable image enlargement for both the Overview
// and Design Process screens
modalContent.addEventListener("click", event => {

    if (
        event.target.matches(
            ".modal-gallery img, .process-images img"
        )
    ) {

        lightboxImg.src = event.target.src;
        lightboxImg.alt = event.target.alt;

        lightbox.classList.add("active");
    }
});

function closeLightbox() {
    lightbox.classList.remove("active");
}

lightboxCloseBtns.forEach(button => {
    button.addEventListener("click", closeLightbox);
});


// ==================================================
// 10. KEYBOARD CONTROLS
// ==================================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (lightbox.classList.contains("active")) {
            closeLightbox();
        }

        else if (modal.classList.contains("active")) {
            closeModal();
        }
    }
});