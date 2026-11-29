// =============================================================
// CAPA 1 · RUTAS: pedidoRutas.js
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/pedidoServicio.js";

const rutas = Router();

// GET /api/pedidos -> lista todos los pedidos
rutas.get("/", (req, res) => {
    res.json(servicio.listarPedidos());
});

// POST /api/pedidos -> guarda un pedido con los productos del carrito
rutas.post("/", (req, res) => {
    const resultado = servicio.crearPedido(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.pedido);
});

export default rutas;