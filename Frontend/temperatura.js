const key = "6754b9dcfa512e52090b85c148cfc100";

async function buscarCidade(cidade) {

    const dados = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
    ).then(res => res.json());

    if (dados.cod == "404") {
        alert("Cidade não encontrada!");
        return;
    }

    colocarDadosNaTela(dados);
}

function colocarDadosNaTela(dados) {

    document.querySelector(".cidade").innerHTML =
        "Tempo em: " + dados.name;

    document.querySelector(".temp").innerHTML =
        Math.floor(dados.main.temp) + "°C";

    document.querySelector(".texto-previsao").innerHTML =
        dados.weather[0].description;

    document.querySelector(".umidade").innerHTML =
        "Umidade: " + dados.main.humidity + "%";

    document.querySelector(".img-previsao").src =
        `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;
}

function cliqueNoBotao() {

    const cidade = document.querySelector(".input-cidade").value;

    buscarCidade(cidade);
}