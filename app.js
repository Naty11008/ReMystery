// -------------------------
// Ejecutar consultas SQL
// -------------------------
document.getElementById("run").addEventListener("click", async () => {
    const query = document.getElementById("editor").value;

    const res = await fetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
    });

    const data = await res.json();

    const output = document.getElementById("output");

    if (data.error) {
        output.innerHTML = `<div class="error">❌ Error: ${data.error}</div>`;
        return;
    }

    if (!data.rows || data.rows.length === 0) {
        output.innerHTML = `<div class="empty">Sin resultados.</div>`;
        return;
    }

    // Crear tabla
    const headers = Object.keys(data.rows[0]);
    let table = `<table><thead><tr>`;

    headers.forEach(h => table += `<th>${h}</th>`);
    table += `</tr></thead><tbody>`;

    data.rows.forEach(row => {
        table += `<tr>`;
        headers.forEach(h => table += `<td>${row[h]}</td>`);
        table += `</tr>`;
    });

    table += `</tbody></table>`;
    output.innerHTML = table;
});


// ----------------------------
// SISTEMA DE ADIVINAR ASESINO
// ----------------------------

// Nombre del asesino
const KILLER_NAME = "Todd Fang";

// Intentos restantes
let attempts = 3;

// Evento del botón
document.getElementById("checkKiller").addEventListener("click", () => {
    const input = document.getElementById("killerInput").value.trim();
    const result = document.getElementById("killerResult");

    if (attempts <= 0) {
        result.innerHTML = "❌ Ya no tienes intentos.";
        return;
    }

    if (!input) {
        result.innerHTML = "⚠️ Escribe un nombre.";
        return;
    }

    if (input.toLowerCase() === KILLER_NAME.toLowerCase()) {
        result.innerHTML = `🎉 Correcto, ${KILLER_NAME} era el asesino. ¡Felicidades!`;
        attempts = 0; // bloquear
        return;
    }

    attempts--;

    if (attempts > 0) {
        result.innerHTML = `❌ Incorrecto. Te quedan ${attempts} intento(s).`;
    } else {
        result.innerHTML = `💀 Fallaste. El asesino era **${KILLER_NAME}**.`;
    }
});
