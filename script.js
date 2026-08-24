/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (menu.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* =========================
   CLOSE MENU AFTER CLICK
========================= */

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const voyage = document.getElementById("voyage").value;
    const message = document.getElementById("message").value.trim();


    if (!name || !phone || !message) {

        alert("Merci de remplir tous les champs obligatoires.");

        return;

    }


    const finalMessage =
        `Bonjour Jewaala Everywhere 👋%0A%0A` +
        `Nom : ${name}%0A` +
        `Téléphone : ${phone}%0A` +
        `Voyage : ${voyage || "Non précisé"}%0A%0A` +
        `Message : ${message}`;


    /*
       WhatsApp du client
       Le formulaire ouvre WhatsApp
       avec le message déjà préparé.
    */

    const whatsappNumber = "212604955872";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${finalMessage}`;


    window.open(whatsappURL, "_blank");

});