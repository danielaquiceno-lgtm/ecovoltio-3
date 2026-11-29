export default function HomePage() {
  return (
    <main>
      <div className="alert alert-warning" role="alert">
        <strong>Alerta Energética:</strong> Durante el fenómeno de El Niño 2026, el precio en
        bolsa alcanzó los <strong>942 COP/kWh</strong> en agosto y la tarifa pico registró picos de{" "}
        <strong>1.612 COP/kWh</strong> en septiembre.
      </div>

      <section id="por-que">
        <h2>¿Por qué invertir en eficiencia energética?</h2>
        <p>
          El fenómeno de El Niño 2026 provocó niveles críticos en los embalses hidroeléctricos de
          Colombia. El costo marginal de generación aumentó considerablemente, encareciendo el
          servicio de energía mensual.
        </p>
        <p>
          Sustituir electrodomésticos convencionales por tecnología Inverter o LED reduce el
          consumo en kilovatios-hora (kWh), estabiliza la demanda en horas pico y amortiza el valor
          de la inversión a mediano plazo.
        </p>
      </section>

      <section>
        <h2>Beneficios inmediatos</h2>
        <div className="tarjetas">
          <article className="tarjeta">
            <h3>Ahorro mensual</h3>
            <p>
              Un equipo eficiente reduce tu factura todos los meses sin cambiar tus hábitos de
              consumo.
            </p>
          </article>

          <article className="tarjeta">
            <h3>Retorno de inversión</h3>
            <p>El ahorro generado cubre el valor total del producto en pocos meses.</p>
          </article>

          <article className="tarjeta">
            <h3>Protección ambiental</h3>
            <p>Disminuye la necesidad de encender plantas térmicas altamente contaminantes.</p>
          </article>
        </div>
      </section>
    </main>
  );
}