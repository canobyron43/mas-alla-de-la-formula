
function calcular() {

    const temperatura = Number(
        document.getElementById("temperatura").value
    );

    const resultado = document.getElementById("resultado");

    if (document.getElementById("temperatura").value === "" ||
        !Number.isFinite(temperatura) ||
        temperatura < -200 ||
        temperatura > 850) {

        resultado.textContent = "Ingresa una temperatura válida entre -200 y 850 °C.";
        return;
    }

    const resistencia = 100 * (1 + 0.00385 * temperatura);

    resultado.textContent =
        "Resultado: " + resistencia.toFixed(2) + " Ω";
}
