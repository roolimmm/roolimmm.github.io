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
        description: "SleepLoop is an AI-powered mobile application developed as part of my Final Year Project. It aims to help university students and young adults better understand their sleep behaviours through wearable sleep data, personalised sleep predictions and adaptive soundscape interventions.\n\nThe project is currently in development.",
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
                    images: []
                },
                {
                    title: "Design Development",
                    description: "The selected concept was developed through 3D modelling in Autodesk Inventor. Multiple iterations were explored to refine the triangular grip, concave finger surfaces, barrel geometry and internal assembly.\n\nParticular attention was given to creating a cohesive form while balancing ergonomic considerations, aesthetics and functionality.",
                    images: []
                },
                {
                    title: "Final Design",
                    description: "Tacto is designed as a dependable everyday writing companion. Its triangular grip and contoured surfaces aim to provide a comfortable and stable hold during extended writing sessions, while its threaded mechanism allows for straightforward disassembly and refill replacement.\n\nThe final design was visualised using KeyShot.",
                    images: []
                }
            ]
        }
    },

    mllm: {
        title: "Crowd-Aware Spatial Navigation with Tool-Augmented MLLMs",
        date: "Sep 2026 - Nov 2026",
        description: "A Multimodal Large Language Model project exploring how crowd information can support more accessible and context-aware navigation in urban environments.\n\nThe proposed system integrates crowd estimation, route planning and multimodal language models to generate navigation guidance that considers crowd concentration and individual mobility needs. The project also explores the importance of reliable AI-generated guidance and user confirmation in safety-sensitive situations.",
        images: []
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

    outbreak: {
        title: "OutBreak",
        date: "Jan 2025 - Mar 2025",
        description: "OutBreak is a horror-inspired game built in Unity, developed as part of a school design project. I designed the layout of the game's map, shaping the environment and spatial flow to build tension and guide player movement, and contributed to parts of the user interface.",
        images: [
            "./assets/images/outbreak_layout.jpg",
            "./assets/images/outbreak_still1.png",
            "./assets/images/outbreak_still2.png"
        ]
    }
};