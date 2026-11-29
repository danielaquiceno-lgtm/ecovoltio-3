"use client";

import { useState, useEffect } from "react";
import { obtenerProductos, crearPedido } from "../../lib/api";
import Filtros from "../../componentes/Filtros";
import TarjetaProducto from "../../componentes/TarjetaProducto";
import Carrito from "../../componentes/Carrito";

const CATEGORIAS = ["Iluminación", "Electrodomésticos", "Energía solar"];

export default function PaginaCatalogo() {
  const [productos, setProductos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargar() {
      try {
        setCargando(true);
        setError(null);
        const datos = await obtenerProductos(categoriaActiva);
        setProductos(datos);
      } catch (err) {
        setError("No se pudo conectar con el servidor de EcoVoltio (puerto 3001). Verifica que la API esté encendida.");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [categoriaActiva]);

  function agregarAlCarrito(producto) {
    setCarrito((previo) => {
      const existe = previo.find((item) => item.codigo === producto.codigo);
      if (existe) {
        return previo.map((item) =>
          item.codigo === producto.codigo
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...previo, { ...producto, cantidad: 1 }];
    });
  }

  function quitarDelCarrito(codigo) {
    setCarrito((previo) => previo.filter((item) => item.codigo !== codigo));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  async function confirmarPedido(cliente) {
    await crearPedido({ cliente, productos: carrito });
    setCarrito([]);
  }

  return (
    <main>
      <h2 className="mb-3">Catálogo de Equipos Eficientes</h2>

      <Filtros
        categorias={CATEGORIAS}
        categoriaActiva={categoriaActiva}
        alSeleccionar={setCategoriaActiva}
      />

      {error && (
        <div className="alert alert-warning" role="alert">
          <strong>⚠️ Error de conexión:</strong> {error}
        </div>
      )}

      <div className="catalogo">
        <section className="tarjetas">
          {cargando ? (
            <p className="sin-resultados">Cargando productos desde la API...</p>
          ) : productos.length === 0 && !error ? (
            <p className="sin-resultados">No hay productos en esta categoría.</p>
          ) : (
            productos.map((prod) => (
              <TarjetaProducto
                key={prod.codigo}
                producto={prod}
                alAgregar={agregarAlCarrito}
              />
            ))
          )}
        </section>

        <Carrito
          items={carrito}
          alQuitar={quitarDelCarrito}
          alVaciar={vaciarCarrito}
          alConfirmarPedido={confirmarPedido}
        />
      </div>
    </main>
  );
}