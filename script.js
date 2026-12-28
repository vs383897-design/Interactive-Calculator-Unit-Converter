
let display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/.()\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = Number(result.toFixed(8)).toString();

    } catch {
        display.value = "Error";
    }
}

function convertKM() {
    let km = parseFloat(document.getElementById("km").value);

    if (!Number.isFinite(km) || km < 0) {
        document.getElementById("kmResult").innerText =
            "Please enter a valid positive number";
        return;
    }

    let miles = km * 0.621371;

    document.getElementById("kmResult").innerText =
        km + " KM = " + miles.toFixed(3) + " Miles";
}

function convertTemp() {
    let celsius = parseFloat(
        document.getElementById("celsius").value
    );

    if (!Number.isFinite(celsius)) {
        document.getElementById("tempResult").innerText =
            "Please enter a valid temperature";
        return;
    }

    let fahrenheit = (celsius * 9 / 5) + 32;

    document.getElementById("tempResult").innerText =
        celsius + "°C = " + fahrenheit.toFixed(2) + "°F";
}
