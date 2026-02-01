const BASE_URL = "https://striveschool-api.herokuapp.com/api/product/";
const TOKEN_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWNkOWY1Y2I1ZDAwMTU0ZjQzNTQiLCJpYXQiOjE3Njk1NDQ5MjEsImV4cCI6MTc3MDc1NDUyMX0.z6HKc9UTumzhvY2Xp5LZ_yR7-vx0YKg3knBYaxelosg";

//  Legge il token salvato
export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

//  Salva il token
export function setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

//  Headers con autenticazione
function authHeaders(extra = {}) {
    const token = getToken();
    if (!token) {
        throw new Error("TOKEN mancante: vai su login.html e inserisci il token.");
    }

    return {
        Authorization: `Bearer ${token}`,
        ...extra,
    };
}

//  GET tutti i prodotti
export async function apiGetAll() {
    const res = await fetch(BASE_URL, {
        headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Errore GET products");
    return res.json();
}

//  GET prodotto per ID
export async function apiGetById(id) {
    const res = await fetch(BASE_URL + encodeURIComponent(id), {
        headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Errore GET product by id");
    return res.json();
}

//  POST nuovo prodotto
export async function apiCreate(product) {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error("Errore POST create product");
    return res.json();
}

//  PUT modifica prodotto
export async function apiUpdate(id, product) {
    const res = await fetch(BASE_URL + encodeURIComponent(id), {
        method: "PUT",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error("Errore PUT update product");
    return res.json();
}

//  DELETE prodotto
export async function apiDelete(id) {
    const res = await fetch(BASE_URL + encodeURIComponent(id), {
        method: "DELETE",
        headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Errore DELETE product");
    return true;
}
