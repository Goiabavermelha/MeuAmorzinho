
const reasons = [
    "Seu sorriso consegue deixar qualquer dia mais bonito.",
    "O jeito que seus olhos brilham quando você está feliz.",
    "Sua risada, que é uma das minhas coisas favoritas no mundo.",
    "O carinho que você tem nos pequenos gestos.",
    "Seu jeito único de transformar momentos simples em especiais.",
    "A maneira como você consegue me fazer sorrir sem perceber.",
    "Seu abraço, que faz tudo parecer ficar bem.",
    "O som da sua voz, que eu nunca me canso de ouvir.",
    "Seu jeitinho quando está animada contando alguma coisa.",
    "A forma como você demonstra que se importa.",
    "Porque até os momentos mais comuns ficam melhores com você.",
    "Seu olhar quando estamos pertinho um do outro.",
    "O jeito que você fala das coisas que ama.",
    "Sua beleza, que vai muito além da aparência.",
    "A sua companhia, mesmo quando não precisamos dizer nada.",
    "Porque você faz meu coração ficar tranquilo e acelerado ao mesmo tempo.",
    "Seu jeito de me fazer sentir especial.",
    "A delicadeza que existe em tantos detalhes seus.",
    "Porque eu gosto até das suas manias.",
    "Seu bom humor nos momentos inesperados.",
    "A forma como você consegue deixar saudade pouco depois de ir embora.",
    "Seu jeitinho de demonstrar carinho.",
    "Porque conversar com você nunca parece perda de tempo.",
    "O brilho que você traz para a minha vida.",
    "Seu jeito de ser exatamente quem você é.",
    "Porque eu adoro descobrir coisas novas sobre você.",
    "A maneira como você me olha.",
    "Seu sorriso de canto quando está com vergonha.",
    "Porque estar ao seu lado faz o tempo passar rápido demais.",
    "Seu coração e a maneira como você trata as pessoas.",
    "A sua espontaneidade.",
    "Porque você consegue ser linda até sem tentar.",
    "O jeito que você fica quando está empolgada.",
    "Porque eu quero ouvir sobre como foi seu dia.",
    "A paz que sinto quando estou abraçado com você.",
    "Seu carinho nos momentos em que mais preciso.",
    "Porque você me inspira a ser alguém melhor.",
    "O jeito que você faz qualquer lugar parecer mais especial.",
    "Sua personalidade, que não existe igual.",
    "Porque eu amo fazer planos e imaginar o futuro com você.",
    "Seu jeitinho manhoso.",
    "A forma como você ri das minhas brincadeiras.",
    "Porque até sentir saudade de você tem um lado bonito.",
    "Cada detalhe que faz você ser você.",
    "A maneira como você consegue me surpreender.",
    "Porque eu posso ser eu mesmo quando estou com você.",
    "Seu jeito de demonstrar felicidade.",
    "Porque sua presença já é um presente.",
    "O carinho que existe no seu beijo.",
    "Porque eu escolheria passar mais um dia com você, sempre.",
    "Seu jeito de cuidar de quem ama.",
    "A forma como você deixa minhas preocupações menores.",
    "Porque eu amo quando você segura minha mão.",
    "Seu jeitinho quando está com sono.",
    "Porque você me faz querer viver momentos incríveis.",
    "Sua sinceridade.",
    "O jeito que você consegue me fazer falta em tão pouco tempo.",
    "Porque eu gosto de cada conversa aleatória nossa.",
    "Seu lado doce, até quando tenta disfarçar.",
    "A forma como você faz meu mundo ficar mais colorido.",
    "Porque eu amo olhar para você e pensar: que sorte a minha.",
    "Seu jeito de comemorar pequenas conquistas.",
    "Porque com você até ficar quietinho junto é bom.",
    "A sua força, mesmo nos dias difíceis.",
    "Porque você tem detalhes que eu poderia admirar por horas.",
    "Seu jeito de me chamar.",
    "Porque eu quero ser alguém com quem você sempre possa contar.",
    "A forma como você transforma saudade em vontade de te abraçar.",
    "Porque cada lembrança nossa tem um lugar especial em mim.",
    "Seu jeito de ser carinhosa sem precisar de grandes palavras.",
    "Porque eu amo quando você fica pertinho.",
    "A sua capacidade de tornar um dia normal inesquecível.",
    "Porque seu sorriso é uma das minhas paisagens favoritas.",
    "Seu jeitinho quando está contando uma fofoca.",
    "Porque eu gosto de cuidar de você e ver você bem.",
    "A forma como você faz meu coração escolher você todos os dias.",
    "Porque ainda temos tantas histórias para viver.",
    "Seu jeito de me fazer sentir amado.",
    "Porque eu admiro a pessoa que você é.",
    "Cada detalhe seu que talvez você nem perceba, mas que eu adoro.",
    "Porque eu amo dividir meus pensamentos com você.",
    "Seu abraço apertado depois de sentir saudade.",
    "Porque você deixa meus dias mais leves.",
    "O jeito que você consegue ser minha paz e minha alegria.",
    "Porque eu quero conhecer todas as suas versões.",
    "Sua beleza quando está distraída, sendo simplesmente você.",
    "Porque eu amo nossas brincadeiras e conversas sérias.",
    "O fato de que sempre encontro mais um motivo para gostar de você.",
    "Porque você faz momentos pequenos virarem lembranças enormes.",
    "Seu jeito de demonstrar amor do seu próprio jeito.",
    "Porque eu quero estar presente nas suas conquistas.",
    "A vontade que tenho de contar tudo para você.",
    "Porque você é uma pessoa que tenho orgulho de ter ao meu lado.",
    "Seu jeitinho único, que eu não trocaria por nada.",
    "Porque eu amo imaginar novos encontros com você.",
    "A sensação boa de saber que tenho você na minha vida.",
    "Porque cada dia ao seu lado me dá mais motivos para ficar.",
    "Porque, mesmo depois desses 100 motivos, ainda existem infinitos outros.",
    "Simplesmente porque é você. E eu amo você por inteiro."
];

