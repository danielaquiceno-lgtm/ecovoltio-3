import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

// Crea la carpeta api/datos/ si no existe
const carpetaDatos = new URL("../datos/", import.meta.url);
mkdirSync(carpetaDatos, { recursive: true });

const archivoBd = new URL("../datos/tienda.db", import.meta.url);
const bd = new DatabaseSync(archivoBd);

bd.exec(`
  DROP TABLE IF EXISTS pedidos;
  DROP TABLE IF EXISTS productos;

  CREATE TABLE productos (
    codigo TEXT PRIMARY KEY,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL,
    stock INTEGER NOT NULL,
    valorunitario REAL NOT NULL
  );

  CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    fecha TEXT NOT NULL,
    total REAL NOT NULL
  );

  INSERT INTO productos (codigo, nombre, categoria, stock, valorunitario) VALUES
    ('PR001', 'Bombillo LED 9 W', 'Iluminación', 50, 8900),
    ('PR002', 'Panel LED 18 W', 'Iluminación', 30, 35000),
    ('PR003', 'Reflector LED 50 W', 'Iluminación', 20, 59000),
    ('PR004', 'Nevera eficiente Inverter', 'Electrodomésticos', 8, 1890000),
    ('PR005', 'Aire acondicionado inverter', 'Electrodomésticos', 5, 2100000),
    ('PR006', 'Regleta con apagado automático', 'Electrodomésticos', 25, 65000),
    ('PR007', 'Calentador solar de agua', 'Energía solar', 4, 1200000),
    ('PR008', 'Kit de panel solar 550 W', 'Energía solar', 6, 2400000);
`);

const fila = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();
console.log(`Base de datos creada en api/datos/tienda.db con ${fila.total} productos y tabla pedidos lista.`);
bd.close();