
const botaoMenu = document.querySelector("#menu-toggle");
const menuPrincipal = document.querySelector("#menu-principal");

botaoMenu.addEventListener("click", function() {
    menuPrincipal.classList.toggle("aberto");

    const menuAberto = menuPrincipal.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", menuAberto);
    botaoMenu.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

    botaoMenu.textContent = menuAberto ? "✕" : "☰";
});
