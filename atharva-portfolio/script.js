/* =========================================================
   Portfolio interactivity
   - Sticky navbar shadow on scroll
   - Mobile menu toggle
   - Dark/light theme toggle (persisted in localStorage)
   - Animated typing effect
   - Skills + projects + experience rendered from data
   - Scroll reveal animations
   - Scroll-to-top button
   - Contact form fake submit
   ========================================================= */

/* ---------- DATA ---------- */
const SKILLS = [
  { name: "HTML5",        icon: "fa-brands fa-html5",          level: 95, color: "#E34F26" },
  { name: "CSS3",         icon: "fa-brands fa-css3-alt",       level: 92, color: "#1572B6" },
  { name: "JavaScript",   icon: "fa-brands fa-js",             level: 90, color: "#F7DF1E" },
  { name: "TypeScript",   icon: "fa-solid fa-code",            level: 85, color: "#3178C6" },
  { name: "React.js",     icon: "fa-brands fa-react",          level: 92, color: "#61DAFB" },
  { name: "Next.js",      icon: "fa-solid fa-n",               level: 80, color: "#ffffff" },
  { name: "Tailwind CSS", icon: "fa-solid fa-wind",            level: 90, color: "#38BDF8" },
  { name: "Bootstrap",    icon: "fa-brands fa-bootstrap",      level: 85, color: "#7952B3" },
  { name: "Git",          icon: "fa-brands fa-git-alt",        level: 88, color: "#F05032" },
  { name: "GitHub",       icon: "fa-brands fa-github",         level: 88, color: "#ffffff" },
  { name: "Node.js",      icon: "fa-brands fa-node-js",        level: 75, color: "#83CD29" },
  { name: "Figma",        icon: "fa-brands fa-figma",          level: 78, color: "#F24E1E" },
];

