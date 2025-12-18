const form = document.forms["formNewItem"];
const msg = document.getElementById("msg");

function muunnaCelsiustoFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
}

function muunnaFahrenheittoCelsius(fahrenheit) {
    return ((fahrenheit - 32) * 5) / 9;
}

function näytäCelsius() {
    let celsius = document.getElementById("celsiusKenttä").value;

    // Tarkistaa, ettei kenttä ole tyhjä TAI NaN = Not a Number
    if (celsius === "" || isNaN(celsius)) {
        msg.classList.add("error");
        msg.innerHTML = "Anna lämpötila!";

        setTimeout(() => {
            msg.innerHTML = "";
            msg.classList.remove("error");
        }, 3000);

        return;
    }

    // Jos celsius on pienempi kuin nollapiste annetaan ilmoitus
    if (celsius < -273.15) {
        msg.classList.add("error");
        msg.innerHTML = "Nollapisteen alapuolella!";

        setTimeout(() => {
            msg.innerHTML = "";
            msg.classList.remove("error");
        }, 3000);

        return;
    }

    let fahrenheit = muunnaCelsiustoFahrenheit(celsius);
    // Pyörristetään tulos yhden desimaalin tarkkuudella
    let f = fahrenheit.toFixed(1);
    document.getElementById("tulos").innerHTML = `${celsius}°C on ${f}°F`;
}

function näytäFahrenheit() {
    let fahrenheit = document.getElementById("fahrenheitKenttä").value; // Luetaan fahrenheit-kenttä

    if (fahrenheit === "" || isNaN(fahrenheit)) {
        msg.classList.add("error");
        msg.innerHTML = "Anna lämpötila!";

        setTimeout(() => {
            msg.innerHTML = "";
            msg.classList.remove("error");
        }, 3000);

        return;
    }

    // Jos fahrenheit on nollapisteen alapuolella annetaan ilmoitus
    if (fahrenheit < -459.67) {
        msg.classList.add("error");
        msg.innerHTML = "Nollapisteen alapuolella!";

        setTimeout(() => {
            msg.innerHTML = "";
            msg.classList.remove("error");
        }, 3000);

        return;
    }

    let celsius = muunnaFahrenheittoCelsius(fahrenheit);
    let c = celsius.toFixed(1);
    document.getElementById("tulos2").innerHTML = `${fahrenheit}°F on ${c}°C`;
}

// Tyhjentää tuloksen kun kenttä on valittu
function tyhjennäTulos() {
    document.getElementById("tulos").innerHTML = "";
    document.getElementById("tulos2").innerHTML = "";
}

document.getElementById("celsiusKenttä").addEventListener("focus", tyhjennäTulos);
document.getElementById("fahrenheitKenttä").addEventListener("focus", tyhjennäTulos);

form.addEventListener("submit", function (event) {
    event.preventDefault();
});
