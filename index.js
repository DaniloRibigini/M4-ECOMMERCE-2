import { apiGetAll, setToken } from "./api.js";

const productsRow = document.getElementById("productsRow");
const spinner = document.getElementById("spinner");
const alertBox = document.getElementById("alert");

document.getElementById("btnReload").addEventListener("click", load);
document.getElementById("btnSetToken").addEventListener("click", () => {
  const token = prompt("Incolla qui il token (Bearer...) ottenuto da striveschool/studentlogin");
  if (token && token.trim()) {
    setToken(token.trim());
    load();
  }
});

function showError(msg) {
  alertBox.textContent = msg;
  alertBox.classList.remove("d-none");
}

function hideError() {
  alertBox.classList.add("d-none");
  alertBox.textContent = "";
}

function cardTemplate(p) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img src="${p.imageUrl}" class="card-img-top" alt="${p.name}" style="height: 220px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text text-muted mb-2">${p.brand}</p>
          <p class="card-text flex-grow-1">${p.description}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold">€ ${p.price}</span>
            <a class="btn btn-sm btn-outline-primary" href="./product.html?id=${p._id}">
              Dettaglio
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function load() {
  spinner.classList.remove("d-none");
  productsRow.classList.add("d-none");
  hideError();

  try {
    const products = await apiGetAll();
    productsRow.innerHTML = products.map(cardTemplate).join("");
    productsRow.classList.remove("d-none");
  } catch (err) {
    showError(err.message);
  } finally {
    spinner.classList.add("d-none");
  }
}

load();
