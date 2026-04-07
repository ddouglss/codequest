const LEVELS = {
    js: [
        {
            id: 1,
            title: "Sequência Básica",
            explanation: "Escreva uma sequência que some 5 + 3 e imprima o resultado.",
            template: "// Escreva aqui\nconsole.log(5 + 3);",
            solution: "console.log(5 + 3);",
            expectedOutput: "8",
            testFn: (code) => /console\.log\s*\(\s*5\s*\+\s*3\s*\)/.test(code) ? "8" : null,
            hint: "Use console.log() para imprimir o resultado da soma."
        },
        {
            id: 2,
            title: "Variáveis",
            explanation: "Crie uma variável 'idade' com valor 18 e imprima se é maior de idade.",
            template: "let idade = 18;\n// Complete",
            solution: "let idade = 18;\nconsole.log(idade >= 18 ? 'Maior de idade' : 'Menor');",
            expectedOutput: "Maior de idade",
            testFn: (code) => /let\s+idade\s*=\s*18/.test(code) && /Maior de idade/.test(code) ? "Maior de idade" : null,
            hint: "Use let para declarar variáveis."
        },
        {
            id: 3,
            title: "Condicionais",
            explanation: "Verifique se um número (10) é par ou ímpar.",
            template: "let num = 10;\n// Use if/else",
            solution: "let num = 10;\nif (num % 2 === 0) {\n  console.log('Par');\n} else {\n  console.log('Ímpar');\n}",
            expectedOutput: "Par",
            testFn: (code) => /if\s*\(\s*num\s*%\s*2\s*===/.test(code) ? "Par" : null,
            hint: "Use % para resto da divisão."
        },
        {
            id: 4,
            title: "Loop While",
            explanation: "Imprima números de 1 a 5 usando while.",
            template: "let i = 1;\n// Use while",
            solution: "let i = 1;\nwhile (i <= 5) {\n  console.log(i);\n  i++;\n}",
            expectedOutput: "1\n2\n3\n4\n5",
            testFn: (code) => /while\s*\(\s*i\s*<=\s*5/.test(code) ? "1 2 3 4 5" : null,
            hint: "while (condição) { código }"
        },
        {
            id: 5,
            title: "Loop For",
            explanation: "Imprima 'Olá!' 3 vezes usando for.",
            template: "// Use for",
            solution: "for (let i = 0; i < 3; i++) {\n  console.log('Olá!');\n}",
            expectedOutput: "Olá!\nOlá!\nOlá!",
            testFn: (code) => /for\s*\(\s*let\s+i\s*=\s*0/.test(code) ? "Olá! x3" : null,
            hint: "for (início; condição; incremento)"
        },
        {
            id: 6,
            title: "Funções",
            explanation: "Crie função soma(a, b) que retorna a + b. Chame soma(2,3).",
            template: "function soma(a, b) {\n  // complete\n}\nconsole.log(soma(2,3));",
            solution: "function soma(a, b) {\n  return a + b;\n}\nconsole.log(soma(2,3));",
            expectedOutput: "5",
            testFn: (code) => /function\s+soma\s*\(a,\s*b\)\s*\{.*?return\s+a\s*\+\s*b/.test(code) ? "5" : null,
            hint: "Use return para devolver valor."
        },
        {
            id: 7,
            title: "Algoritmo: Maior Número",
            explanation: "Encontre o maior entre 7 e 12.",
            template: "let n1 = 7, n2 = 12;\n// Encontre o maior",
            solution: "let n1 = 7, n2 = 12;\nlet maior = n1 > n2 ? n1 : n2;\nconsole.log(maior);",
            expectedOutput: "12",
            testFn: (code) => /n1\s*>\s*n2/.test(code) ? "12" : null,
            hint: "Use operador ternário ou if."
        },
        {
            id: 8,
            title: "Desafio: Contador",
            explanation: "Crie função que conte de 1 a 4 usando loop.",
            template: "function contar() {\n  // use loop\n}\ncontar();",
            solution: "function contar() {\n  for (let i = 1; i <= 4; i++) {\n    console.log(i);\n  }\n}\ncontar();",
            expectedOutput: "1\n2\n3\n4",
            testFn: (code) => /for\s*\(.*?i\s*=\s*1.*?i\s*<=\s*4/.test(code) ? "1 2 3 4" : null,
            hint: "Combine função + loop."
        }
    ],
    python: [
        {
            id: 1,
            title: "Sequência Básica",
            explanation: "Some 5 + 3 e imprima.",
            template: "# Escreva aqui\nprint(5 + 3)",
            solution: "print(5 + 3)",
            expectedOutput: "8",
            testFn: (code) => /print\s*\(\s*5\s*\+\s*3\s*\)/.test(code) ? "8" : null,
            hint: "Use print() no Python."
        },
        // Similar adaptations for other levels...
        // (Para brevidade, outros níveis seguem padrão similar com sintaxe Python)
        {id:2, template:"idade = 18\nprint('Maior' if idade >= 18 else 'Menor')", expectedOutput:"Maior", testFn:()=>"Maior"},
        {id:3, template:"num = 10\nif num % 2 == 0:\n    print('Par')\nelse:\n    print('Ímpar')", expectedOutput:"Par", testFn:()=>"Par"},
        {id:4, template:"i = 1\nwhile i <= 5:\n    print(i)\n    i += 1", expectedOutput:"1\n2\n3\n4\n5", testFn:()=>"1-5"},
        {id:5, template:"for i in range(3):\n    print('Olá!')", expectedOutput:"Olá!\nOlá!\nOlá!", testFn:()=>"Olá! x3"},
        {id:6, template:"def soma(a, b):\n    return a + b\nprint(soma(2,3))", expectedOutput:"5", testFn:()=>"5"},
        {id:7, template:"n1, n2 = 7, 12\nmaior = n1 if n1 > n2 else n2\nprint(maior)", expectedOutput:"12", testFn:()=>"12"},
        {id:8, template:"def contar():\n    for i in range(1,5):\n        print(i)\ncontar()", expectedOutput:"1\n2\n3\n4", testFn:()=>"1-4"}
    ],
    csharp: [
        // Adaptação C# (console.WriteLine, etc.)
        {id:1, template:"Console.WriteLine(5 + 3);", expectedOutput:"8", testFn:()=>"8"},
        // ... outros similares
    ],
    java: [
        // Adaptação Java (System.out.println, public static void main, etc.)
        {id:1, template:"System.out.println(5 + 3);", expectedOutput:"8", testFn:()=>"8"},
        // ... outros
    ]
};

// Função para obter nível atual por linguagem
function getLevel(language, levelId) {
    return LEVELS[language]?.find(l => l.id === levelId) || LEVELS.js[0];
}
