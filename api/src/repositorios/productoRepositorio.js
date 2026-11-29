// =============================================================
// CAPA 3 · REPOSITORIO: productoRepositorio.js
// =============================================================

import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listar() {
    return bd.prepare("SELECT codigo, nombre, categoria, stock, valorunitario FROM productos ORDER BY codigo").all();
}

export function listarPorCategoria(categoria) {
    return bd.prepare("SELECT codigo, nombre, categoria, stock, valorunitario FROM productos WHERE LOWER(categoria) = LOWER(?) ORDER BY codigo").all(categoria);
}

export function buscar(codigo) {
    return bd.prepare("SELECT codigo, nombre, categoria, stock, valorunitario FROM productos WHERE codigo = ?").get(codigo);
}

export function crear(producto) {
    bd.prepare("INSERT INTO productos (codigo, nombre, categoria, stock, valorunitario) VALUES (?, ?, ?, ?, ?)")
      .run(producto.codigo, producto.nombre, producto.categoria, producto.stock, producto.valorunitario);
}

export function actualizar(codigo, producto) {
    const resultado = bd.prepare("UPDATE productos SET nombre = ?, categoria = ?, stock = ?, valorunitario = ? WHERE codigo = ?")
                        .run(producto.nombre, producto.categoria, producto.stock, producto.valorunitario, codigo);
    return resultado.changes > 0;
}

export function eliminar(codigo) {
    const resultado = bd.prepare("DELETE FROM productos WHERE codigo = ?").run(codigo);
    return resultado.changes > 0;
}