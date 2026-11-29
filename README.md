# EcoVoltio — Aplicación Web con Next.js y API REST

Proyecto de **Ingeniería Web I** (IU Digital de Antioquia, 2026-2), organizado en dos carpetas principales ejecutadas localmente con **Node.js** (sin Docker):

* **`api/`**: Backend monolítico en Node.js, Express y SQLite (`bd/facturas.db`), estructurado en arquitectura de tres capas (`rutas`, `servicios` y `repositorios`).
* **`front/`**: Frontend en React con Next.js (App Router).

---

## Requisitos previos

* Tener instalado **Node.js** (v22 o superior recomendado, con soporte nativo para `node:sqlite`).

---

## 1. Instalación y ejecución del Backend (`api/`)

Abre una terminal en la raíz del proyecto (`evidencia-3`) y ejecuta:

```bash
cd api
npm install
npm run crear-bd
npm run dev

## Integrantes y aportes
- **Daniela Arango:** Revisión de interfaz en `front`, apoyo en pruebas/documentación de `api` y registro de aportes del equipo.
