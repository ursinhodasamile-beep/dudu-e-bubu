
const conteudo = document.getElementById("conteudo");

let pontos = 0;
let coracoes = 0;
let perguntaAtual = 0;
let coracoesFoguete = 0;

const perguntas = [
    {
        pergunta: "Onde Dudu e Bubu costumavam se encontrar?",
        opcoes: [
            "Na praia",
            "No banco da praça",
            "No cinema"
        ],
        correta: 1,
        mensagem: "O banco da praça também faz parte da história de vocês! ❤️"
    },
    {
        pergunta: "Onde aconteceu o primeiro encontro do casal?",
        opcoes: [
            "Em uma sorveteria",
            "Em um restaurante",
            "Em um parque"
        ],
        correta: 0,
        mensagem: "Foi na sorveteria que começou uma lembrança muito especial! 🍦"
    },
    {
        pergunta: "Onde aconteceu o primeiro beijo?",
        opcoes: [
            "Na parada de ônibus",
            "Na sorveteria",
            "Na praça do foguete"
        ],
        correta: 2,
        mensagem: "A praça do foguete sempre terá um lugar especial nessa história! 🚀"
    },
    {
        pergunta: "O que mais encanta Dudu na Bubu?",
        opcoes: [
            "O jeito que ela me acalma",
            "O gosto por doces",
            "A vontade de viajar"
        ],
        correta: 0,
        mensagem: "Porque Bubu tem aquele jeitinho especial de trazer paz ao Dudu! 💗"
    }
];

function atualizarCoracoes() {
    return "❤️".repeat(coracoes) + "🤍".repeat(4 - coracoes);
}

function mostrarInicio() {
    pontos = 0;
    coracoes = 0;
    perguntaAtual = 0;
    coracoesFoguete = 0;

    conteudo.innerHTML = `
        <div class="emoji">🐻 ❤️ 🐼</div>
        <h1>Dudu & Bubu</h1>
        <h2>Nossa História de Amor</h2>

        <p>
            Dois anos de carinho, cumplicidade,
            lembranças e muitos planos juntos.
        </p>

        <p>Uma aventura feita especialmente para Bubu!</p>

        <button onclick="iniciarJogo()">
            ❤️ Começar nossa história ❤️
        </button>
    `;
}

function iniciarJogo() {
    mostrarEncontro();
}

function mostrarEncontro() {
    conteudo.innerHTML = `
        <div class="progresso">FASE 1 DE 4</div>
        <div class="coracoes">${atualizarCoracoes()}</div>

        <div class="emoji">🐻 💕 🐼</div>

        <h2>Onde tudo começou...</h2>

        <p>
            Dudu e Bubu tinham uma história que
            estava apenas começando.
        </p>

        <p>
            Entre encontros na praça do foguete e no passeio publico,
            conversas e pequenos momentos,
            nasceu uma conexão muito especial.
        </p>

        <p>
            E assim começaram a construir
            uma história que já completa
            <span class="destaque">dois anos!</span>
        </p>

        <button onclick="ganharCoracao(mostrarSorveteria)">
            Continuar ❤️
        </button>
    `;
}

function mostrarSorveteria() {
    conteudo.innerHTML = `
        <div class="progresso">UMA LEMBRANÇA ESPECIAL</div>

        <div class="emoji">🍦 🐻 🐼</div>

        <h2>O primeiro encontro</h2>

        <p>
            Em uma sorveteria, Dudu e Bubu
            tiveram seu primeiro encontro.
        </p>

        <p>
            Talvez naquele momento eles ainda
            não imaginassem quantas lembranças
            bonitas estavam por vir.
        </p>

        <div class="feedback">
            Algumas histórias começam com
            uma simples mensagem e se transformam
            em algo inesquecível.
        </div>

        <button onclick="mostrarPraca()">
            E depois? 💗
        </button>
    `;
}

function mostrarPraca() {
    conteudo.innerHTML = `
        <div class="progresso">UMA LEMBRANÇA INESQUECÍVEL</div>

        <div class="emoji">🌙 🚀 💋</div>

        <h2>A praça do foguete</h2>

        <p>
            Depois daquele primeiro encontro,
            veio outro momento que marcou
            a história dos dois: o primeiro beijo.
        </p>

        <p>
            Foi na praça, diante daquela
            torre alta que ganhou um apelido
            muito especial: o foguete!
        </p>

        <div class="feedback">
            🍦 Primeiro encontro.
            <br>
            💋 Primeiro beijo.
            <br>
            🚀 Uma lembrança para guardar.
        </div>

        <button onclick="ganharCoracao(mostrarQuiz)">
            Guardar essa lembrança ❤️
        </button>
    `;
}

function ganharCoracao(proximaFase) {
    coracoes = Math.min(coracoes + 1, 4);
    proximaFase();
}

function mostrarQuiz() {
    perguntaAtual = 0;
    exibirPergunta();
}

