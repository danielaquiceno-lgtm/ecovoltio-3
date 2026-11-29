"use client";

import { useState } from "react";

export default function ContactoPage() {
  const [enviado, setEnviado] = useState(false);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <main>
      <section>
        <h2>Contáctanos</h2>
        <p>
          ¿Tienes dudas sobre qué equipo elegir para reducir tu factura de energía? Escríbenos y
          un asesor de EcoVoltio te ayudará a calcular tu ahorro.
        </p>

        {enviado && (
          <div className="alert alert-success" role="alert">
            ¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.
          </div>
        )}

        <form onSubmit={manejarEnvio} className="mt-3" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label fw-bold">
              Nombre completo
            </label>
            <input
              type="text"
              id="nombre"
              className="form-control"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="correo" className="form-label fw-bold">
              Correo electrónico
            </label>
            <input
              type="email"
              id="correo"
              className="form-control"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="ejemplo@correo.com"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="mensaje" className="form-label fw-bold">
              Mensaje o consulta
            </label>
            <textarea
              id="mensaje"
              className="form-control"
              rows="4"
              required
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Cuéntanos qué electrodomésticos deseas reemplazar..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">
            Enviar mensaje
          </button>
        </form>
      </section>
    </main>
  );
}