const intro = document.getElementById("intro");
const revealSection = document.getElementById("revealSection");
const finalSection = document.getElementById("finalSection");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

const reasonCard = document.getElementById("reasonCard");
const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");

const counter = document.getElementById("counter");
const progressFill = document.getElementById("progressFill");
const remainingText = document.getElementById("remainingText");

let shuffledReasons = [];
let revealedCount = 0;
let isAnimating = false;

// Embaralha os motivos para cada visita.

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

// Começa a experiência.

function startExperience() {
    shuffledReasons = shuffle(reasons);
    revealedCount = 0;
    isAnimating = false;

    intro.classList.add("hidden");
    finalSection.classList.add("hidden");
    revealSection.classList.remove("hidden");

    nextButton.innerHTML = 'Revelar outro motivo <span>♥</span>';

    showNextReason();
}

// Revela o próximo motivo.

function showNextReason() {

    if (isAnimating) return;

    if (revealedCount >= shuffledReasons.length) {
        showFinalScreen();
        return;
    }

    isAnimating = true;
    reasonCard.classList.add("changing");

    setTimeout(() => {

        const reason = shuffledReasons[revealedCount];

        revealedCount++;

        reasonNumber.textContent =
            `MOTIVO Nº ${String(revealedCount).padStart(2, "0")}`;

        reasonText.textContent = reason;

        counter.textContent = `${revealedCount} / 100`;

        progressFill.style.width = `${revealedCount}%`;

        const remaining = 100 - revealedCount;

        if (remaining === 0) {
            remainingText.textContent =
                "Você descobriu todos os 100 motivos!";

            nextButton.innerHTML =
                'Ver minha surpresa final <span>♥</span>';
        } else if (remaining === 1) {
            remainingText.textContent =
                "Falta só mais um motivo para descobrir.";
        } else {
            remainingText.textContent =
                `Ainda existem ${remaining} motivos esperando por você.`;
        }

        reasonCard.classList.remove("changing");
        isAnimating = false;

    }, 250);
}

// Mostra a declaração final.

function showFinalScreen() {
    revealSection.classList.add("hidden");
    finalSection.classList.remove("hidden");

    createHeartBurst();
}

// Reinicia o site.

function restartExperience() {
    startExperience();
}

// Cria corações e pétalas caindo.

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("floating-heart");

    petal.textContent = Math.random() > 0.5 ? "♥" : "✿";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (10 + Math.random() * 15) + "px";

    petal.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 17000);
}

// Explosão de corações na tela final.

function createHeartBurst() {

    for (let i = 0; i < 20; i++) {
        setTimeout(createPetal, i * 100);
    }
}

// Eventos dos botões.

startButton.addEventListener("click", startExperience);

nextButton.addEventListener("click", () => {
    if (revealedCount === 100 && !isAnimating) {
        showFinalScreen();
    } else {
        showNextReason();
    }
});

restartButton.addEventListener("click", restartExperience);

// Animação contínua de fundo.

setInterval(createPetal, 2500);
