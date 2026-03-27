const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function exibirSaudacao(nome) {
    const nomeLimpo = nome.trim();

    if (nomeLimpo.length > 0) {
        console.log(`Olá, ${nomeLimpo}!`);
    } else {
        console.log("Você não inseriu um nome válido.");
    }
}

rl.question("Qual é o seu nome? ", (nome) => {
    exibirSaudacao(nome);
    rl.close();
});