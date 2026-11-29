// =============================================================
// CAPA 3 · REPOSITORIO: pedidoRepositorio.js
// =============================================================

import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listar() {
    return bd.prepare("SELECT id, cliente, fecha, total FROM pedidos ORDER BY id DESC").all();
}

export function crear(pedido) {
    const resultado = bd.prepare("INSERT INTO pedidos (cliente, fecha, total) VALUES (?, ?, ?)")
                        .run(pedido.cliente, pedido.fecha, pedido.total);
    return {
        id: Number(resultado.lastInsertRowid),
        ...pedido
    };
}