const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const phaseLabel = document.getElementById("phaseLabel");
const livesLabel = document.getElementById("livesLabel");
const coinsLabel = document.getElementById("coinsLabel");
const progressLabel = document.getElementById("progressLabel");
const challengeTitle = document.getElementById("challengeTitle");
const storyText = document.getElementById("storyText");
const challengeText = document.getElementById("challengeText");
const codeInput = document.getElementById("codeInput");
const feedback = document.getElementById("feedback");
const exampleBox = document.getElementById("exampleBox");
const runCodeBtn = document.getElementById("runCodeBtn");
const hintBtn = document.getElementById("hintBtn");
const solutionBtn = document.getElementById("solutionBtn");
const langSelect = document.getElementById("langSelect");

const game = {
  phase: 1,
  maxPhase: 5,
  lives: 3,
  coins: 0,
  lang: "js",
  enemyAhead: true,
  unlocked: {
    dash: false,
    highJump: false,
    enemyBypass: false,
    coinMagnet: false,
    winGame: false
  },
  world: {
    gravity: 0.6,
    floor: 360,
    platforms: [
      { x: 180, y: 300, w: 120, h: 14 },
      { x: 380, y: 250, w: 120, h: 14 },
      { x: 600, y: 210, w: 140, h: 14 }
    ],
    coins: [
      { x: 220, y: 270, r: 8, taken: false },
      { x: 430, y: 220, r: 8, taken: false },
      { x: 650, y: 180, r: 8, taken: false }
    ],
    enemies: [{ x: 520, y: 336, w: 30, h: 24, dir: 1 }]
  },
  keys: {}
};

const player = {
  x: 40, y: 330, w: 26, h: 30,
  vx: 0, vy: 0, speed: 3.2,
  jumpForce: -10.5,
  grounded: false,
  color: "#ef4444"
};

function resetWorldObjects() {
  game.world.coins.forEach(c => c.taken = false);
}

function loadPhase() {
  const phase = PHASES[game.phase - 1];
  phaseLabel.textContent = game.phase;
  challengeTitle.textContent = `Fase ${phase.id} — ${phase.concept}`;
  storyText.textContent = phase.story;
  challengeText.textContent = phase.challenge[game.lang];
  codeInput.value = "";
  feedback.className = "feedback";
  feedback.textContent = "Resolva o desafio para desbloquear habilidade desta fase.";
  exampleBox.textContent = `Exemplo (${game.lang === "js" ? "JavaScript" : "Python"}):\n${phase.challenge[game.lang]}`;
  updateHUD();
}

function updateHUD() {
  livesLabel.textContent = game.lives;
  coinsLabel.textContent = game.coins;
  progressLabel.textContent = `${Math.round(((game.phase - 1) / game.maxPhase) * 100)}%`;
}

function rectsCollide(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function handleInput() {
  player.vx = 0;
  if (game.keys["ArrowRight"]) player.vx = player.speed;
  if (game.keys["ArrowLeft"]) player.vx = -player.speed;

  // Pulo por "borda de subida" da tecla para evitar falhas de leitura contínua
  if (game.keys["SpacePressed"] && player.grounded) {
    player.vy = player.jumpForce;
    player.grounded = false;
    beep(420, 0.05);
  }

  // Consome o evento de pressionar espaço (single-shot)
  game.keys["SpacePressed"] = false;
}

function physics() {
  player.x += player.vx;
  player.vy += game.world.gravity;
  player.y += player.vy;

  if (player.y + player.w > game.world.floor) {
    player.y = game.world.floor - player.h;
    player.vy = 0;
    player.grounded = true;
  }

  player.grounded = false;
  for (const p of game.world.platforms) {
    const wasAbove = player.y + player.h - player.vy <= p.y + 2;
    if (rectsCollide(player, p) && player.vy >= 0 && wasAbove) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.grounded = true;
    }
  }

  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  for (const c of game.world.coins) {
    if (!c.taken) {
      const dx = (player.x + player.w / 2) - c.x;
      const dy = (player.y + player.h / 2) - c.y;
      const d = Math.hypot(dx, dy);
      if (d < 20) {
        c.taken = true;
        game.coins++;
        updateHUD();
        beep(700, 0.04);
      }
    }
  }

  for (const e of game.world.enemies) {
    e.x += 1.2 * e.dir;
    if (e.x < 460 || e.x > 620) e.dir *= -1;
    if (rectsCollide(player, e)) {
      player.x = 40;
      player.y = 330;
      game.lives--;
      updateHUD();
      feedback.className = "feedback err";
      feedback.textContent = "Você encostou no inimigo! -1 vida.";
      beep(180, 0.12);
      if (game.lives <= 0) {
        game.lives = 3;
        game.coins = 0;
        game.phase = 1;
        resetWorldObjects();
        loadPhase();
      }
    }
  }
}

function drawBackground() {
  ctx.fillStyle = "#7ec0ee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#5ab552";
  ctx.fillRect(0, game.world.floor, canvas.width, canvas.height - game.world.floor);

  ctx.fillStyle = "#3d8d3a";
  for (let i = 0; i < canvas.width; i += 80) {
    ctx.fillRect(i, game.world.floor, 40, 18);
  }
}

function drawPlatforms() {
  ctx.fillStyle = "#8b5a2b";
  for (const p of game.world.platforms) {
    ctx.fillRect(p.x, p.y, p.w, p.h);
  }
}

function drawCoins() {
  for (const c of game.world.coins) {
    if (c.taken) continue;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd166";
    ctx.fill();
  }
}

