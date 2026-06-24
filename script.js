// ======================================================
// FILIPE ROGÉRIO - WEBSITE OFICIAL
// SCRIPT PREMIUM
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // MENU ATIVO
    // ======================================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    function activeMenu() {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            if (window.scrollY >= top) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", activeMenu);

    // ======================================
    // ANIMAÇÃO AO APARECER
    // ======================================

    const elements = document.querySelectorAll(

        ".hero-text-area,.hero-avatar-area,.video-card,.gallery-card,.about-text,.responsavel-container,.contact-modern-card"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: 0.15

    });

    elements.forEach((item) => {

        item.style.opacity = "0";
        item.style.transform = "translateY(60px)";
        item.style.transition = "all .8s ease";

        observer.observe(item);

    });

    // ======================================
    // NAVBAR
    // ======================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.style.background = "rgba(255,255,255,.98)";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

        }

        else {

            navbar.style.background = "rgba(255,255,255,.92)";
            navbar.style.boxShadow = "none";

        }

    });

    // ======================================
    // BOTÃO VOLTAR AO TOPO
    // ======================================

    const button = document.createElement("button");

    button.id = "topButton";
    button.innerHTML = "↑";

    document.body.appendChild(button);

    button.style.display = "none";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            button.style.display = "flex";

        }

        else {

            button.style.display = "none";

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    // ======================================
    // FORMULÁRIO
    // ======================================

    const form = document.querySelector(".contact-form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const btn = form.querySelector(".btn-submit");

            const original = btn.innerText;

            btn.innerText = "Mensagem enviada";
            btn.style.background = "#16a34a";
            btn.disabled = true;

            form.reset();

            setTimeout(() => {

                btn.innerText = original;
                btn.style.background = "";
                btn.disabled = false;

            }, 3000);

        });

    }

    // ======================================
    // EFEITO NAS IMAGENS
    // ======================================

    const imagens = document.querySelectorAll(".gallery-img");

    imagens.forEach((img) => {

        img.addEventListener("mouseenter", () => {

            img.style.transform = "scale(1.08)";
            img.style.transition = ".4s";

        });

        img.addEventListener("mouseleave", () => {

            img.style.transform = "scale(1)";

        });

    });

    // ======================================
    // CONTADOR HERO
    // ======================================

    const numeros = document.querySelectorAll(".number-card span");

    numeros.forEach((item) => {

        const valor = item.innerText;

        if (!isNaN(valor)) {

            let contador = 0;

            const intervalo = setInterval(() => {

                contador++;

                item.innerText = contador;

                if (contador >= valor) {

                    clearInterval(intervalo);

                }

            }, 30);

        }

    });

    // ======================================
    // EFEITO DIGITAÇÃO
    // ======================================

    const titulo = document.querySelector(".hero-text-area h1");

    if (titulo) {

        const texto = titulo.innerText;

        titulo.innerHTML = "";

        let i = 0;

        function escrever() {

            if (i < texto.length) {

                titulo.innerHTML += texto.charAt(i);

                i++;

                setTimeout(escrever, 80);

            }

        }

        escrever();

    }

    // ======================================
    // SCROLL SUAVE
    // ======================================

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const destino = document.querySelector(this.getAttribute("href"));

            destino.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

});

// ======================================================
// LOADING DA PÁGINA
// ======================================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});




















