const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");
    menuToggle.classList.toggle("open");
    const isOpen = navMenu.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver (function (entries) {
    entries.forEach (function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});
revealElements.forEach (function (element) {
    observer.observe(element);
});


const navLinks = document.querySelectorAll("#nav-menu a");
const sections = document.querySelectorAll("section");
const observerSections = new IntersectionObserver (function (entries) {
    entries.forEach (function (entry) {
        if (entry.isIntersecting) {
           let currentSection = entry.target.getAttribute("id");
           navLinks.forEach (function (link) {
                if (link.getAttribute("href") === "#" + currentSection) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
           });
        }
    });
});
sections.forEach (function (section) {
    observerSections.observe(section);
});
