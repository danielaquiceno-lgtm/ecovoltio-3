import Link from "next/link";

export default function Encabezado({ titulo, subtitulo }) {
  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
      <nav className="menu">
        <Link href="/">Inicio</Link>
        <Link href="/catalogo">Catálogo</Link>
        <Link href="/nosotros">Nosotros</Link>
        <Link href="/contacto">Contacto</Link>
        <Link href="/admin">Administración</Link>
      </nav>
    </header>
  );
}