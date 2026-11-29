export default function Filtros({ categorias, categoriaActiva, alSeleccionar }) {
  return (
    <div className="filtros">
      <button
        type="button"
        className={`filtro ${categoriaActiva === "" ? "activo" : ""}`}
        onClick={() => alSeleccionar("")}
      >
        Todos
      </button>
      {categorias.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`filtro ${categoriaActiva === cat ? "activo" : ""}`}
          onClick={() => alSeleccionar(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}