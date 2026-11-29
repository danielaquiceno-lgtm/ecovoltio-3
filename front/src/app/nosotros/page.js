export default function NosotrosPage() {
  return (
    <main>
      <section>
        <h2>¿Quiénes somos en EcoVoltio?</h2>
        <p>
          Somos una iniciativa enfocada en democratizar el acceso a tecnologías de eficiencia
          energética y generación renovable en los hogares y pequeñas empresas de Colombia.
        </p>
        <p>
          Nacimos como respuesta a la crisis energética provocada por el fenómeno de El Niño,
          ayudando a las familias a reducir el impacto de las altas tarifas eléctricas mediante
          equipos certificados de bajo consumo.
        </p>
      </section>

      <section>
        <h2>Nuestros pilares</h2>
        <div className="tarjetas">
          <article className="tarjeta">
            <h3>Misión</h3>
            <p>
              Proveer soluciones tecnológicas accesibles que reduzcan el consumo eléctrico mensual
              y promuevan la sostenibilidad ambiental.
            </p>
          </article>

          <article className="tarjeta">
            <h3>Visión</h3>
            <p>
              Ser el referente nacional en transición energética residencial, logrando hogares más
              eficientes y autosuficientes.
            </p>
          </article>

          <article className="tarjeta">
            <h3>Compromiso</h3>
            <p>
              Transparencia total en el cálculo de ahorro real en kilovatios-hora (kWh) y retorno
              de inversión de cada producto.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}