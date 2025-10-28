const arenas = [
    {
        name: "Estádio DFH",
        image: "DFH_Stadium_arena_preview.webp",
        description: "A arena clássica onde as lendas são feitas! Perfeita tanto para partidas casuais quanto competitivas.",
        features: "Layout Padrão de Arena, Variações Dia/Noite, Perfeito para Treino",
        atmosphere: "Multidão energética, luzes do estádio, ambiente profissional"
    },
    {
        name: "Campo dos Campeões",
        image: "Champions_Field_arena_preview.webp",
        description: "A principal arena de competição onde os campeões são coroados!",
        features: "Pronto para RLCS, Iluminação Premium, Atmosfera de Grande Estádio",
        atmosphere: "Ambiente profissional, clima de campeonato, ambiente intenso"
    },
    {
        name: "Neo Tóquio",
        image: "Neo_Tokyo_arena_preview.webp",
        description: "Arena futurista com uma vibrante estética japonesa!",
        features: "Luzes Neon, Arquitetura Única, Tema Cyberpunk",
        atmosphere: "Cenário de cidade futurista, estética neon, locutor japonês"
    },
    {
        name: "Mannfield",
        image: "Mannfield_arena_preview.webp",
        description: "Um estádio clássico com um clima tradicional de futebol!",
        features: "Versão Noturna Disponível, Design Limpo, Layout Tradicional",
        atmosphere: "Local esportivo clássico, ambiente familiar, competição pura"
    },
    {
        name: "Terra Devastada",
        image: "Wasteland_arena_preview.webp",
        description: "Arena pós-apocalíptica com um cenário único no deserto!",
        features: "Ambiente Distintivo, Tema Deserto, Atmosfera Única",
        atmosphere: "Inspirado em Mad Max, terreno acidentado, pôr do sol ao fundo"
    }
];

const cars = [
    {
        name: "Octane",
        image: "Octane_body_icon.webp",
        description: "O carro mais popular do Rocket League! Perfeito para todas as situações com ótima dirigibilidade.",
        stats: "Poder ★★★★☆, Manuseio ★★★★★, Altura ★★★★☆",
        hitbox: "Hitbox Octane - Versátil e confiável"
    },
    {
        name: "Dominus",
        image: "Dominus_body_icon.webp",
        description: "Elegante e poderoso, favorito dos freestylers e jogadores aéreos!",
        stats: "Poder ★★★★★, Manuseio ★★★★☆, Altura ★★★☆☆",
        hitbox: "Hitbox Dominus - Longo e baixo, ótimo para flicks"
    },
    {
        name: "Fennec",
        image: "Fennec_body_icon.webp",
        description: "Clássico moderno com hitbox do Octane em um design compacto!",
        stats: "Poder ★★★★☆, Manuseio ★★★★★, Altura ★★★★☆",
        hitbox: "Hitbox Fennec - Clareza visual e precisão"
    }
];

function showArena(index) {
    const arena = arenas[index];
    const display = document.getElementById('displayArea');
    display.innerHTML = `
        <h2>${arena.name}</h2>
            <img src="${arena.image}" alt="${arena.name}" class="game-image" onerror="this.onerror=null;this.src='DFH_Stadium_arena_preview.webp'">
            <div class="info-box">
            <p>${arena.description}</p>
            <p><strong>Características:</strong> ${arena.features}</p>
            <p><strong>Atmosfera:</strong> ${arena.atmosphere}</p>
        </div>
    `;
}

function showCar(index) {
    const car = cars[index];
    const display = document.getElementById('displayArea');
    display.innerHTML = `
        <h2>${car.name}</h2>
        <img src="${car.image}" alt="${car.name}" class="game-image">
        <div class="info-box">
            <p>${car.description}</p>
            <p><strong>Estatísticas:</strong> ${car.stats}</p>
            <p><strong>Caixa de Colisão:</strong> ${car.hitbox}</p>
        </div>
    `;
}

let isStatsVisible = false;

function toggleStats() {
    const display = document.getElementById('displayArea');
    if (!isStatsVisible) {
        display.innerHTML = `
            <h2>Classificações e Estatísticas</h2>
            <div class="stats-container">
                <h3>Ranks Competitivos</h3>
                <p>🥉 Bronze - Ponto de Partida</p>
                <p>🥈 Prata - Aprendendo Aéreos</p>
                <p>🥇 Ouro - Dominando Rotações</p>
                <p>💎 Platina - Mecânicas Avançadas</p>
                <p>💫 Diamante - Jogo Estratégico</p>
                <p>🏆 Campeão - Habilidades de Elite</p>
                <p>🚀 Grande Campeão - Nível Profissional</p>
                <p>⚡ Lenda Supersônica - Rank Supremo</p>
            </div>
        `;
    } else {
        showArena(0);
    }
    isStatsVisible = !isStatsVisible;
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
}