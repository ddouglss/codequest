// Estado do jogo
let gameState = {
    currentLevel: 1,
    maxLevel: 8,
    language: 'js',
    score: 0,
    achievements: [],
    timer: null
};

// Elementos DOM
const elements = {
    language: document.getElementById('language'),
    codeEditor: document.getElementById('codeEditor'),
    explanation: document.getElementById('explanation'),
    testBtn: document.getElementById('testBtn'),
    hintBtn: document.getElementById('hintBtn'),
    solutionBtn: document.getElementById('solutionBtn'),
    nextBtn: document.getElementById('nextBtn'),
    feedback: document.getElementById('feedback'),
    output: document.getElementById('output'),
    progressFill: document.getElementById('progressFill'),
    levelInfo: document.getElementById('levelInfo'),
    score: document.getElementById('score'),
    achievements: document.getElementById('achieveList'),
    timer: document.getElementById('timer'),
    timeLeft: document.getElementById('timeLeft'),
    toggleTheme: document.getElementById('toggleTheme')
};

// Inicializar jogo
function initGame() {
    loadLevel(gameState.currentLevel);
    bindEvents();
    updateProgress();
    updateAchievements();
    document.body.classList.add('dark');
}

// Carregar nível atual
function loadLevel(levelId) {
    const level = getLevel(gameState.language, levelId);
    elements.explanation.innerHTML = `<strong>${level.title}</strong><br>${level.explanation}`;
    elements.codeEditor.value = level.template;
    elements.nextBtn.disabled = true;
    elements.feedback.style.opacity = '0';
    gameState.currentLevel = levelId;
    elements.levelInfo.textContent = `Nível ${levelId}/${gameState.maxLevel}`;
}

// Eventos
function bindEvents() {
    elements.language.addEventListener('change', (e) => {
        gameState.language = e.target.value;
        loadLevel(gameState.currentLevel);
    });

    elements.testBtn.addEventListener('click', testCode);

    elements.hintBtn.addEventListener('click', showHint);

    elements.solutionBtn.addEventListener('click', showSolution);

    elements.nextBtn.addEventListener('click', nextLevel);

    elements.toggleTheme.addEventListener('click', toggleTheme);
}

// Testar código
function testCode() {
    const code = elements.codeEditor.value;
    const level = getLevel(gameState.language, gameState.currentLevel);
    const result = evaluateCode(code, gameState.language, level);

    elements.output.textContent = result.output || '';
    elements.nextBtn.disabled = !result.success;

    if (result.success) {
        elements.feedback.textContent = '✅ Correto! Ótimo trabalho!';
        elements.feedback.className = 'feedback-success';
        gameState.score += 10 * gameState.currentLevel;
        unlockAchievement(`Nível ${gameState.currentLevel}`);
        updateProgress();
        updateScore();
    } else {
        elements.feedback.textContent = result.error || '❌ Tente novamente!';
        elements.feedback.className = 'feedback-error';
    }

    elements.feedback.style.opacity = '1';
}

// Mostrar dica
function showHint() {
    const level = getLevel(gameState.language, gameState.currentLevel);
    alert(level.hint || 'Pense na lógica do problema!');
}

// Mostrar solução
function showSolution() {
    const level = getLevel(gameState.language, gameState.currentLevel);
    elements.codeEditor.value = level.solution;
    alert('Aqui está a solução comentada. Tente entender!');
}

// Próximo nível
function nextLevel() {
    if (gameState.currentLevel < gameState.maxLevel) {
        loadLevel(gameState.currentLevel + 1);
    } else {
        alert('🎉 Parabéns! Você completou todos os níveis!');
    }
}

// Atualizar progresso
function updateProgress() {
    const progress = (gameState.currentLevel / gameState.maxLevel) * 100;
    elements.progressFill.style.width = progress + '%';
}

// Atualizar pontuação
function updateScore() {
    elements.score.textContent = `⭐ ${gameState.score}`;
}

// Conquistas
function unlockAchievement(name) {
    if (!gameState.achievements.includes(name)) {
        gameState.achievements.push(name);
        const badge = document.createElement('div');
        badge.className = 'achievement unlocked';
        badge.textContent = name;
        elements.achievements.appendChild(badge);
        setTimeout(() => badge.classList.add('unlocked'), 100);
    }
}

function updateAchievements() {
    elements.achievements.innerHTML = '';
    gameState.achievements.forEach(name => {
        const badge = document.createElement('div');
        badge.className = 'achievement';
        badge.textContent = name;
        elements.achievements.appendChild(badge);
    });
}

// Tema
function toggleTheme() {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    elements.toggleTheme.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}

// Iniciar ao carregar
document.addEventListener('DOMContentLoaded', initGame);
