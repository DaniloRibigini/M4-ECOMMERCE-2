import { apiGetById } from "./api.js";

const spinner = document.getElementById("spinner");
const alertBox = document.getElementById("alert");
const content = document.getElementById("content");

function showError(msg) {
    alertBox.textContent = msg;
    alertBox.classList.remove("d-none");
}

function getIdFromQuery() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function load() {
    const id = getIdFromQuery();
    if (!id) {
        spinner.classList.add("d-none");
        showError("ID mancante nell'URL. Esempio: product.html?id=XXXX");
        return;
    }

    try {
        const p = await apiGetById(id);

        document.getElementById("img").src = p.imageUrl;
        document.getElementById("img").alt = p.name;
        document.getElementById("name").textContent = p.name;
        document.getElementById("brand").textContent = p.brand;
        document.getElementById("desc").textContent = p.description;
        document.getElementById("price").textContent = p.price;

        document.getElementById("editLink").href = `./backoffice.html?id=${p._id}`;

        content.classList.remove("d-none");
    } catch (err) {
        showError(err.message);
    } finally {
        spinner.classList.add("d-none");
    }
}

load();
