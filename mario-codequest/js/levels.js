const PHASES = [
  {
    id: 1,
    concept: "Sequência lógica",
    story: "Fase 1: O Portal Inicial está quebrado. Execute passos na ordem correta para abrir a passagem.",
    challenge: {
      js: "Escreva:\nmove(3);\njump();\nmove(2);",
      python: "Escreva:\nmove(3)\njump()\nmove(2)"
    },
    hint: {
      js: "Use as funções em sequência exata: move -> jump -> move.",
      python: "Sem ; no fim. Ordem importa."
    },
    solution: {
      js: "move(3);\njump();\nmove(2);",
      python: "move(3)\njump()\nmove(2)"
    },
    validator: (code) => /move\s*\(\s*3\s*\).*\bjump\s*\(\s*\).*\bmove\s*\(\s*2\s*\)/s.test(code),
    unlock: "dash"
  },
  {
    id: 2,
    concept: "Variáveis",
    story: "Fase 2: Configure energia para o personagem correr.",
    challenge: {
      js: "Crie variável energia=5 e use:\nmove(energia);",
      python: "Crie variável energia=5 e use:\nmove(energia)"
    },
    hint: {
      js: "let energia = 5;",
      python: "energia = 5"
    },
    solution: {
      js: "let energia = 5;\nmove(energia);",
      python: "energia = 5\nmove(energia)"
    },
    validator: (code) => /(let|var|const)?\s*energia\s*=\s*5/.test(code) && /move\s*\(\s*energia\s*\)/.test(code),
    unlock: "highJump"
  },
  {
    id: 3,
    concept: "Condicionais",
    story: "Fase 3: Um inimigo apareceu. Só pule se houver perigo.",
    challenge: {
      js: "Use if/else com enemyAhead:\nif (enemyAhead) jump(); else move(2);",
      python: "Use if/else com enemyAhead:\nif enemyAhead:\n    jump()\nelse:\n    move(2)"
    },
    hint: {
      js: "if (condição) { ... } else { ... }",
      python: "if condição:\n    ...\nelse:\n    ..."
    },
    solution: {
      js: "if (enemyAhead) {\n  jump();\n} else {\n  move(2);\n}",
      python: "if enemyAhead:\n    jump()\nelse:\n    move(2)"
    },
    validator: (code) => /\bif\b/.test(code) && /\belse\b/.test(code) && (/jump\s*\(/.test(code) || /move\s*\(/.test(code)),
    unlock: "enemyBypass"
  },
  {
    id: 4,
    concept: "Loops",
    story: "Fase 4: Colete moedas repetindo movimentos.",
    challenge: {
      js: "Use loop para coletar 4 moedas:\nfor (...) { collect(); }",
      python: "Use loop para coletar 4 moedas:\nfor i in range(4):\n    collect()"
    },
    hint: {
      js: "for (let i=0; i<4; i++)",
      python: "for i in range(4):"
    },
    solution: {
      js: "for (let i = 0; i < 4; i++) {\n  collect();\n}",
      python: "for i in range(4):\n    collect()"
    },
    validator: (code) => (/\bfor\b|\bwhile\b/.test(code)) && /collect\s*\(/.test(code),
    unlock: "coinMagnet"
  },
  {
    id: 5,
    concept: "Funções",
    story: "Fase 5: Crie uma função para completar o castelo final e salvar o mundo bugado.",
    challenge: {
      js: "Crie função vencer() que faz move(2) e jump(), depois chame vencer();",
      python: "Crie função vencer() que faz move(2) e jump(), depois chame vencer()"
    },
    hint: {
      js: "function vencer() { ... }",
      python: "def vencer():"
    },
    solution: {
      js: "function vencer() {\n  move(2);\n  jump();\n}\nvencer();",
      python: "def vencer():\n    move(2)\n    jump()\n\nvencer()"
    },
    validator: (code) => (/\bfunction\s+vencer\b|\bdef\s+vencer\b/.test(code)) && /vencer\s*\(\s*\)/.test(code),
    unlock: "winGame"
  }
];
