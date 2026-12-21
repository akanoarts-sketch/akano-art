/* =====================================================
   AKANO STUDIO
   JAVASCRIPT PRINCIPAL
   ===================================================== */


/* ================= MENU MOBILE ================= */

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("open");

        const icon = menuBtn.querySelector("i");

        if (nav.classList.contains("open")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });


    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            const icon = menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}


/* ================= HEADER AU SCROLL ================= */

const header = document.getElementById("header");

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* ================= ANIMATION DES SECTIONS ================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ================= FILTRE PORTFOLIO ================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const portfolioItems =
    document.querySelectorAll(".portfolio-item");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter =
            button.dataset.filter;


        portfolioItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {

                item.classList.remove("hidden");

            } else {

                item.classList.add("hidden");

            }

        });

    });

});


/* ================= MODALE IMAGE ================= */

const modal =
    document.getElementById("image-modal");

const modalImage =
    document.getElementById("modal-image");

const modalClose =
    document.getElementById("modal-close");

const portfolioButtons =
    document.querySelectorAll(".portfolio-view");


portfolioButtons.forEach(button => {

    button.addEventListener("click", () => {

        const image =
            button.dataset.image;

        if (!image) {

            alert(
                "Ajoute d'abord une image à ce projet."
            );

            return;

        }

        modalImage.src = image;

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


function closeModal() {

    modal.classList.remove("active");

    modalImage.src = "";

    document.body.style.overflow = "";

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}


if (modal) {

    modal.addEventListener(
        "click",
        event => {

            if (event.target === modal) {

                closeModal();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeModal();

        }

    }
);


/* ================= FORMULAIRE WHATSAPP ================= */

const contactForm =
    document.getElementById("contact-form");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const service =
                document.getElementById("service").value;

            const message =
                document.getElementById("message").value.trim();


            if (!name || !email || !message) {

                alert(
                    "Veuillez remplir tous les champs obligatoires."
                );

                return;

            }


            const whatsappNumber =
                "2250544801192";


            const text =
                `Bonjour Akano Studio,%0A%0A` +
                `Je m'appelle ${name}.%0A` +
                `Mon e-mail : ${email}%0A` +
                `Service souhaité : ${service || "Non précisé"}%0A%0A` +
                `Mon projet :%0A${message}`;


            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${text}`;


            window.open(
                whatsappURL,
                "_blank"
            );

        }
    );

}


/* ================= ANNÉE AUTOMATIQUE ================= */

const year =
    document.getElementById("year");


if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* ================= LIENS RÉSEAUX ================= */

/*
    Remplace les href="#" dans index.html
    par tes véritables liens.
*/


/* ================= PROTECTION SIMPLE ================= */

document.addEventListener(
    "contextmenu",
    event => {

        // Ne pas bloquer le clic droit.
        // Cette fonction est volontairement vide.

    }
);