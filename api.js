/*
 * Copyright (c) 2025 Your Company Name
 * All rights reserved.
 */
// api.js
const BASE_URL = "https://fakestoreapi.com";

// Función genérica para manejar requests y errores
async function httpJson(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} -> ${txt || "sin cuerpo"}`);
  }
  return res.json();
}

// 📦 GET: Todos los productos
export async function obtenerProductos() {
  return httpJson(`${BASE_URL}/products`);
}

// 🔍 GET: Producto por ID
export async function obtenerProducto(id) {
  return httpJson(`${BASE_URL}/products/${id}`);
}

// ➕ POST: Crear producto nuevo
export async function agregarProducto(producto) {
  return httpJson(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
}

// 🗑️ DELETE: Eliminar producto por ID
export async function eliminarProducto(id) {
  return httpJson(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });
}

// 🛠️ PUT: Actualizar producto existente
export async function actualizarProducto(producto) {
  return httpJson(`${BASE_URL}/products/${producto.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
}
