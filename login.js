import { setToken } from "./api.js";

const APP_PASSWORD = "1234";

// Incolla qui SOLO il token (senza "Bearer ")
const FIXED_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWNkOWY1Y2I1ZDAwMTU0ZjQzNTQiLCJpYXQiOjE3Njk1NDQ5MjEsImV4cCI6MTc3MDc1NDUyMX0.z6HKc9UTumzhvY2Xp5LZ_yR7-vx0YKg3knBYaxelosg";

const alertBox = document.getElementById("alert");
const passwordEl = document.getElementById("password");
const btnLogin = document.getElementById("btnLogin");

function showAlert(msg, type = "danger") {
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = msg;
    alertBox.classList.remove("d-none");
}

btnLogin.addEventListener("click", () => {
    const pw = passwordEl.value.trim();

    if (!pw) return showAlert("Inserisci la password.");
    if (pw !== APP_PASSWORD) return showAlert("Password errata.");

    if (!FIXED_TOKEN) return showAlert("Token non impostato in js/login.js");

    setToken(FIXED_TOKEN);
    showAlert("Login ok! Token salvato ✅", "success");

    setTimeout(() => {
        window.location.href = "./backoffice.html";
    }, 600);
});
