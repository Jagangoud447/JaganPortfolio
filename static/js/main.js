
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});


// ==========================================
// SCROLL PROGRESS AND ACTIVE NAVIGATION
// ==========================================

const progress = document.getElementById("scrollProgress");
const sections = [...document.querySelectorAll("main section[id]")];

function onScroll() {
    const max =
        document.documentElement.scrollHeight - window.innerHeight;

    if (progress) {
        progress.style.width =
            `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    }

    let current = "home";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    document.querySelectorAll(".nav-links a[href^='#']").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


// ==========================================
// REVEAL ANIMATIONS
// ==========================================

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });
} else {
    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("visible");
    });
}


// ==========================================
// REMOVE OLD TYPEWRITER ANIMATION
// ==========================================

// The professional title is now permanent:
// Python / Django Developer

const typed = document.getElementById("typedText");

if (typed) {
    typed.textContent = "Python / Django Developer";
}


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==========================================
// PORTFOLIO CHATBOT
// ==========================================

const chatPanel = document.getElementById("chatPanel");
const chatLauncher = document.getElementById("chatLauncher");
const chatClose = document.getElementById("chatClose");
const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function toggleChat(open) {
    if (!chatPanel) return;

    chatPanel.classList.toggle("open", open);
    chatPanel.setAttribute("aria-hidden", String(!open));

    if (open) {
        chatInput?.focus();
    }
}

chatLauncher?.addEventListener("click", () => {
    toggleChat(!chatPanel?.classList.contains("open"));
});

chatClose?.addEventListener("click", () => {
    toggleChat(false);
});


// ==========================================
// CHATBOT QUESTIONS AND ANSWERS
// ==========================================

const answers = [
    {
        keys: ["skill", "technology", "stack", "know"],
        answer:
            "Jagan's technical skills include Python, Django, SQL, MySQL, REST APIs, DSA, OOP, DBMS, HTML, CSS, NumPy and Pandas. He also uses Git, GitHub and VS Code."
    },
    {
        keys: ["python"],
        answer:
            "Python is Jagan's primary programming language. He uses it for backend development, problem solving and working with data."
    },
    {
        keys: ["django", "backend", "api", "rest"],
        answer:
            "Jagan works with Django for backend development and REST APIs. He also has experience working with SQL and MySQL databases."
    },
    {
        keys: ["project", "hunger", "hostel"],
        answer:
            "Jagan has worked on two featured projects: HungerLink, a food rescue and redistribution platform, and HostelFix, a hostel complaint management system. Both are presented in the Projects section."
    },
    {
        keys: ["hungerlink", "food"],
        answer:
            "HungerLink is a food rescue and redistribution platform designed to connect food donors and people or organizations that can use surplus food. It is one of Jagan's featured projects."
    },
    {
        keys: ["hostelfix", "complaint"],
        answer:
            "HostelFix is a hostel complaint management system. It helps students submit complaints and supports complaint tracking and management."
    },
    {
        keys: ["experience", "intern", "advorix", "work"],
        answer:
            "Jagan completed a three-month Python Developer internship at Advorix Technologies from February 2026 to May 2026."
    },
    {
        keys: ["education", "college", "degree", "university"],
        answer:
            "Jagan is pursuing a B.Tech in Information Technology at Malla Reddy University. His CGPA is 8.56."
    },
    {
        keys: ["certification", "certificate", "achievement"],
        answer:
            "Jagan's listed certifications include Cambridge B2 English, Deloitte Data Analyst, and the Heal Bharath and CodeElevate Web Development Internship Program."
    },
    {
        keys: ["resume", "cv"],
        answer:
            "You can view or download Jagan's resume using the Resume button in the navigation bar or the Resume section of this portfolio."
    },
    {
        keys: ["contact", "email", "reach", "hire"],
        answer:
            "You can contact Jagan at ejagangoud28@gmail.com or use the contact form at the bottom of this portfolio."
    },
    {
        keys: ["linkedin"],
        answer:
            "You can connect with Jagan on LinkedIn: linkedin.com/in/e-jagangoud-a52222318/"
    },
    {
        keys: ["github", "repository", "repo", "source code"],
        answer:
            "You can explore Jagan's GitHub profile at github.com/Jagangoud447."
    },
    {
        keys: ["location", "city", "where"],
        answer:
            "Jagan is based in Hyderabad, India."
    },
    {
        keys: ["hello", "hi", "hey"],
        answer:
            "Hello! Welcome to Jagan's portfolio. You can ask me about his Python and Django skills, projects, internship, education or contact details."
    }
];


// ==========================================
// FIND CHATBOT ANSWER
// ==========================================

function botReply(text) {
    const question = text.toLowerCase();

    const found = answers.find(item =>
        item.keys.some(key => question.includes(key))
    );

    if (found) {
        return found.answer;
    }

    return "I can answer questions about Jagan's skills, Python and Django experience, projects, education, certifications, resume and contact details. What would you like to know?";
}


// ==========================================
// DISPLAY CHAT MESSAGES
// ==========================================

function addMessage(text, who) {
    if (!chatBody) return;

    const div = document.createElement("div");

    div.className =
        who === "user" ? "user-message" : "bot-message";

    div.textContent = text;

    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}


// ==========================================
// SEND CHAT MESSAGE
// ==========================================

function sendChat(text) {
    const clean = text.trim();

    if (!clean) return;

    addMessage(clean, "user");

    setTimeout(() => {
        addMessage(botReply(clean), "bot");
    }, 350);
}


// ==========================================
// CHAT FORM SUBMISSION
// ==========================================

chatForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!chatInput) return;

    sendChat(chatInput.value);
    chatInput.value = "";
});


// ==========================================
// QUICK CHATBOT QUESTIONS
// ==========================================

document.querySelectorAll(".quick-questions button").forEach(button => {
    button.addEventListener("click", () => {
        sendChat(button.dataset.question || button.textContent);
    });
});
