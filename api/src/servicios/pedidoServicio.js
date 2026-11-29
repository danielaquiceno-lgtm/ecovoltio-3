// =============================================================
// CAPA 2 · SERVICIOS: pedidoServicio.js
// =============================================================

import * as repositorio from "../repositorios/pedidoRepositorio.js";

export function listarPedidos() {
    return repositorio.listar();
}

export function crearPedido(datos) {
    const errores = [];
    if (typeof datos.cliente !== "string" || datos.cliente.trim() === "") {
        errores.push("El nombre del cliente es obligatorio.");
    }

    let total = 0;
    if (Array.isArray(datos.productos) && datos.productos.length > 0) {
        total = datos.productos.reduce((acum, item) => {
            const precio = Number(item.valorunitario ?? item.precio ?? 0);
            const cantidad = Number(item.cantidad ?? 1);
            return acum + precio * cantidad;
        }, 0);
    } else if (typeof datos.total === "number" && datos.total > 0) {
        total = datos.total;
    } else {
        errores.push("El pedido debe incluir productos del carrito o un total valido mayor que 0.");
    }

    if (errores.length > 0) {
        return { errores };
    }

    const pedido = {
        cliente: datos.cliente.trim(),
        fecha: new Date().toISOString(),
        total
    };

    const pedidoGuardado = repositorio.crear(pedido);
    return { pedido: pedidoGuardado };
}