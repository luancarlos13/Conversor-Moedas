const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

function convertValues() {
   const inputCurrencyValue = document.querySelector(".currency-input").value
   const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // Valor em Real //
   const currencyValueConverted = document.querySelector(".currency-value") // Valor em Dólar e Euro //

   console.log(currencySelect.value)
   const dolarToday = 5.07;
   const euroToday = 5.90;
   const libraToday = 6.81;
   const bitcoinToday =376.875;

   const convertedValue = inputCurrencyValue / dolarToday;

   if(currencySelect.value === "dolar") { // Se o valor selecionado for Dólar, faça a conversão para Dólar //
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", { // Formatação para Dólar //
      style: "currency",
      currency: "USD"
   }).format(inputCurrencyValue / dolarToday);

   }
   if(currencySelect.value === "euro") { // Se o valor selecionado for Euro, faça a conversão para Euro //
      currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", { // Formatação para Euro //
         style: "currency",
         currency: "EUR"
      }).format(inputCurrencyValue / euroToday);
   }

   if(currencySelect.value === "libra") { // Se o valor selecionado for Libra, faça a conversão para Libra //
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", { // Formatação para Libra //
      style: "currency",
      currency: "GBP"
   }).format(inputCurrencyValue / libraToday);

   }

    if(currencySelect.value === "bitcoin") { // Se o valor selecionado for Bitcoin, faça a conversão para Bitcoin //
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", { // Formatação para Bitcoin //
      style: "currency",
      currency: "BTC"
   }).format(inputCurrencyValue / bitcoinToday);

   }
  
   currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", { // Formatação para Real //
      style: "currency",
      currency: "BRL"
   }).format(inputCurrencyValue);

}

function changeCurrency() {
     const currencyName = document.getElementById("currency-name");
     const currencyImage = document.querySelector(".currency-img");

    if(currencySelect.value === "dolar") {
       currencyName.innerHTML = "Dólar americano";
       currencyImage.src = "./assets/dólar.png";
    }

    if(currencySelect.value === "euro") {
       currencyName.innerHTML = "Euro";
       currencyImage.src = "./assets/euro.png";
    }

     if(currencySelect.value === "libra") {
       currencyName.innerHTML = "Libra Esterlina";
       currencyImage.src = "./assets/libra.png";
    }

     if(currencySelect.value === "bitcoin") {
       currencyName.innerHTML = "Bitcoin";
       currencyImage.src = "./assets/bitcoin.png";
    }

    convertValues();
}

currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);