function exibirPergunta() {
    const q = perguntas[perguntaAtual];

    conteudo.innerHTML = `
        <div class="progresso">FASE 2 DE 4 - QUIZ DO CASAL</div>

        <div class="coracoes">${atualizarCoracoes()}</div>

        <h2>Pergunta ${perguntaAtual + 1} de ${perguntas.length}</h2>

        <div class="emoji">💕 💌 💕</div>

        <p>${q.pergunta}</p>

        ${q.opcoes.map((opcao, i) => `
            <button class="opcao" onclick="responder(${i})">
                ${opcao}
            </button>
        `).join("")}

        <p>⭐ Pontos: ${pontos}</p>

        <div id="resultado"></div>
    `;
}

function responder(escolha) {
    const q = perguntas[perguntaAtual];

    if (escolha === q.correta) {
        pontos += 10;

        conteudo.innerHTML = `
            <div class="emoji">🥰 💖</div>
            <h2>Resposta correta!</h2>

            <div class="feedback">
                ${q.mensagem}
            </div>

            <p>Você ganhou 10 pontos de carinho!</p>

            <button onclick="proximaPergunta()">
                Continuar 💗
            </button>
        `;
    } else {
        conteudo.innerHTML = `
            <div class="emoji">💗</div>
            <h2>Quase lá!</h2>

            <p>Essa lembrança merece mais uma tentativa!</p>

            <button onclick="exibirPergunta()">
                Tentar novamente
            </button>
        `;
    }
}

function proximaPergunta() {
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        exibirPergunta();
    } else {
        ganharCoracao(iniciarColeta);
    }
}

/* FASE BÔNUS: COLETA DE CORAÇÕES */

function iniciarColeta() {
    const conteudo = document.getElementById("conteudo");

    coracoesFoguete = 0;

    conteudo.innerHTML = `
        <div class="progresso">MISSÃO ESPECIAL DO CASAL</div>

        <h2>🐻💕🐼 A aventura de Dudu e Bubu!</h2>

        <p class="texto-jogo">
            Recolham os cinco corações para abastecer o foguete!
        </p>

        <div class="painel-foguete">
            <div class="emoji">🚀</div>
            <p>Energia do foguete:</p>
            <div id="progressoFoguete">🤍 🤍 🤍 🤍 🤍</div>
        </div>

        <div class="area-jogo" id="areaJogo">
            <div class="casal-jogo" id="casalJogo">🐻💕🐼</div>

            <span class="coracao-coleta" style="left:18%; bottom:100px">❤️</span>
            <span class="coracao-coleta" style="left:36%; bottom:45px">💖</span>
            <span class="coracao-coleta" style="left:55%; bottom:110px">❤️</span>
            <span class="coracao-coleta" style="left:73%; bottom:45px">💗</span>
            <span class="coracao-coleta" style="left:88%; bottom:110px">❤️</span>

            <div class="chao-jogo"></div>
        </div>

        <p class="texto-jogo" id="placarJogo">Corações: 0/5</p>

        <div class="controles-jogo">
            <button onclick="moverCasal(-25)">⬅️</button>
            <button onclick="pularCasal()">⬆️</button>
            <button onclick="moverCasal(25)">➡️</button>
        </div>

        <div id="fimColeta"></div>
    `;

    let posicao = 10;
    let pulando = false;
    let coletados = 0;

    const itensCoracao = document.querySelectorAll(".coracao-coleta");

    function atualizarPainelFoguete() {
        document.getElementById("progressoFoguete").innerText =
            "❤️ ".repeat(coracoesFoguete) +
            "🤍 ".repeat(5 - coracoesFoguete);
    }

    window.moverCasal = function (passo) {
        if (coletados === 5) return;

        const area = document.getElementById("areaJogo");
        const casal = document.getElementById("casalJogo");

        const limite = area.clientWidth - casal.offsetWidth;

        posicao = Math.max(0, Math.min(limite, posicao + passo));

        casal.style.left = posicao + "px";

        verificarCoracoes();
    };

    window.pularCasal = function () {
        if (pulando || coletados === 5) return;

        pulando = true;

        const casal = document.getElementById("casalJogo");

        casal.style.bottom = "105px";

        verificarCoracoes();

        setTimeout(() => {
            casal.style.bottom = "30px";
            pulando = false;
            verificarCoracoes();
        }, 550);
    };

    function verificarCoracoes() {
        const casal = document.getElementById("casalJogo");
        const retanguloCasal = casal.getBoundingClientRect();

        itensCoracao.forEach(coracao => {
            if (coracao.style.visibility === "hidden") return;

            const retanguloCoracao = coracao.getBoundingClientRect();

            const colidiu =
                retanguloCasal.left < retanguloCoracao.right &&
                retanguloCasal.right > retanguloCoracao.left &&
                retanguloCasal.top < retanguloCoracao.bottom &&
                retanguloCasal.bottom > retanguloCoracao.top;

            if (colidiu) {
                coracao.style.visibility = "hidden";

                coletados++;
                coracoesFoguete++;

                document.getElementById("placarJogo").innerText =
                    `Corações: ${coletados}/5`;

                atualizarPainelFoguete();

                if (coletados === 5) {
                    document.getElementById("fimColeta").innerHTML = `
                        <h3>🚀 Foguete abastecido!</h3>

                        <p>
                            Dudu e Bubu conseguiram!
                            Todos os corações estão carregados!
                        </p>

                        <button onclick="mostrarDecolagem()">
                            Preparar decolagem ❤️
                        </button>
                    `;
                }
            }
        });
    }
}

