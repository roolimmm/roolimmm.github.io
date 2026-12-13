"use strict";

// 1. Project Data
const projectData = {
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
                    images: ["./assets/images/razor_userflow.png"]
                }
            ]
        }
    },

    sleeploop: {
        title: "SleepLoop",
        date: "Aug 2026 - Present",
        description: "SleepLoop is an AI-powered mobile application developed as part of my Final Year Project. It aims to help university students and young adults better understand their sleep behaviours through wearable sleep data, personalised sleep predictions and adaptive soundscape interventions.\n\nThe project is currently in development.",
        video: "./assets/videos/sleeploop_demo.mp4",
        images: []
    },

    pendesign: {
        title: "tacto Gel Pen",
        date: "Sep 2026 - Nov 2026",
        description: "An ergonomic ballpoint pen designed for individuals who write frequently, particularly students and working adults. The design explores how the form of an everyday writing instrument can improve comfort, functionality and the overall writing experience.\n\nDeveloped using Autodesk Inventor and visualised in KeyShot, the pen features a triangular grip, contoured surfaces and a streamlined barrel.",
        images: [],
        designProcess: {
            sections: [
                {
                    title: "Design Brief",
                    description: "The project brief was to identify an existing product and explore opportunities to improve its design. I chose to redesign an everyday ballpoint pen, focusing on enhancing the writing experience for frequent writers, particularly students and working adults."
                },
                {
                    title: "Product Analysis",
                    description: "Conventional ballpoint pens were examined through syntactic, pragmatic and semantic analyses to identify opportunities for improvement in their physical form, functionality and perceived qualities.\n\nThese findings informed the development of a new design that balances comfort, practicality and visual identity.",
                    images: ["./assets/images/tacto_blueprint.jpg"]
                },
                {
                    title: "Design Development",
                    description: "The selected concept was developed through 3D modelling in Autodesk Inventor. Multiple iterations were explored to refine the triangular grip, concave finger surfaces, barrel geometry and internal assembly.\n\nParticular attention was given to creating a cohesive form while balancing ergonomic considerations, aesthetics and functionality.",
                },
                {
                    title: "Final Design",
                    description: "Tacto is designed as a dependable everyday writing companion. Its triangular grip and contoured surfaces aim to provide a comfortable and stable hold during extended writing sessions, while its threaded mechanism allows for straightforward disassembly and refill replacement.\n\nThe final design was visualised using KeyShot.",
                    imageLayout: "side-by-side",
                    images: [
                        "./assets/images/tacto_still1.png",
                        "./assets/images/tacto_still2.png"
                    ]
                }
            ]
        }
    },

    rytbookstore: {
        title: "RyT Bookstore",
        date: "Feb 2025 - Feb 2025",
        description: "RyT Bookstore is a full-stack e-commerce website built using MySQL for the database and Apache Tomcat as the server environment. The site lets users browse and search for books, add items to a functional shopping cart, and complete purchases through a checkout page.",
        images: [
            "./assets/images/rytbookstore_still1.png",
            "./assets/images/rytbookstore_still2.png",
            "./assets/images/rytbookstore_still3.png"
        ]
    },

    bahoot: {
        title: "BaHoot!",
        date: "Mar 2025 - Mar 2025",
        description: "BaHoot! is a Kahoot-inspired Android mobile app. Users answer 5 trivia questions by selecting from multiple-choice options (A–D), with live statistics and results reflected on a companion web browser dashboard.",
        images: [
            "./assets/images/bahoot_still1.png",
            "./assets/images/bahoot_still2.png",
            "./assets/images/bahoot_still3.png",
            "./assets/images/bahoot_still4.png"
        ]
    },

    outbreak: {
        title: "OutBreak",
        date: "Jan 2025 - Jan 2025",
        description: "OutBreak is a horror-inspired game built in Unity, developed as part of a school design project. I designed the layout of the game's map, shaping the environment and spatial flow to build tension and guide player movement, and contributed to parts of the user interface.",
        images: [
            "./assets/images/outbreak_layout.jpg",
            "./assets/images/outbreak_still1.png",
            "./assets/images/outbreak_still2.png"
        ]
    }
};

