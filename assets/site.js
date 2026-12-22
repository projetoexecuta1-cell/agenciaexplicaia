// Botões "Leia mais": expandem e recolhem especificações e textos.
document.querySelectorAll(".leia-mais").forEach(function (botao) {
  botao.addEventListener("click", function () {
    var alvo = document.getElementById(botao.getAttribute("aria-controls"));
    if (!alvo) return;
    var aberto = alvo.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    botao.textContent = aberto ? "Leia menos ▲" : "Leia mais ▼";
  });
});
