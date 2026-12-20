/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }

    });

    // Close menu after clicking a link

    const mobileNavItems = document.querySelectorAll(".nav-links a");

    mobileNavItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuBtn.innerHTML = "☰";

        });

    });

    // Close menu using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");
            menuBtn.innerHTML = "☰";

        }

    });

}


/* =====================================
   2. SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
    ".section-title, .card, .detail-card, .skill-card, .contact-container"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach(function (element) {

        element.classList.add("reveal");
        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("show");

    });

}


/* =====================================
   3. ACTIVE NAVIGATION LINK
===================================== */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

}


/* =====================================
   4. BACK TO TOP BUTTON
===================================== */

const scrollTopBtn = document.getElementById("scrollTopBtn");

function updateScrollButton() {

    if (!scrollTopBtn) return;

    if (window.scrollY > 300) {

        scrollTopBtn.style.display = "block";

    } else {

        scrollTopBtn.style.display = "none";

    }

}

if (scrollTopBtn) {

    scrollTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =====================================
   5. OPTIMIZED SCROLL EVENT
===================================== */

let scrollScheduled = false;

window.addEventListener("scroll", function () {

    if (!scrollScheduled) {

        window.requestAnimationFrame(function () {

            updateActiveLink();
            updateScrollButton();

            scrollScheduled = false;

        });

        scrollScheduled = true;

    }

}, { passive: true });


/* =====================================
   6. INITIAL PAGE SETUP
===================================== */

updateActiveLink();
updateScrollButton();

console.log("Portfolio Website Loaded Successfully!");



/* =====================================
   7. EMAILJS INITIALIZATION
===================================== */

if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: "H3JHFQlK1bn5pISph"
    });

    console.log("EmailJS Initialized Successfully!");

} else {

    console.error("EmailJS library not loaded!");

}



/* =====================================
   8. CONTACT FORM - SEND EMAIL
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent page reload
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const message = document.getElementById("contactMessage").value.trim();

        const button = contactForm.querySelector("button[type='submit']");

        // Check empty fields
        if (!name || !email || !message) {

            alert("Please fill in all fields.");

            return;

        }

        // Check EmailJS availability
        if (typeof emailjs === "undefined") {

            alert("Email service is not loaded. Please refresh the page.");

            return;

        }

        // Disable button while sending
        button.disabled = true;
        button.textContent = "Sending...";

        // Send email through EmailJS
        emailjs.send(
            "service_5ewszmk",
            "template_kvr7amn",
            {
                name: name,
                email: email,
                message: message
            }
        )

        .then(function (response) {

            console.log("EMAIL SENT:", response.status, response.text);

            alert("Message sent successfully! Thank you for contacting me.");

            // Clear form
            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EMAIL ERROR:", error);

            alert("Message could not be sent. Please try again.");

        })

        .finally(function () {

            // Enable button again
            button.disabled = false;
            button.textContent = "Send Message";

        });

    });

}


console.log("All Portfolio JavaScript Loaded Successfully!");