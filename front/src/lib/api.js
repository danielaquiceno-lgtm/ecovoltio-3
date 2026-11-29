const URL_BASE = "http://localhost:3001/api";

// GET /api/productos (con filtro opcional por categoría)
export async function obtenerProductos(categoria = "") {
  const url = categoria
    ? `${URL_BASE}/productos?categoria=${encodeURIComponent(categoria)}`
    : `${URL_BASE}/productos`;

  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los productos desde la API.");
  }
  return respuesta.json();
}

// POST /api/productos (crear producto desde /admin)
export async function crearProducto(nuevoProducto) {
  const respuesta = await fetch(`${URL_BASE}/productos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoProducto),
  });

  const datos = await respuesta.json();
  if (!respuesta.ok) {
    const mensaje = datos.errores ? datos.errores.join(" ") : datos.error || "Error al crear producto.";
    throw new Error(mensaje);
  }
  return datos;
}

// DELETE /api/productos/:codigo (eliminar producto desde /admin)
export async function eliminarProducto(codigo) {
  const respuesta = await fetch(`${URL_BASE}/productos/${encodeURIComponent(codigo)}`, {
    method: "DELETE",
  });
  if (!respuesta.ok) {
    throw new Error("No se pudo eliminar el producto.");
  }
}

// POST /api/pedidos (confirmar pedido desde el carrito)
export async function crearPedido(pedido) {
  const respuesta = await fetch(`${URL_BASE}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido),
  });

  const datos = await respuesta.json();
  if (!respuesta.ok) {
    const mensaje = datos.errores ? datos.errores.join(" ") : datos.error || "Error al registrar el pedido.";
    throw new Error(mensaje);
  }
  return datos;
}