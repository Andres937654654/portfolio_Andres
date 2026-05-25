const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".side-item");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 300) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(item => {

        item.classList.remove("active");

        if (item.getAttribute("href") === "#" + current) {
            item.classList.add("active");
        }

    });

});



/* NAVBAR */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 150) {
        navbar.classList.add("hide-navbar");
    } else {
        navbar.classList.remove("hide-navbar");
    }

});