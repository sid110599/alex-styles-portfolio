
/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeNavigation() {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("active");
}

menuToggle.addEventListener("click", () => {
    const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("active");
});

// Close the mobile menu after selecting a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeNavigation);
});

// Close the mobile menu when clicking outside it
document.addEventListener("click", event => {
    const clickedInsideNavigation =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideNavigation) {
        closeNavigation();
    }
});


/* =====================================
   2. PROJECT DETAILS
===================================== */

const projectDetails = {
    portfolio: {
        title: "Personal Portfolio",
        description:
            "A responsive portfolio website designed to present personal skills, experience and creative work. It uses modern layouts and responsive design principles to provide a smooth experience across different devices."
    },

    ecommerce: {
        title: "E-Commerce Website",
        description:
            "An online shopping website concept focused on clear navigation, attractive product presentation and a smooth customer experience."
    },

    travel: {
        title: "Travel Website",
        description:
            "A travel website concept featuring destinations and inspiring travel content. It is designed to make exploring travel opportunities simple and engaging."
    }
};


/* =====================================
   3. PROJECT MODAL ELEMENTS
===================================== */

const modal = document.getElementById("projectModal");
const modalContent = modal.querySelector(".modal-content");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

let lastFocusedElement = null;
let previousBodyOverflow = "";


/* =====================================
   4. OPEN PROJECT MODAL
===================================== */

document.querySelectorAll(".project-button").forEach(button => {

    button.addEventListener("click", () => {

        const project = projectDetails[button.dataset.project];

        if (!project) {
            return;
        }

        // Remember the button that opened the modal
        lastFocusedElement = button;

        // Update modal content
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        // Display modal
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");

        // Prevent background scrolling
        previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Move keyboard focus into the modal
        modalClose.focus();

    });

});


/* =====================================
   5. CLOSE PROJECT MODAL
===================================== */

function closeModal() {

    if (!modal.classList.contains("is-open")) {
        return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    // Restore background scrolling
    document.body.style.overflow = previousBodyOverflow;

    // Return focus to the button that opened the modal
    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

// Close using the close button
modalClose.addEventListener("click", closeModal);

// Close by clicking outside the modal content
modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});


/* =====================================
   6. MODAL KEYBOARD ACCESSIBILITY
===================================== */

document.addEventListener("keydown", event => {

    // Handle Escape key
    if (event.key === "Escape") {

        if (modal.classList.contains("is-open")) {
            closeModal();
        }

        return;
    }

    // Manage keyboard focus while modal is open
    if (
        event.key === "Tab" &&
        modal.classList.contains("is-open")
    ) {

        const focusableElements = modalContent.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), ' +
            'select:not([disabled]), textarea:not([disabled]), ' +
            '[tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement =
            focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
            event.preventDefault();
            return;
        }

        // Move focus to the last element when Shift + Tab
        // is pressed on the first element
        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {
            event.preventDefault();
            lastElement.focus();
        }

        // Move focus to the first element when Tab
        // is pressed on the last element
        else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {
            event.preventDefault();
            firstElement.focus();
        }
    }

});


/* =====================================
   7. SCROLL REVEAL ANIMATIONS
===================================== */

// Select sections and cards for reveal animations
const revealElements = document.querySelectorAll(
    ".section, .project-card, .service-card"
);

// Check browser support before enabling animations
if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Stop observing after the element appears
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    // Enable reveal styles only when the observer is available
    document.body.classList.add("js-enabled");

    revealElements.forEach(element => {

        element.classList.add("reveal");
        revealObserver.observe(element);

    });

}


/* =====================================
   8. TOOLTIP ACCESSIBILITY
===================================== */

// Allow tooltip buttons to show their descriptions
// through mouse hover and keyboard focus.
// The CSS handles the visual behavior.

document.querySelectorAll(".tooltip-trigger").forEach(button => {

    button.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            button.blur();
        }

    });

});


/* =====================================
   9. INITIAL PAGE SETUP
===================================== */

// Ensure the navigation starts in its closed state
closeNavigation();

// Ensure the modal starts hidden
modal.classList.remove("is-open");
modal.setAttribute("aria-hidden", "true");
