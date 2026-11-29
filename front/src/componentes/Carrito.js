"use client";

import { useState } from "react";

export default function Carrito({ items, alQuitar, alVaciar, alConfirmarPedido }) {
  const [cliente, setCliente] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const total = items.reduce((acum, item) => acum + item.valorunitario * item.cantidad, 0);
  const ahorroTotal = items.reduce((acum, item) => acum + (item.ahorroestimado ?? 0) * item.cantidad, 0);

  async function manejarConfirmacion(e) {
    e.preventDefault();
    if (!cliente.trim()) {
      setMensaje({ tipo: "danger", texto: "Escribe el nombre del cliente para confirmar." });
      return;
    }

    try {
      setEnviando(true);
      setMensaje(null);
      await alConfirmarPedido(cliente.trim());
      setCliente("");
      setMensaje({ tipo: "success", texto: "¡Pedido confirmado y guardado en la base de datos!" });
    } catch (error) {
      setMensaje({ tipo: "danger", texto: error.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <aside id="carrito">
      <h3>Carrito ({items.reduce((acc, i) => acc + i.cantidad, 0)})</h3>

      {items.length === 0 ? (
        <p className="text-muted">Aún no has agregado equipos.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.codigo} className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{item.nombre}</strong>
                  <div className="small text-muted">
                    {item.cantidad} x ${Number(item.valorunitario).toLocaleString("es-CO")}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => alQuitar(item.codigo)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          <div id="total">Total: ${total.toLocaleString("es-CO")}</div>
          <div id="ahorro" className="mb-3">
            Ahorro estimado: ${ahorroTotal.toLocaleString("es-CO")}/mes
          </div>

          <form onSubmit={manejarConfirmacion}>
            <div className="mb-2">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Nombre del cliente"
                value={cliente}
                onChange={(e) => setCliente(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100 mb-2"
              disabled={enviando}
            >
              {enviando ? "Confirmando..." : "Confirmar pedido"}
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm w-100"
              onClick={alVaciar}
            >
              Vaciar carrito
            </button>
          </form>
        </>
      )}

      {mensaje && (
        <div className={`alert alert-${mensaje.tipo} mt-3 mb-0 py-2 small`}>
          {mensaje.texto}
        </div>
      )}
    </aside>
  );
}