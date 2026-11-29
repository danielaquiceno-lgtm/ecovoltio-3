// =============================================================
// CAPA 2 · SERVICIOS: productoServicio.js
// =============================================================

import * as repositorio from "../repositorios/productoRepositorio.js";

// Regla del negocio: valor del inventario + cálculo de ahorro energético estimado
function enriquecerProducto(producto) {
    const tasasAhorro = {
        "Iluminación": 0.35,
        "Electrodomésticos": 0.25,
        "Energía solar": 0.60
    };
    const tasa = tasasAhorro[producto.categoria] ?? 0.20;
    const ahorroestimado = Math.round(producto.valorunitario * tasa);

    return {
        ...producto,
        valorinventario: producto.stock * producto.valorunitario,
        ahorroestimado
    };
}

function validar(datos, conCodigo) {
    const errores = [];
    if (conCodigo && (typeof datos.codigo !== "string" || datos.codigo.trim() === "" || datos.codigo.length > 10)) {
        errores.push("El codigo es obligatorio y tiene maximo 10 caracteres.");
    }
    if (typeof datos.nombre !== "string" || datos.nombre.trim() === "") {
        errores.push("El nombre es obligatorio.");
    }
    if (typeof datos.categoria !== "string" || datos.categoria.trim() === "") {
        errores.push("La categoria es obligatoria.");
    }
    if (!Number.isInteger(datos.stock) || datos.stock < 0) {
        errores.push("El stock debe ser un numero entero mayor o igual que 0.");
    }
    if (typeof datos.valorunitario !== "number" || datos.valorunitario <= 0) {
        errores.push("El valor unitario debe ser un numero mayor que 0.");
    }
    return errores;
}

export function listarProductos(categoria) {
    const lista = categoria && categoria.trim() !== ""
        ? repositorio.listarPorCategoria(categoria.trim())
        : repositorio.listar();
    return lista.map(enriquecerProducto);
}

export function obtenerProducto(codigo) {
    const producto = repositorio.buscar(codigo);
    return producto ? enriquecerProducto(producto) : undefined;
}

export function crearProducto(datos) {
    const errores = validar(datos, true);
    if (errores.length > 0) {
        return { errores };
    }
    if (repositorio.buscar(datos.codigo.trim())) {
        return { errores: [`Ya existe un producto con el codigo ${datos.codigo.trim()}.`] };
    }
    const producto = {
        codigo: datos.codigo.trim(),
        nombre: datos.nombre.trim(),
        categoria: datos.categoria.trim(),
        stock: datos.stock,
        valorunitario: datos.valorunitario
    };
    repositorio.crear(producto);
    return { producto: enriquecerProducto(producto) };
}

export function actualizarProducto(codigo, datos) {
    const errores = validar(datos, false);
    if (errores.length > 0) {
        return { errores };
    }
    const cambios = {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria.trim(),
        stock: datos.stock,
        valorunitario: datos.valorunitario
    };
    const existia = repositorio.actualizar(codigo, cambios);
    return existia ? { producto: enriquecerProducto({ codigo, ...cambios }) } : {};
}

export function eliminarProducto(codigo) {
    return repositorio.eliminar(codigo);
}