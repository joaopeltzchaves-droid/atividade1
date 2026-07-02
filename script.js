const iniciarContador = () => {
    const botaoCurtir = document.getElementById("btn-curtir");
    const contadorTexto = document.getElementById("contador-curtidas");

    if (!botaoCurtir || !contadorTexto) {
        console.error("Botão ou contador não foram encontrados no HTML!");
        return;
    }

    let curtidas = 0;

    botaoCurtir.addEventListener("click", () => {
        curtidas++;
        
        // Atualiza o texto do contador
        contadorTexto.textContent = `${curtidas} ${curtidas === 1 ? 'curtida' : 'curtidas'}`;
        
        // Efeito de clique (pulso)
        botaoCurtir.style.transform = "scale(0.9)";
        setTimeout(() => {
            botaoCurtir.style.transform = "scale(1)";
        }, 100);
    });
};

// Executa a função assim que o HTML estiver pronto
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarContador);
} else {
    iniciarContador();
}