const PROJECTS = [
  {
    title: "Weather App",
    desc: "Real-time weather forecasts powered by the OpenWeather API with hourly + 7-day breakdowns and location search.",
    tags: ["HTML", "CSS", "JS", "REST API"],
    gradient: "linear-gradient(135deg, rgba(59,130,246,.3), rgba(34,211,238,.2))",
    emoji: "🌦️",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
  {
    title: "Chat Application UI",
    desc: "A modern chat interface with threads, reactions, typing indicators, and dark mode — fully responsive.",
    tags: ["HTML", "CSS", "JS"],
    gradient: "linear-gradient(135deg, rgba(168,85,247,.3), rgba(244,114,182,.2))",
    emoji: "💬",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
  {
    title: "Portfolio Website",
    desc: "This very site! Built with vanilla HTML, CSS, and JavaScript with smooth animations and a custom design system.",
    tags: ["HTML", "CSS", "JS"],
    gradient: "linear-gradient(135deg, rgba(217,70,239,.3), rgba(139,92,246,.2))",
    emoji: "🎨",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
  {
    title: "To-Do App",
    desc: "Minimal task manager with drag-and-drop, categories, and persistent storage. Keyboard-first design.",
    tags: ["JS", "LocalStorage", "DnD"],
    gradient: "linear-gradient(135deg, rgba(16,185,129,.3), rgba(45,212,191,.2))",
    emoji: "✅",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
  {
    title: "Movie Explorer",
    desc: "Browse trending movies with TMDB API. Includes search, filters, watchlist, and detailed movie pages.",
    tags: ["JS", "TMDB API", "CSS"],
    gradient: "linear-gradient(135deg, rgba(245,158,11,.3), rgba(251,146,60,.2))",
    emoji: "🎬",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
  {
    title: "Crypto Dashboard",
    desc: "Live cryptocurrency prices with charts, market cap rankings, and a personalized portfolio tracker.",
    tags: ["JS", "Chart.js", "CoinGecko"],
    gradient: "linear-gradient(135deg, rgba(244,63,94,.3), rgba(239,68,68,.2))",
    emoji: "📈",
    live: "#",
    repo: "https://github.com/yatharva2006",
  },
];

const EXPERIENCE = [
  {
    icon: "fa-solid fa-briefcase",
    role: "Frontend Developer Intern",
    org: "TechNova Solutions",
    period: "Jun 2024 – Present",
    desc: "Building components for an internal admin dashboard. Improved page-load by 40% via code-splitting and lazy loading.",
  },
  {
    icon: "fa-solid fa-graduation-cap",
    role: "Full-Stack Web Development Bootcamp",
    org: "Coding Ninjas",
    period: "Jan 2024 – May 2024",
    desc: "Hands-on training in React, Node.js, and modern tooling. Built 6 projects from scratch including a live e-commerce app.",
  },
  {
    icon: "fa-solid fa-award",
    role: "Open-Source Contributor",
    org: "Hacktoberfest 2023",
    period: "Oct 2023",
    desc: "Merged 5 PRs across React and design-system repos. Earned official Hacktoberfest badge.",
  },
];

/* ---------- RENDER ---------- */
const skillsGrid = document.getElementById("skillsGrid");
SKILLS.forEach((s) => {
  const card = document.createElement("div");
  card.className = "skill-card glass reveal";
  card.innerHTML = `
    <div class="skill-top">
      <div class="skill-name">
        <i class="${s.icon}" style="color:${s.color}"></i>
        <span>${s.name}</span>
      </div>
      <span class="skill-percent">${s.level}%</span>
    </div>
    <div class="skill-bar"><div class="skill-fill" data-level="${s.level}"></div></div>
  `;
  skillsGrid.appendChild(card);
});

const projectsGrid = document.getElementById("projectsGrid");
PROJECTS.forEach((p) => {
  const card = document.createElement("article");
  card.className = "project-card glass reveal";
  card.innerHTML = `
    <div class="project-thumb" style="background:${p.gradient}">
      <span>${p.emoji}</span>
    </div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="project-actions">
        <a class="btn btn-primary" href="${p.live}" target="_blank" rel="noreferrer">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Live demo
        </a>
        <a class="icon-btn glass" href="${p.repo}" target="_blank" rel="noreferrer" aria-label="GitHub">
          <i class="fa-brands fa-github"></i>
        </a>
      </div>
    </div>
  `;
  projectsGrid.appendChild(card);
});

const timeline = document.getElementById("timeline");
EXPERIENCE.forEach((e) => {
  const item = document.createElement("div");
  item.className = "tl-item reveal";
  item.innerHTML = `
    <span class="tl-icon"><i class="${e.icon}"></i></span>
    <div class="tl-content glass">
      <span class="tl-period">${e.period}</span>
      <h3>${e.role}</h3>
      <p class="tl-org">${e.org}</p>
      <p class="tl-desc">${e.desc}</p>
    </div>
  `;
  timeline.appendChild(item);
});

/* ---------- NAVBAR ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  document.getElementById("scrollTop").classList.toggle("show", window.scrollY > 500);
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const icon = menuToggle.querySelector("i");
  icon.className = navLinks.classList.contains("open") ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.querySelector("i").className = "fa-solid fa-bars";
  })
);

/* ---------- THEME TOGGLE ---------- */
const themeToggle = document.getElementById("themeToggle");
const stored = localStorage.getItem("theme");
if (stored === "light") document.documentElement.classList.add("light");
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");
  const isLight = document.documentElement.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  updateThemeIcon();
});
function updateThemeIcon() {
  const isLight = document.documentElement.classList.contains("light");
  themeToggle.querySelector("i").className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
}

/* ---------- TYPING EFFECT ---------- */
const phrases = [
  "Frontend Developer",
  "React Specialist",
  "UI Engineer",
  "JavaScript Enthusiast",
];
const typingEl = document.getElementById("typing");
let pIdx = 0, cIdx = 0, deleting = false;

function tick() {
  const current = phrases[pIdx];
  if (!deleting && cIdx === current.length) {
    setTimeout(() => { deleting = true; tick(); }, 1500);
    return;
  }
  if (deleting && cIdx === 0) {
    deleting = false;
    pIdx = (pIdx + 1) % phrases.length;
  }
  cIdx += deleting ? -1 : 1;
  typingEl.textContent = current.slice(0, cIdx);
  setTimeout(tick, deleting ? 50 : 100);
}
tick();

/* ---------- SCROLL REVEAL (animate skill bars when in view) ---------- */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = bar.dataset.level + "%";
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".skill-card").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".skill-fill").forEach((b) => (b.style.width = b.dataset.level + "%"));
}

/* ---------- SCROLL TO TOP ---------- */
document.getElementById("scrollTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- CONTACT FORM ---------- */
const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Message sent!</span>';
  form.reset();
  setTimeout(() => {
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send message</span>';
  }, 3500);
});

/* ---------- FOOTER YEAR ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
