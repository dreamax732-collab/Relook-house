// =========================
// NAVIGATION
// =========================

const navLinks = document.querySelectorAll(".nav-links a");


// =========================
// LIEN ACTIF
// =========================

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// =========================
// FORMULAIRE DE CONTACT
// =========================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Merci ! Votre message a bien été pris en compte.");

    contactForm.reset();

});
// =========================
// MENU MOBILE
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinksContainer.classList.toggle("active");

});


// =========================
// FERMER LE MENU APRÈS UN CLIC
// =========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinksContainer.classList.remove("active");

    });

});


// =========================
// LIEN ACTIF
// =========================

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// =========================
// FORMULAIRE
// =========================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Merci ! Votre message a bien été pris en compte.");

    contactForm.reset();

});