// 2. Project Modal Elements
const modal = document.querySelector("[data-modal]");
const modalCloseBtns = document.querySelectorAll("[data-modal-close]");
const modalContent = document.querySelector(".project-modal-content");
const modalHeader = document.querySelector(".modal-header");
const modalTitle = document.querySelector(".modal-title");
const modalDate = document.querySelector(".modal-date");
const modalDescription = document.querySelector(".modal-description");
const modalVideo = document.querySelector(".modal-video");
const modalLinks = document.querySelector(".modal-links");
const modalGallery = document.querySelector(".modal-gallery");
const projectLinks = document.querySelectorAll(".project-link");

// Design Process Elements
const modalTrack = document.querySelector(".modal-track");
const modalOverview = document.querySelector(".modal-overview");
const modalProcess = document.querySelector(".modal-process");
const designProcessBtn = document.querySelector(".design-process-btn");
const processBackBtn = document.querySelector(".process-back-btn");
const processSections = document.querySelector(".process-sections");

let activeProjectLink = null;
let hasDesignProcess = false;

// 3. Helper Function
function createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
}

// 4. Design Process Content
function renderDesignProcess(data) {
    processSections.replaceChildren();
    if (!data || !data.sections) return;
    data.sections.forEach((section, index) => {
        const sectionBlock = createElement("section", "process-section");
        const sectionNumber = createElement("span", "process-number", String(index + 1).padStart(2, "0"));
        const sectionTitle = createElement("h5", "", section.title);
        const sectionDescription = createElement("p", "", section.description);
        sectionBlock.append(sectionNumber, sectionTitle, sectionDescription);

        if (section.images && section.images.length > 0) {
            const imageContainer = createElement("div", "process-images");
            if (section.imageLayout === "side-by-side") imageContainer.classList.add("side-by-side");
            section.images.forEach((src, imageIndex) => {
                const image = document.createElement("img");
                image.alt = `${section.title} - Image ${imageIndex + 1}`;
                image.loading = "lazy";
                image.addEventListener("error", () => {
                    image.remove();
                    if (!imageContainer.children.length) imageContainer.remove();
                }, { once: true });
                image.src = src;
                imageContainer.appendChild(image);
            });
            sectionBlock.appendChild(imageContainer);
        }
        processSections.appendChild(sectionBlock);
    });
}

// 5. Modal Screen Navigation
function showModalScreen(showProcess, moveFocus = true) {
    showProcess = showProcess && hasDesignProcess;
    const isTacto = modalContent.dataset.project === "pendesign";
    modalTrack.classList.toggle("show-process", showProcess);
    modalContent.classList.toggle("expanded", showProcess && isTacto);
    modalOverview.inert = showProcess;
    modalProcess.inert = !showProcess;
    modalOverview.setAttribute("aria-hidden", String(showProcess));
    modalProcess.setAttribute("aria-hidden", String(!showProcess));

    if (showProcess) {
        modalProcess.scrollTop = 0;
        modalVideo.querySelector("video")?.pause();
    }
    if (modal.classList.contains("active")) updateModalHeight();
    if (moveFocus) {
        const target = showProcess ? processBackBtn : designProcessBtn;
        target.focus({ preventScroll: true });
    }
}
designProcessBtn.addEventListener("click", () => showModalScreen(true));
processBackBtn.addEventListener("click", () => showModalScreen(false));

// 6. Modal Height
function updateModalHeight() {
    modalTrack.style.height = "auto";
    const contentStyle = getComputedStyle(modalContent);
    const headerStyle = getComputedStyle(modalHeader);
    const availableHeight = Math.max(0,
        parseFloat(contentStyle.maxHeight) -
        parseFloat(contentStyle.paddingTop) -
        parseFloat(contentStyle.paddingBottom) -
        modalHeader.offsetHeight -
        parseFloat(headerStyle.marginBottom) - 2
    );
    const isExpanded = modalContent.classList.contains("expanded");
    const panelHeight = isExpanded ? availableHeight : Math.min(modalOverview.scrollHeight, availableHeight);
    modalTrack.style.height = `${panelHeight}px`;
    modalContent.style.setProperty("--poster-max-height", `${Math.max(0, availableHeight - 48)}px`);
}
window.addEventListener("resize", () => {
    if (modal.classList.contains("active")) updateModalHeight();
});
modalContent.addEventListener("transitionend", event => {
    if (modal.classList.contains("active") && event.target === modalContent && event.propertyName === "max-width") {
        updateModalHeight();
    }
});

