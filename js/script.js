// DARK MODE — aplicado no <html> para evitar flash ao navegar
const darkModeButton = document.getElementById("darkModeButton");

if (darkModeButton) {
    darkModeButton.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");

        if (document.documentElement.classList.contains("dark")) {
            localStorage.setItem("tema", "escuro");
            darkModeButton.textContent = "☀️";
            darkModeButton.setAttribute("aria-label", "Ativar modo claro");
        } else {
            localStorage.setItem("tema", "claro");
            darkModeButton.textContent = "🌙";
            darkModeButton.setAttribute("aria-label", "Ativar modo escuro");
        }
    });

    // Sincroniza ícone com o estado já aplicado pelo script inline do <head>
    if (document.documentElement.classList.contains("dark")) {
        darkModeButton.textContent = "☀️";
        darkModeButton.setAttribute("aria-label", "Ativar modo claro");
    } else {
        darkModeButton.textContent = "🌙";
        darkModeButton.setAttribute("aria-label", "Ativar modo escuro");
    }
}

// FONT SIZE
const increaseFont = document.getElementById("increaseFont");
const decreaseFont = document.getElementById("decreaseFont");

let currentFontSize = Number(localStorage.getItem("fonte")) || 16;
document.documentElement.style.fontSize = currentFontSize + "px";

if (increaseFont) {
    increaseFont.addEventListener("click", () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.fontSize = currentFontSize + "px";
            localStorage.setItem("fonte", currentFontSize);
        }
    });
}

if (decreaseFont) {
    decreaseFont.addEventListener("click", () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.fontSize = currentFontSize + "px";
            localStorage.setItem("fonte", currentFontSize);
        }
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const assunto = document.getElementById("assunto").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome.length < 3) {
            alert("O nome deve possuir pelo menos 3 caracteres.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Digite um e-mail válido.");
            return;
        }

        if (assunto.length < 3) {
            alert("O assunto deve possuir pelo menos 3 caracteres.");
            return;
        }

        if (mensagem.length < 10) {
            alert("A mensagem deve possuir pelo menos 10 caracteres.");
            return;
        }

        alert("Página em construção. Formulário apenas demonstrativo.");
    });
}