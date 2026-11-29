"use client";

import { useState, useEffect } from "react";
import { obtenerProductos, crearProducto, eliminarProducto } from "../../lib/api";

export default function PaginaAdmin() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Estado del formulario para crear producto (POST)
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("Iluminación");
  const [stock, setStock] = useState("");
  const [valorunitario, setValorunitario] = useState("");

  async function cargarProductos() {
    try {
      setError(null);
      const lista = await obtenerProductos();
      setProductos(lista);
    } catch (err) {
      setError("No se pudo conectar con la API en http://localhost:3001.");
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  async function manejarCrear(e) {
    e.preventDefault();
    setMensaje(null);
    setError(null);

    try {
      await crearProducto({
        codigo: codigo.trim(),
        nombre: nombre.trim(),
        categoria,
        stock: Number(stock),
        valorunitario: Number(valorunitario),
      });

      setCodigo("");
      setNombre("");
      setStock("");
      setValorunitario("");
      setMensaje("Producto creado correctamente.");
      await cargarProductos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function manejarEliminar(codigoProducto) {
    setMensaje(null);
    setError(null);
    try {
      await eliminarProducto(codigoProducto);
      setMensaje(`Producto ${codigoProducto} eliminado.`);
      await cargarProductos();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h2 className="mb-3">Administración de Inventario</h2>

      {error && <div className="alert alert-warning">{error}</div>}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      {/* Formulario POST */}
      <form onSubmit={manejarCrear} className="tarjeta formulario mb-4">
        <h3 className="h5 mb-3">Registrar nuevo producto</h3>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Código</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej: PR009"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              required
            />
          </div>
          <div className="col-md-8">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej: Panel Solar 450W"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Categoría</label>
            <select
              className="form-select"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="Iluminación">Iluminación</option>
              <option value="Electrodomésticos">Electrodomésticos</option>
              <option value="Energía solar">Energía solar</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Stock</label>
            <input
              type="number"
              className="form-control"
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Valor unitario ($)</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={valorunitario}
              onChange={(e) => setValorunitario(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary mt-3">
          Crear producto
        </button>
      </form>

      {/* Tabla DELETE */}
      <div className="tarjeta">
        <h3 className="h5 mb-3">Productos registrados</h3>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Valor unitario</th>
                <th>Valor inventario</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => (
                <tr key={prod.codigo}>
                  <td><strong>{prod.codigo}</strong></td>
                  <td>{prod.nombre}</td>
                  <td>{prod.categoria}</td>
                  <td>{prod.stock}</td>
                  <td>${Number(prod.valorunitario).toLocaleString("es-CO")}</td>
                  <td>${Number(prod.valorinventario).toLocaleString("es-CO")}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => manejarEliminar(prod.codigo)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}