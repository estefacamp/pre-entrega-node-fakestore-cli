/*
 * Copyright (c) 2025 Your Company Name
 * All rights reserved.
 */
// index.js

const args = process.argv.slice(2);
const [method, resource, ...params] = args;
const BASE_URL = "https://fakestoreapi.com";

import {
    obtenerProductos,
    obtenerProducto,
    agregarProducto,
    eliminarProducto,
    actualizarProducto,
  } from "./api.js";
  
function help() {
  console.log(`
Uso:
  npm run start GET products
  npm run start GET products <id>
  npm run start POST products <title> <price> <category>
  npm run start DELETE products <id>
`);
}

async function main() {
  try {
    if (resource !== "products") return help();

    // GET: todos o por id
    if (method === "GET") {
      if (params.length === 0) {
        const res = await fetch(`${BASE_URL}/products`);
        const data = await res.json();
        console.log("📦 Lista completa de productos:", data);
        return;
      }
      const [id] = params;
      const res = await fetch(`${BASE_URL}/products/${id}`);
      const data = await res.json();
      console.log(`📦 Producto con ID ${id}:`, data);
      return;
    }

    // POST: crear producto
    if (method === "POST") {
      const [title, priceStr, category] = params;
      if (!title || !priceStr || !category) return help();
      const price = Number(priceStr);

      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, price, category }),
      });
      const data = await res.json();
      console.log("✅ Producto creado:", data);
      return;
    }

    // DELETE: eliminar producto
    if (method === "DELETE") {
      const [id] = params;
      if (!id) return help();
      const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      console.log("🗑️ Producto eliminado:", data);
      return;
    }

    help();
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}


main();
