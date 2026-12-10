const entrada = require('readline-sync');

function validarPeca(diametro) {
    if (diametro >= 20 && diametro <= 25) {
        return "APROVADA";
    } else {
        return "REPROVADA";
    }
}

console.log("--- CONTROLE DE QUALIDADE ---");

for (let i = 1; i <= 3; i++) {
    let leitura = entrada.questionFloat(`Digite o diametro da peca ${i} (mm): `);

    let status = validarPeca(leitura);
    
    console.log(`Resultado da peca ${i}: ${status}\n`);
}