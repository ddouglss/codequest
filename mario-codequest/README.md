# Mario CodeQuest (Plataforma 2D Educativo)

Jogo educativo inspirado em plataforma 2D clássica, onde você aprende programação controlando ações do personagem por pequenos trechos de código.

## Estrutura de pastas

```bash
mario-codequest/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── game.js
│   └── levels.js
└── README.md
```

## Como rodar

1. Entre na pasta:
   ```bash
   cd mario-codequest
   ```
2. Abra no navegador:
   - Windows:
     ```bash
     start index.html
     ```

## Mini história

O mundo digital foi corrompido por bugs. Cada fase conserta uma parte do sistema. Para avançar, você resolve desafios de código que desbloqueiam habilidades.

## Mecânica

- Movimento em plataforma 2D: andar, pular, coletar moedas, evitar inimigos.
- Resolver desafio de código desbloqueia habilidade da fase.
- Sistema de vidas/tentativas.
- Moedas por progresso.
- Feedback visual e textual (acerto/erro).
- Dica e solução por fase.
- Seleção de linguagem: JavaScript ou Python.

## O que cada fase ensina

1. **Fase 1 – Sequência lógica**  
   Ensina ordem de execução de comandos.

2. **Fase 2 – Variáveis**  
   Ensina declarar variável e usar no comando.

3. **Fase 3 – Condicionais (if/else)**  
   Ensina tomar decisão com base em condição.

4. **Fase 4 – Loops (for/while)**  
   Ensina repetição para coletar múltiplos itens.

5. **Fase 5 – Funções**  
   Ensina encapsular ações e reutilizar.

## Observações

- É um protótipo educacional focado em lógica e progressão didática.
- O validador usa regras simples (parser baseado em padrões), ideal para iniciantes.
- Fácil de expandir: adicione novas fases em `js/levels.js`.
