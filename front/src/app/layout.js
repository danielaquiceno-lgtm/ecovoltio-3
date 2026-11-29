import Encabezado from "../componentes/Encabezado";
import "./globals.css";

export const metadata = {
  title: "EcoVoltio · Soluciones de Ahorro Energético",
  description: "Equipos eficientes para proteger tu bolsillo durante la crisis energética.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
        />
      </head>
      <body className="container py-3">
        <Encabezado
          titulo="EcoVoltio"
          subtitulo="Equipos eficientes para proteger tu bolsillo durante la crisis energética."
        />

        {children}

        <footer className="pie">
          <p>
            Fuentes de precios:{" "}
            <a href="https://www.xm.com.co" target="_blank" rel="noopener noreferrer">
              XM Colombia
            </a>
            . Precios de productos con fines educativos.
          </p>
          <p>Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
        </footer>
      </body>
    </html>
  );
}