/* DECOLAGEM DO FOGUETE */

function mostrarDecolagem() {
    conteudo.innerHTML = `
        <div class="progresso">MISSÃO CONCLUÍDA!</div>

        <div class="emoji foguete-decolagem">🚀</div>

        <h1>Foguete abastecido!</h1>

        <div class="coracoes">
            ❤️ ❤️ ❤️ ❤️ ❤️
        </div>

        <h2>Destino: nossas lembranças! 💕</h2>

        <p>
            Com cinco corações de amor,
            Dudu e Bubu estão prontos
            para continuar essa viagem.
        </p>

        <p>
            A próxima parada é uma coleção
            de momentos especiais!
        </p>

        <button onclick="mostrarGaleria()">
            Seguir viagem! 📸
        </button>
    `;
}

/* GALERIA DE FOTOGRAFIAS */

function mostrarGaleria() {
    conteudo.innerHTML = `
        <div class="progresso">NOSSA GALERIA DE LEMBRANÇAS</div>

        <div class="coracoes">${atualizarCoracoes()}</div>

        <div class="emoji">📸 💕 🐻 🐼</div>

        <h2>Nossas lembranças</h2>

        <p>
            Dois anos de história merecem
            muitas fotografias e recordações.
        </p>

        <div class="galeria">
            <div>
                <img src="imagens/foto1.jpg"
                     alt="Nossa lembrança 1"
                     onerror="this.style.display='none'">
                <div class="legenda">Uma lembrança especial</div>
            </div>

            <div>
                <img src="imagens/foto2.jpg"
                     alt="Nossa lembrança 2"
                     onerror="this.style.display='none'">
                <div class="legenda">Momentos felizes</div>
            </div>

            <div>
                <img src="imagens/foto3.jpg"
                     alt="Nossa lembrança 3"
                     onerror="this.style.display='none'">
                <div class="legenda">Nossa história</div>
            </div>

            <div>
                <img src="imagens/foto4.jpg"
                     alt="Nossa lembrança 4"
                     onerror="this.style.display='none'">
                <div class="legenda">Dois anos de amor</div>
            </div>
        </div>

        <button onclick="finalizarJogo()">
            Ver mensagem especial 💝
        </button>
    `;
}

/* DECLARAÇÃO FINAL */

function finalizarJogo() {
    coracoes = 4;

    conteudo.innerHTML = `
        <div class="emoji">🐻 ❤️ 🐼</div>

        <h1>Para minha Bubu</h1>

        <h2>Dois anos da nossa história!</h2>

        <div class="coracoes">${atualizarCoracoes()}</div>

        <p>
            Bubu, entre uma parada de ônibus,
            uma sorveteria e uma praça com
            um foguete muito especial,
            construímos lembranças que
            fazem parte da nossa história.
        </p>

        <p>
            Você tem um jeito único de me acalmar,
            de trazer paz aos meus dias e de
            tornar os pequenos momentos especiais.
        </p>

        <p>
            Se eu pudesse voltar ao começo,
            escolheria viver novamente cada
            capítulo dessa aventura.
        </p>

        <h2>Com todo carinho, Dudu! ❤️</h2>

        <div class="emoji">🌹 💕 🚀 💕 🌹</div>

        <p>
            Pontuação conquistada:
            <strong>${pontos} pontos</strong>
        </p>

        <h2>📸 Nossa galeria de lembranças</h2>

        <p>
            Cada fotografia guarda um pedacinho
            da nossa história, Bubu! ❤️
        </p>

        <div class="galeria">
            <img src="imagens/foto1.jpg"
                 alt="Nossa primeira lembrança"
                 onerror="this.style.display='none'">

            <img src="imagens/foto2.jpg"
                 alt="Um momento especial"
                 onerror="this.style.display='none'">

            <img src="imagens/foto3.jpg"
                 alt="Uma recordação nossa"
                 onerror="this.style.display='none'">

            <img src="imagens/foto4.jpg"
                 alt="Nossa história de amor"
                 onerror="this.style.display='none'">
        </div>

        <p class="mensagem-final">
            Que venham muitas outras lembranças,
            muitos encontros e muitos anos juntos! ❤️
        </p>

        <button onclick="mostrarInicio()">
            Reviver nossa aventura 🔄
        </button>
    `;
}

mostrarInicio();

