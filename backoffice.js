import { apiCreate, apiDelete, apiGetById, apiUpdate, setToken } from "./api.js";

const form = document.getElementById("productForm");
const alertBox = document.getElementById("alert");

const pageTitle = document.getElementById("pageTitle");
const btnDelete = document.getElementById("btnDelete");
const btnReset = document.getElementById("btnReset");

document.getElementById("btnSetToken").addEventListener("click", () => {
    const token = prompt("Incolla qui il token (Bearer...) ottenuto da striveschool/studentlogin");
    if (token && token.trim()) setToken(token.trim());
});

function getIdFromQuery() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function showAlert(msg, type = "danger") {
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = msg;
    alertBox.classList.remove("d-none");
}

function hideAlert() {
    alertBox.classList.add("d-none");
    alertBox.textContent = "";
}

function getProductFromForm() {
    return {
        name: document.getElementById("name").value.trim(),
        description: document.getElementById("description").value.trim(),
        brand: document.getElementById("brand").value.trim(),
        imageUrl: document.getElementById("imageUrl").value.trim(),
        price: Number(document.getElementById("price").value),
    };
}

function fillForm(p) {
    document.getElementById("name").value = p.name ?? "";
    document.getElementById("description").value = p.description ?? "";
    document.getElementById("brand").value = p.brand ?? "";
    document.getElementById("imageUrl").value = p.imageUrl ?? "";
    document.getElementById("price").value = p.price ?? "";
}

async function initEditModeIfNeeded() {
    const id = getIdFromQuery();
    if (!id) return;

    pageTitle.textContent = "Modifica prodotto";
    btnDelete.classList.remove("d-none");

    try {
        const product = await apiGetById(id);
        fillForm(product);
    } catch (err) {
        showAlert(err.message);
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAlert();

    const id = getIdFromQuery();
    const product = getProductFromForm();

    try {
        if (!id) {
            const created = await apiCreate(product);
            showAlert("Prodotto creato con successo!", "success");
            // dopo create, ti mando direttamente in edit mode
            window.location.href = `./backoffice.html?id=${created._id}`;
        } else {
            await apiUpdate(id, product);
            showAlert("Prodotto aggiornato con successo!", "success");
        }
    } catch (err) {
        showAlert(err.message);
    }
});

btnDelete.addEventListener("click", async () => {
    const id = getIdFromQuery();
    if (!id) return;

    const ok = confirm("Sicuro di voler eliminare questo prodotto?");
    if (!ok) return;

    hideAlert();
    try {
        await apiDelete(id);
        showAlert("Prodotto eliminato!", "success");
        setTimeout(() => (window.location.href = "./index.html"), 600);
    } catch (err) {
        showAlert(err.message);
    }
});

btnReset.addEventListener("click", () => {
    // se sei in edit mode, ricarica i dati dal server (comodo)
    const id = getIdFromQuery();
    if (id) window.location.reload();
    else form.reset();
});

initEditModeIfNeeded();

