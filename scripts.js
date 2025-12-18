



const botaodeConverter = document.querySelector("#convert-button");
const currencySelect = document.querySelector("#currency-select");

function conversordevalor() {
    const valorParaConverter = document.querySelector("#input-de-conversao").value;
    const valorEmReal = document.querySelector(".currency-value-to-convert");
    const valorQueFoiConvertido = document.querySelector(".currency-value");

    const dolarToday = 5.0
    const euroToday = 6.2
    const bitcoinToday = 117000.0


    if (currencySelect.value === "dolar") {

        valorQueFoiConvertido.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(valorParaConverter / dolarToday)

    }


    if (currencySelect.value === "euro") {

        valorQueFoiConvertido.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(valorParaConverter / euroToday);

    }

    if (currencySelect.value === "bitcoin") {

        valorQueFoiConvertido.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "BTC",
        }).format(valorParaConverter / bitcoinToday);

    }


    valorEmReal.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(valorParaConverter);

}

function trocarNomeTextoImgDaMoeda() {
    const nomeDaMoeda = document.querySelector(".currency-name");
    const bandeiraDaMoeda = document.querySelector("#currency-img");

    if (currencySelect.value === "dolar") {
        nomeDaMoeda.innerHTML = "Dólar Americano";
        bandeiraDaMoeda.src = "./img/eua.svg";
    }

    if (currencySelect.value === "euro") {
        nomeDaMoeda.innerHTML = "Euro";
        bandeiraDaMoeda.src = "./img/euro.svg";
    }

    if (currencySelect.value === "bitcoin") {
        nomeDaMoeda.innerHTML = "Bitcoin";
        bandeiraDaMoeda.src = "./img/bitcoin.png";
    }
    
}



currencySelect.addEventListener("change",trocarNomeTextoImgDaMoeda )
botaodeConverter.addEventListener("click", conversordevalor);