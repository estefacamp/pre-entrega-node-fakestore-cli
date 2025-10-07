# Pre-Entrega Node.js – Gestión de Productos

Este proyecto implementa una aplicación de línea de comandos (CLI) en **Node.js** que permite realizar operaciones básicas sobre productos utilizando la API [FakeStore](https://fakestoreapi.com).

La aplicación soporta las operaciones de **consultar**, **crear**, **actualizar** y **eliminar** productos.

---

## 🧩 Requisitos
- Node.js v18 o superior (para tener disponible la función `fetch` de manera nativa).
- Conexión a Internet.
- No requiere librerías externas adicionales.

---

## ⚙️ Instalación
1. Clonar o descargar este repositorio.
2. Abrir la carpeta del proyecto en la terminal.
3. Instalar dependencias (aunque no hay externas, asegura la correcta configuración de `package-lock.json`):
   ```bash
   npm install
🚀 Uso
Comandos principales
bash
Copiar código
npm run start GET products
npm run start GET products/<id>
npm run start POST products "<title>" <price> "<category>"
npm run start PUT products <id> "<title>" <price> "<category>"
npm run start DELETE products/<id>
Ejemplos
bash
Copiar código
npm run start GET products
npm run start GET products/5
npm run start POST products "Remera NodeJS" 20000 "ropa"
npm run start PUT products 5 "Remera nueva" 25000 "ropa"
npm run start DELETE products/7
📂 Estructura del proyecto
bash
Copiar código
pre-entrega-node/
├─ package.json
├─ index.js        # CLI principal (interpreta comandos)
└─ api.js          # Funciones que interactúan con FakeStore API
📘 Notas
FakeStore simula las operaciones POST/PUT/DELETE, no persiste los cambios.

El código está escrito en ES Modules (usa "type": "module" en package.json).

yaml
Copiar código

---

### 💡 Por qué está mejor así
- Todo el texto queda en **una sola hoja clara y legible**.  
- Las secciones están separadas con `---` para que en GitHub se vean prolijas.  
- Las comillas y los bloques de código ya están cerrados correctamente (tu versión tenía uno sin cerrar).  
- Se usa formato uniforme (`##` para títulos, `bash` para comandos).  

---

¿Querés que te lo combine con el **árbol final del repo** (con `.gitignore`, `LICENSE`, etc.) para que veas cómo se vería todo antes de hacer el push a GitHub?









## ⚙️ Instalación
1. Clonar o descargar este repositorio.
2. Abrir la carpeta del proyecto en la terminal.
3. Instalar dependencias (aunque no hay externas, asegura la correcta configuración de `package-lock.json`):
   ```bash
   npm install


La aplicación soporta las operaciones de **consultar**, **crear** y **eliminar** productos.

---

## Requisitos
- Node.js v18 o superior (para tener disponible la función `fetch` de manera nativa).
- Conexión a internet.
- No requiere librerías externas adicionales.

---
## ⚙️ Instalación
1. Clonar o descargar este repositorio.
2. Abrir la carpeta del proyecto en la terminal.
3. Instalar dependencias (aunque no hay externas, asegura la correcta configuración de `package-lock.json`):
   ```bash
   npm install

npm run start GET products
npm run start GET products/<id>
npm run start POST products "<title>" <price> "<category>"
npm run start PUT products <id> "<title>" <price> "<category>"
npm run start DELETE products/<id>


npm run start GET products
npm run start GET products/5
npm run start POST products "Remera NodeJS" 20000 "ropa"
npm run start PUT products 5 "Remera nueva" 25000 "ropa"
npm run start DELETE products/7

