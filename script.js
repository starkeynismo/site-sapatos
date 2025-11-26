// Apenas uma função para simular compra
const botoes = document.querySelectorAll("button");

botoes.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Produto adicionado ao carrinho!");
    });
});
