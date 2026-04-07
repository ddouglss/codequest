// Evaluator simples e seguro (usa regex, não eval real)
function evaluateCode(code, language, level) {
    const testFn = level.testFn;
    if (typeof testFn === 'function') {
        const result = testFn(code);
        if (result === level.expectedOutput || result === null) {
            return {
                success: result !== null,
                output: result || 'Erro na lógica!',
                error: result === null ? 'Tente novamente! Verifique sintaxe.' : null
            };
        }
    }

    // Fallback regex para validação básica
    const patterns = {
        js: {
            print: /console\.log\s*\([^)]*\)/,
            variable: /let\s+\w+\s*=/,
            if: /if\s*\(/,
            while: /while\s*\(/,
            for: /for\s*\(/,
            function: /function\s+\w+\s*\(/
        },
        python: {
            print: /print\s*\(/,
            variable: /\w+\s*=/,
            if: /if\s+/,
            while: /while\s+/,
            for: /for\s+\w+\s+in/,
            function: /def\s+\w+\s*\(/
        }
        // Adicione para csharp/java similar
    };

    const langPatterns = patterns[language] || patterns.js;
    const hasPrint = langPatterns.print.test(code);
    const hasKeyFeature = Object.values(langPatterns).some(p => p.test(code));

    if (!hasPrint) {
        return { success: false, output: '', error: 'Use print/console.log para mostrar resultado.' };
    }

    return {
        success: hasKeyFeature,
        output: level.expectedOutput,
        error: hasKeyFeature ? null : 'Falta conceito do nível!'
    };
}

// Mock execução para output visual
function getMockOutput(levelExpected) {
    return levelExpected.includes('\\n') ? levelExpected.replace(/\\\\n/g, '\\n').split('\\n').join('\\n') : levelExpected;
}
