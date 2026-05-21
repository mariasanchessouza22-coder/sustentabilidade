const btn = document.getElementById("btnMensagem");
const mensagem = document.getElementById("mensagem");

const dicas = [
    "🌱 Plante uma árvore.",
    "💡 Apague as luzes ao sair.",
    "🚲 Use bicicleta sempre que possível.",
    "💧 Economize água diariamente.",
    "♻️ Recicle materiais reutilizáveis."
];

btn.addEventListener("click", () => {

    const numeroAleatorio = Math.floor(Math.random() * dicas.length);

    mensagem.innerHTML = dicas[numeroAleatorio];

});