function drawEnemies() {
  ctx.fillStyle = "#2d3748";
  for (const e of game.world.enemies) {
    ctx.fillRect(e.x, e.y, e.w, e.h);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(e.x + 4, e.y + 4, 6, 6);
    ctx.fillStyle = "#2d3748";
  }
}

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.fillStyle = "#111";
  ctx.fillRect(player.x + 18, player.y + 8, 4, 4);
}

function drawGoal() {
  const gx = 840, gy = 300;
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(gx, gy, 8, 60);
  ctx.fillStyle = "#fef08a";
  ctx.fillRect(gx + 8, gy, 24, 14);

  if (player.x + player.w > gx && game.phase === game.maxPhase && game.unlocked.winGame) {
    feedback.className = "feedback ok";
    feedback.textContent = "🎉 Você salvou o mundo bugado! Jogo concluído.";
    beep(900, 0.2);
  }
}

function render() {
  drawBackground();
  drawPlatforms();
  drawCoins();
  drawEnemies();
  drawPlayer();
  drawGoal();
}

function loop() {
  handleInput();
  physics();
  render();
  requestAnimationFrame(loop);
}

function unlockAbility(key) {
  game.unlocked[key] = true;
  feedback.className = "feedback ok";
  feedback.textContent = `Desafio correto! Habilidade desbloqueada: ${key}.`;
  beep(540, 0.09);

  if (key === "dash") player.speed = 4.2;
  if (key === "highJump") player.jumpForce = -12.2;
  if (key === "enemyBypass") game.enemyAhead = false;
  if (key === "coinMagnet") {
    game.world.coins.forEach(c => {
      if (!c.taken) {
        c.taken = true;
        game.coins++;
      }
    });
    updateHUD();
  }

  if (game.phase < game.maxPhase) {
    game.phase++;
    resetWorldObjects();
    loadPhase();
  } else if (key === "winGame") {
    progressLabel.textContent = "100%";
  }
}

function normalizeCode(code) {
  return code.replace(/\s+/g, " ").trim();
}

function validateChallenge() {
  const phase = PHASES[game.phase - 1];
  const userCode = codeInput.value.trim();

  if (!userCode) {
    feedback.className = "feedback err";
    feedback.textContent = "Digite um código para tentar resolver o desafio.";
    return;
  }

  const ok = phase.validator(normalizeCode(userCode));
  if (ok) {
    unlockAbility(phase.unlock);
  } else {
    game.lives--;
    updateHUD();
    feedback.className = "feedback err";
    feedback.textContent = "Código incorreto. Revise a sintaxe e a lógica. Você perdeu 1 vida.";
    beep(190, 0.1);

    if (game.lives <= 0) {
      game.lives = 3;
      game.coins = 0;
      game.phase = 1;
      Object.keys(game.unlocked).forEach(k => game.unlocked[k] = false);
      player.speed = 3.2;
      player.jumpForce = -10.5;
      resetWorldObjects();
      loadPhase();
      feedback.className = "feedback err";
      feedback.textContent = "Game Over! Reiniciando da fase 1.";
    }
  }
}

function giveHint() {
  const phase = PHASES[game.phase - 1];
  feedback.className = "feedback";
  feedback.textContent = `💡 Dica: ${phase.hint[game.lang]}`;
}

function showSolution() {
  const phase = PHASES[game.phase - 1];
  codeInput.value = phase.solution[game.lang];
  feedback.className = "feedback";
  feedback.textContent = "Solução exibida. Estude e tente escrever novamente.";
}

function beep(freq = 440, duration = 0.08) {
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.frequency.value = freq;
    osc.type = "square";
    gain.gain.value = 0.02;
    osc.start();
    osc.stop(audio.currentTime + duration);
  } catch (_) {}
}

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName ? el.tagName.toLowerCase() : "";
  return tag === "input" || tag === "textarea" || el.isContentEditable;
}

function normalizeControlKey(e) {
  // Suporte amplo: alguns navegadores/teclados retornam variações
  if (e.code === "ArrowRight" || e.key === "ArrowRight") return "ArrowRight";
  if (e.code === "ArrowLeft" || e.key === "ArrowLeft") return "ArrowLeft";

  // Space pode vir como "Space", "Spacebar" ou key = " "
  if (e.code === "Space" || e.code === "Spacebar" || e.key === " " || e.key === "Spacebar") {
    return "Space";
  }

  return e.code || e.key;
}

window.addEventListener("keydown", e => {
  const k = normalizeControlKey(e);

  // Evita scroll com espaço/setas no navegador durante o jogo
  if (k === "Space" || k === "ArrowLeft" || k === "ArrowRight") {
    if (!isTypingTarget(e.target)) {
      e.preventDefault();
    }
  }

  // Não capturar comando do jogo enquanto usuário digita no editor
  if (isTypingTarget(e.target)) return;

  // "pressed" para detectar o clique inicial do espaço no frame
  if (k === "Space" && !game.keys["Space"]) {
    game.keys["SpacePressed"] = true;
  }

  game.keys[k] = true;
});

window.addEventListener("keyup", e => {
  const k = normalizeControlKey(e);

  if (k === "Space" || k === "ArrowLeft" || k === "ArrowRight") {
    if (!isTypingTarget(e.target)) {
      e.preventDefault();
    }
  }

  if (isTypingTarget(e.target)) return;

  game.keys[k] = false;
});

runCodeBtn.addEventListener("click", validateChallenge);
hintBtn.addEventListener("click", giveHint);
solutionBtn.addEventListener("click", showSolution);
langSelect.addEventListener("change", (e) => {
  game.lang = e.target.value;
  loadPhase();
});

loadPhase();
loop();
