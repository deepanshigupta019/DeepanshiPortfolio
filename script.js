/* --- Case Study Data --- */
const projectData = {
    auth: {
        title: "Login / Sign Up Page",
        heroImg: "assets/login-main-auth.png",
        figmaLink: "https://www.figma.com/design/4XwXRgLdBF5Y3TbzVXLUBY/Untitled?node-id=0-1&m=dev&t=pKTGUwoA9RTQWo9h-1",
        overview: "A clean and modern authentication UI designed to make login and registration simple, friendly, and easy to understand.",
        problem: "Users often find registration processes daunting or cluttered. The goal was to strip away cognitive load and provide a high-trust experience.",
        goals: [
            "Make the authentication flow easy to understand",
            "Create a clean and minimal interface",
            "Use strong CTA buttons for user actions",
            "Add social login options for faster access",
            "Maintain consistent spacing, color, and typography"
        ],
        decisions: [
            "Social login icons are placed near the top for faster access",
            "Rounded input fields create a softer and more modern feel",
            "Password visibility icon improves usability",
            "CTA buttons use high contrast to guide user action"
        ],
        outcome: "The final UI presents a clean, modern, and beginner-friendly authentication flow.",
        colors: ["#7D83FF", "#D9D8FF", "#F8F8F8", "#1E1E1E"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        screens: [
            "assets/welcome-screen.png",
            "assets/signup-screen-1.png",
            "assets/signup-screen-2.png",
            "assets/login-screen.png"
        ]
    },
    donut: {
        title: "Donut Ordering Landing Page",
        heroImg: "assets/strawberry-donut.png",
        figmaLink: "https://www.figma.com/design/N8yvm15tsm99zpDL8UAmny/Donuts?m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "This project is a modern and visually engaging donut ordering landing page designed to create a playful and attractive food browsing experience.",
        problem: "Designing for food products requires striking a balance between high-impact visuals and functional navigation.",
        goals: [
            "Create visually attractive product presentation",
            "Improve focus on featured donut flavors",
            "Build a playful and modern food brand feel",
            "Use flavor-based color themes for visual variation"
        ],
        decisions: [
            "Used oversized product images to improve engagement",
            "Added flavor previews for quick browsing",
            "Used high-contrast CTA buttons for ordering actions",
            "Added floating ingredients for a playful experience"
        ],
        outcome: "The final landing page creates a modern and visually rich donut browsing experience.",
        colors: ["#F7C7D0", "#FF4F74", "#4A1F14", "#E8C9A8"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        screens: [
            "assets/vanilla-donut.png",
            "assets/chocolate-donut.png",
            "assets/strawberry-donut.png"
        ]
    },
    shopper: {
        title: "Shopper – Clothing Ecommerce",
        heroImg: "assets/clothing-site-design.png",
        figmaLink: "https://www.figma.com/design/uW94HirlnnnaAbadWU3spM/Untitled?node-id=0-1&m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "This project is a modern fashion ecommerce website concept designed to create a visually bold and engaging shopping experience.",
        problem: "Modern fashion audiences demand a shopping experience that feels as premium as the clothes themselves.",
        goals: [
            "Create a premium fashion-focused interface",
            "Improve product showcase visibility",
            "Use strong visual hierarchy for featured products",
            "Create a visually memorable brand identity"
        ],
        decisions: [
            "Used minimal navigation to reduce clutter",
            "Highlighted active menu sections using yellow indicators",
            "Large product visuals improve browsing experience",
            "Added visual contrast between products and background"
        ],
        outcome: "The final ecommerce interface creates a stylish and modern fashion browsing experience.",
        colors: ["#000000", "#F5F233", "#F8D2DC", "#FFFFFF"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        screens: [
            "assets/arrival.png",
            "assets/product.png",
            "assets/new-drop.png"
        ]
    },
    comicverse: {
        title: "ComicVerse – Reading App",
        heroImg: "assets/comics.png",
        figmaLink: "https://www.figma.com/design/jxArERw9W6ADAf8QZTGqdj/login?m=dev&t=dwrYYm5jWXvZMngc-1",
        overview: "ComicVerse is a modern manga reading web app designed to provide users with a clean and organized reading experience.",
        problem: "Comic readers often struggle with cluttered interfaces. The goal was to provide a unified space.",
        goals: [
            "Simplify comic browsing and navigation",
            "Create an organized library management system",
            "Improve readability and visual hierarchy",
            "Add support for source extensions"
        ],
        decisions: [
            "Used bottom navigation for easier one-hand interaction",
            "Added category filtering for manga/manhwa organization",
            "Used large thumbnails to improve discoverability",
            "Maintained minimal visual clutter for reading focus"
        ],
        outcome: "The final web app delivers a modern and organized comic reading experience.",
        colors: ["#7D83FF", "#F5F5F5", "#1E1E1E", "#E9E9F5"],
        fonts: ["Poppins Bold", "Poppins Regular"],
        tools: "Figma",
        screens: [
            "assets/extenions.png",
            "assets/homescreen.png",
            "assets/library.png",
            "assets/login-page.png",
            "assets/welcome-page.png"
        ]
    }
};

/* --- UI Logic --- */
const mainView = document.getElementById('main-portfolio');
const caseStudyView = document.getElementById('case-study-view');
const mainNav = document.getElementById('main-nav');
const dynamicContent = document.getElementById('cs-dynamic-content');

function openCaseStudy(id) {
    const data = projectData[id];
    if (!data) return;

    const goalsList = data.goals.map(g => `<li>${g}</li>`).join('');
    const uxList = data.decisions.map(d => `<li>${d}</li>`).join('');
    const screenGallery = data.screens.map(s => `
        <div class="gallery-item" style="max-width: ${id === 'comicverse' || id === 'auth' ? '320px' : '100%'}; margin: 0 auto;">
            <img src="${s}" class="gallery-img" loading="lazy">
        </div>
    `).join('');

    dynamicContent.innerHTML = `
        <div class="cs-hero">
            <img src="${data.heroImg}" class="cs-hero-img">
            <div class="cs-header-content">
                <h1 style="font-size: clamp(2rem, 6vw, 3.5rem); margin-bottom: 0.8rem; line-height: 1.1; font-weight: 700;">${data.title}</h1>
                <div style="display: flex; flex-wrap: wrap; gap: 15px; align-items: center;">
                    <div class="skill-pill" style="font-size: 0.7rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);">${data.tools}</div>
                    <a href="${data.figmaLink}" target="_blank" class="btn-case" style="margin-top: 0; padding: 10px 20px; font-size: 0.8rem; background: #8b5cf6; color: #fff;">View Figma Project ↗</a>
                </div>
            </div>
        </div>
        <div class="cs-container">
            <aside class="cs-sidebar">
                <a href="#overview" class="cs-nav-item">Overview</a>
                <a href="#process" class="cs-nav-item">Process</a>
                <a href="#design-system" class="cs-nav-item">Design System</a>
                <a href="#ui-screens" class="cs-nav-item">Showcase</a>
            </aside>
            <main class="cs-content">
                <section id="overview" class="cs-section">
                    <h3>Project Overview</h3>
                    <p>${data.overview}</p>
                </section>
                <section id="process" class="cs-section">
                    <h3>The Problem & Objective</h3>
                    <p>${data.problem}</p>
                    <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem; color: #fff;">Design Goals</h4>
                    <ul style="color: var(--text-secondary); padding-left: 1.2rem;">${goalsList}</ul>
                    <h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem; color: #fff;">UX Decisions</h4>
                    <ul style="color: var(--text-secondary); padding-left: 1.2rem;">${uxList}</ul>
                </section>
                <section id="design-system" class="cs-section">
                    <h3>Design System</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
                        <div class="card" style="padding: 1.5rem;">
                            <small style="color: var(--text-secondary); display: block; margin-bottom: 1rem;">Color Palette</small>
                            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                                ${data.colors.map(c => `<div style="width: 50px; height: 50px; border-radius: 12px; background: ${c}; border: 1px solid rgba(255,255,255,0.1); font-size: 7px; display: flex; align-items: flex-end; padding: 4px; color: ${c === '#FFFFFF' ? '#000' : '#fff'}">${c}</div>`).join('')}
                            </div>
                        </div>
                        <div class="card" style="padding: 1.5rem;">
                            <small style="color: var(--text-secondary); display: block; margin-bottom: 0.5rem;">Typography</small>
                            <span style="font-weight: 700; font-size: 1.5rem;">${data.fonts[0]}</span>
                            <p style="font-size: 0.9rem; color: var(--text-secondary);">${data.fonts[1]} for body text.</p>
                        </div>
                    </div>
                </section>
                <section id="ui-screens" class="cs-section">
                    <h3>Showcase Gallery</h3>
                    <div class="image-gallery">${screenGallery}</div>
                </section>
            </main>
        </div>
    `;
    
    mainView.classList.add('fade-out');
    mainNav.style.transform = 'translateY(-100%)';
    setTimeout(() => {
        mainView.classList.add('hidden');
        caseStudyView.style.display = 'block';
        window.scrollTo(0, 0);
    }, 500);
}

function closeCaseStudy() {
    caseStudyView.style.display = 'none';
    mainView.classList.remove('hidden');
    mainNav.style.transform = 'translateY(0)';
    setTimeout(() => mainView.classList.remove('fade-out'), 50);
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if (entry.target.tagName === 'SECTION') {
                const links = document.querySelectorAll('.nav-links a');
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) link.classList.add('active');
                });
            }
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .reveal').forEach(el => revealObserver.observe(el));

window.onload = () => {
    const about = document.getElementById('about');
    if (about) {
        about.classList.add('active');
        about.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }
};