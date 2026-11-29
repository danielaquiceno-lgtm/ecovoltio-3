export default function TarjetaProducto({ producto, alAgregar }) {
  const { codigo, nombre, categoria, stock, valorunitario, ahorroestimado } = producto;

  return (
    <article className="tarjeta">
      <span className="categoria">{categoria}</span>
      <h3 className="mt-2">{nombre}</h3>
      <p className="text-muted small mb-1">Código: {codigo} · Stock: {stock} uds.</p>
      <p className="precio mb-1">${Number(valorunitario).toLocaleString("es-CO")}</p>
      <p className="ahorro mb-3">Ahorro estimado: ${Number(ahorroestimado ?? 0).toLocaleString("es-CO")}/mes</p>
      <button
        type="button"
        className="btn btn-primary w-100"
        disabled={stock <= 0}
        onClick={() => alAgregar(producto)}
      >
        {stock > 0 ? "Agregar al carrito" : "Sin stock"}
      </button>
    </article>
  );
}