const fs = require("fs");
const animes= require("./animes.json")


function criaArquivo(obj, nomeArquivo = "animes.json") {
    try {
        const dadosJSON = JSON.stringify(obj, null, 2);
        fs.writeFileSync(nomeArquivo, dadosJSON, "utf8");
        console.log(` Arquivo criado com sucesso: ${nomeArquivo}`);
    } catch (erro) {
        console.error(" Erro ao criar o arquivo:", erro.message);
    }
}

function adicionarAnime(novoAnime) {
    if (!novoAnime || !novoAnime.titulo) {
        console.error(" Erro: O anime deve ter pelo menos o título!");
        return -1;
    }

    animes.push(novoAnime);
    
    console.log(` Anime "${novoAnime.titulo}" adicionado com sucesso!`);
    console.log(`Total de animes agora: ${animes.length}`);

    criaArquivo(animes);  // Atualiza o JSON automaticamente
    
    return animes.length - 1;
}

function mostrarAnimes(lista = animes) {
    console.log("=".repeat(90));
    console.log(" LISTA DE ANIMES".padStart(55));
    console.log("=".repeat(90));

    lista.forEach((anime, index) => {
        console.log(`\n ${index + 1}. ${anime.titulo}`);
        console.log(`   • Protagonista : ${anime.protagonista}`);
        console.log(`   • Autor        : ${anime.autor}`);
        console.log(`   • Ano          : ${anime.anoEntrada}`);
        console.log(`   • Episódios    : ${anime.episodios}`);
        console.log(`   • Original     : ${anime.original}`);
        console.log(`   • Gêneros      : ${anime.genero}`);
        console.log(`   • Sinopse      : ${anime.sinopse}`);
        console.log("-".repeat(90));
    });

    console.log(`\n Total de animes exibidos: ${lista.length}`);
}


console.log("Total de animes:", animes.length);
console.log("Primeiro anime:", animes[0].titulo);

criaArquivo(animes);          
mostrarAnimes();               


adicionarAnime({
    titulo: "Jujutsu Kaisen",
    protagonista: "Yuji Itadori",
    autor: "Gege Akutami",
    anoEntrada: "2020",
    episodios: "47+ (2 temporadas + filme)",
    sinopse: "Yuji Itadori engole um dedo amaldiçoado e entra no mundo das maldições.",
    original: "manga",
    genero: "Ação, Sobrenatural, Shonen, Horror"
});


mostrarAnimes();

let antesDe2018 = animes.filter((animes)=> animes.anoEntrada < 2018 );
console.log("\n" + "=".repeat(90));
console.log(" ANIMES LANÇADOS ANTES DE 2018".padStart(55));
console.log("=".repeat(90));

const textomaiusculo = animes.map(anime => ({
    ...anime,
    titulo: anime.titulo.toUpperCase()
}));

mostrarAnimes(antesDe2018);