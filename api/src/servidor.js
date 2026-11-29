// =============================================================
// servidor.js: el punto de entrada de la API (bloque 2 de 3)
// QUE hace: crea el servidor con Express, le conecta las rutas
// y lo pone a escuchar en el puerto 3001.
// Se ejecuta con: npm run dev
// =============================================================

import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import productoRutas from "./rutas/productoRutas.js";
import pedidoRutas from "./rutas/pedidoRutas.js";
import documentacion from "./swagger.js";

const PUERTO = 3001;
const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// GET / -> mensaje de estado de la API
app.get("/", (req, res) => {
    res.json({
        mensaje: "API de EcoVoltio funcionando",
        productos: "/api/productos",
        pedidos: "/api/pedidos"
    });
});

// Rutas de productos y pedidos
app.use("/api/productos", productoRutas);
app.use("/api/pedidos", pedidoRutas);

// Documentación interactiva Swagger en http://localhost:3001/api-docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(documentacion));

// 404 para rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// Manejo centralizado de errores
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    const codigo = err.status || 500;
    res.status(codigo).json({ error: codigo === 400 ? "El JSON enviado no es valido" : "Error interno del servidor" });
});

// Inicia el servidor
app.listen(PUERTO, (error) => {
    if (error) {
        console.error(`No se pudo iniciar la API: el puerto ${PUERTO} esta ocupado (${error.code}).`);
        console.error("Cierren la otra terminal donde la API ya esta corriendo, u opriman Ctrl + C en ella.");
        return;
    }
    console.log(`API de EcoVoltio en http://localhost:${PUERTO}`);
});