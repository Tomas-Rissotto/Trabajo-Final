import { CloseIcon, FilterIcon, SearchIcon } from "../Icons/Icons";
import "./SearchBar.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <div className="search-bar-input-wrapper">
        <SearchIcon className="search-bar-icon" />

        <input
          type="text"
          className="search-bar-input"
          placeholder="Buscar un chat o iniciar uno nuevo"
          aria-label="Buscar un chat"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />

        {value ? (
          <button
            type="button"
            className="search-bar-clear"
            onClick={() => onChange("")}
            aria-label="Limpiar búsqueda"
            title="Limpiar búsqueda"
          >
            <CloseIcon />
          </button>
        ) : (
          <span
            className="search-bar-filter"
            title="Filtros"
            aria-hidden="true"
          >
            <FilterIcon />
          </span>
        )}
      </div>
    </div>
  );
}