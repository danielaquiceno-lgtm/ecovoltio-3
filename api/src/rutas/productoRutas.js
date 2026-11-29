// =============================================================
// CAPA 1 · RUTAS: productoRutas.js
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/productoServicio.js";

const rutas = Router();

// GET /api/productos?categoria=...
rutas.get("/", (req, res) => {
    res.json(servicio.listarProductos(req.query.categoria));
});

rutas.get("/:codigo", (req, res) => {
    const producto = servicio.obtenerProducto(req.params.codigo);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(producto);
});

rutas.post("/", (req, res) => {
    const resultado = servicio.crearProducto(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.producto);
});

rutas.put("/:codigo", (req, res) => {
    const resultado = servicio.actualizarProducto(req.params.codigo, req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    if (!resultado.producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(resultado.producto);
});

rutas.delete("/:codigo", (req, res) => {
    if (!servicio.eliminarProducto(req.params.codigo)) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(204).end();
});

export default rutas;