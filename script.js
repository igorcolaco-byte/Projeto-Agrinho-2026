document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. CONTROLE DO ACCORDION (EXPANSÍVEIS)
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            const isExpanded = header.getAttribute("aria-expanded") === "true";

            // Fechar todos antes para comportamento limpo
            document.querySelectorAll(".accordion-content").forEach(c => c.style.maxHeight = null);
            document.querySelectorAll(".accordion-header").forEach(h => {
                h.setAttribute("aria-expanded", "false");
                h.querySelector(".accordion-icon").textContent = "+";
            });

            // Se não estava expandido, abre o atual
            if (!isExpanded) {
                header.setAttribute("aria-expanded", "true");
                content.setAttribute("aria-hidden", "false");
                content.style.maxHeight = content.scrollHeight + "px";
                header.querySelector(".accordion-icon").textContent = "−";
            } else {
                content.setAttribute("aria-hidden", "true");
            }
        });
    });

    /* ==========================================================================
       2. CAIXA FLUTUANTE DE ACESSIBILIDADE E SEUS ARTEFATOS
       ========================================================================== */
    const btnAcessibilidade = document.getElementById("btn-acessibilidade");
    const menuAcessibilidade = document.getElementById("menu-acessibilidade");
    
    // Toggle Menu de Acessibilidade
    btnAcessibilidade.addEventListener("click", () => {
        const isExpanded = btnAcessibilidade.getAttribute("aria-expanded") === "true";
        btnAcessibilidade.setAttribute("aria-expanded", !isExpanded);
        menuAcessibilidade.setAttribute("aria-hidden", isExpanded);
        menuAcessibilidade.classList.toggle("active");
    });

    // Font Scaling (Aumentar / Diminuir Fonte via Variável CSS)
    let currentScale = 1.0;
    const fontScaleStep = 0.1;
    const maxScale = 1.4;
    const minScale = 0.8;

    document.getElementById("btn-aumentar-fonte").addEventListener("click", () => {
        if (currentScale < maxScale) {
            currentScale += fontScaleStep;
            document.documentElement.style.setProperty("--font-scale", currentScale);
        }
    });

    document.getElementById("btn-diminuir-fonte").addEventListener("click", () => {
        if (currentScale > minScale) {
            currentScale -= fontScaleStep;
            document.documentElement.style.setProperty("--font-scale", currentScale);
        }
    });

    // Alternador Modo Escuro
    const btnModoEscuro = document.getElementById("btn-modo-escuro");
    btnModoEscuro.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    /* ==========================================================================
       3. LEITURA POR VOZ (SpeechSynthesis API)
          Exclusiva para ler apenas o conteúdo principal do elemento designado
       ========================================================================== */
    const btnLerVoz = document.getElementById("btn-ler-voz");
    const btnPararVoz = document.getElementById("btn-parar-voz");
    let sinteseVoz = window.speechSynthesis;
    let elLeitura = document.getElementById("leitura-conteudo");
    let utterance = null;

    btnLerVoz.addEventListener("click", () => {
        // Se houver áudio tocando, para antes de reiniciar
        sinteseVoz.cancel();

        // Extrai texto limpo apenas da área de conteúdo principal
        const textoParaLer = elLeitura.innerText;

        utterance = new SpeechSynthesisUtterance(textoParaLer);
        utterance.lang = "pt-BR";
        utterance.rate = 1.0; // Velocidade ideal e natural

        // Manipulação de estados dos botões
        utterance.onstart = () => {
            btnPararVoz.disabled = false;
            btnLerVoz.textContent = "Lendo... 🔊";
        };

        utterance.onend = () => {
            btnPararVoz.disabled = true;
            btnLerVoz.textContent = "Ouvir Página 🔊";
        };

        utterance.onerror = () => {
            btnPararVoz.disabled = true;
            btnLerVoz.textContent = "Ouvir Página 🔊";
        };

        sinteseVoz.speak(utterance);
    });

    btnPararVoz.addEventListener("click", () => {
        sinteseVoz.cancel();
        btnPararVoz.disabled = true;
        btnLerVoz.textContent = "Ouvir Página 🔊";
    });

    // Parar leitura automaticamente se o usuário sair ou fechar a janela
    window.addEventListener("beforeunload", () => {
        sinteseVoz.cancel();
    });

    /* ==========================================================================
       4. INTERATIVIDADE DE FORMULÁRIOS (Seminário e Comentários)
       ========================================================================== */
    
    // Inscrição Seminário IA
    const formSeminario = document.getElementById("form-seminario");
    const formFeedback = document.getElementById("form-feedback");

    formSeminario.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Coleta de dados estruturada para validação futura ou envio assíncrono
        const dados = {
            nome: document.getElementById("inp-nome").value,
            email: document.getElementById("inp-email").value,
            cidade: document.getElementById("inp-cidade").value,
            estado: document.getElementById("inp-estado").value,
            pais: document.getElementById("inp-pais").value
        };

        formFeedback.style.color = "#a3e635"; // Cor amigável de sucesso
        formFeedback.textContent = `Inscrição confirmada! Vaga garantida para ${dados.nome}.`;
        
        formSeminario.reset();
        
        setTimeout(() => {
            formFeedback.textContent = "";
        }, 5000);
    });

    // Envio Dinâmico de Novos Comentários
    const formComentario = document.getElementById("form-comentario");
    const listaComentarios = document.getElementById("lista-comentarios");

    formComentario.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const txtComentario = document.getElementById("txt-comentario").value;
        
        // Criação de Elemento DOM de forma limpa e segura contra injeção XSS
        const novoComentario = document.createElement("div");
        novoComentario.classList.add("comment-item");
        
        const meta = document.createElement("div");
        meta.classList.add("comment-meta");
        meta.innerHTML = `<strong>Leitor Anônimo</strong> • Agora mesmo`;
        
        const texto = document.createElement("p");
        texto.classList.add("comment-text");
        texto.textContent = txtComentario;
        
        novoComentario.appendChild(meta);
        novoComentario.appendChild(texto);
        
        // Insere no início da lista de comentários
        listaComentarios.insertBefore(novoComentario, listaComentarios.firstChild);
        
        formComentario.reset();
    });
});