// 7. Open Project Modal
projectLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        const project = this.dataset.project;
        const data = projectData[project];
        if (!data) return;
        modalContent.dataset.project = project;
        activeProjectLink = this;

        // Project Information
        modalTitle.textContent = data.title;
        modalDate.textContent = data.date;
        modalDescription.textContent = data.description;

        // External Figma Link
        modalLinks.innerHTML = "";
        if (data.figma) {
            modalLinks.innerHTML = `
                <a href="${data.figma}" class="project-external-link" target="_blank" rel="noopener noreferrer">
                    <ion-icon name="logo-figma"></ion-icon>
                    View Wireframe Flow
                    <ion-icon name="open-outline"></ion-icon>
                </a>
            `;
        }

        // Project Video
        modalVideo.querySelector("video")?.pause();
        modalVideo.replaceChildren();
        if (data.video) {
            const video = document.createElement("video");
            video.src = data.video;
            video.controls = true;
            video.playsInline = true;
            video.preload = "metadata";
            video.setAttribute("aria-label", `${data.title} demonstration video`);
            const caption = createElement("p", "video-caption", `${data.title} — Application Demonstration`);
            video.addEventListener("loadedmetadata", () => {
                if (modal.classList.contains("active") && modalVideo.contains(video)) updateModalHeight();
            });
            video.addEventListener("error", () => {
                if (!modalVideo.contains(video)) return;
                modalVideo.replaceChildren(createElement("p", "video-caption", "The demonstration video is currently unavailable."));
                if (modal.classList.contains("active")) updateModalHeight();
            }, { once: true });
            modalVideo.append(video, caption);
        }

        // Project Image Gallery
        modalGallery.innerHTML = (data.images || [])
            .map(src => `<img src="${src}" alt="${data.title}" loading="lazy">`)
            .join("");

        // Design Process Availability
        hasDesignProcess = Boolean(data.designProcess?.sections?.length);
        designProcessBtn.hidden = !hasDesignProcess;
        modalProcess.hidden = !hasDesignProcess;
        renderDesignProcess(data.designProcess);

        // Open Modal and Reset Scroll Positions
        showModalScreen(false, false);
        modal.classList.add("active");
        updateModalHeight();
        modalOverview.scrollTop = 0;
        modalProcess.scrollTop = 0;
        modalGallery.scrollLeft = 0;
        modal.querySelector(".project-modal-close-btn").focus({ preventScroll: true });
    });
});

// 8. Close Project Modal
function closeModal() {
    const video = modalVideo.querySelector("video");
    if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
    }
    modalVideo.replaceChildren();
    modal.classList.remove("active");
    showModalScreen(false, false);
    delete modalContent.dataset.project;
    modalContent.style.removeProperty("--poster-max-height");
    activeProjectLink?.focus({ preventScroll: true });
}
modalCloseBtns.forEach(button => button.addEventListener("click", closeModal));

// 9. Image Lightbox
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector(".image-lightbox-img");
const lightboxCloseBtns = document.querySelectorAll("[data-lightbox-close]");

modalContent.addEventListener("click", event => {
    if (event.target.matches(".modal-gallery img, .process-images img")) {
        lightboxImg.src = event.target.src;
        lightboxImg.alt = event.target.alt;
        lightbox.classList.add("active");
    }
});
function closeLightbox() {
    lightbox.classList.remove("active");
}
lightboxCloseBtns.forEach(button => button.addEventListener("click", closeLightbox));

// 10. Keyboard Controls
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (document.fullscreenElement) return;
        if (lightbox.classList.contains("active")) closeLightbox();
        else if (modal.classList.contains("active")) closeModal();
    }
});