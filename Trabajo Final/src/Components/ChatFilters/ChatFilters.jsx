import "./ChatFilters.css";

const FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "no-leidos", label: "No leídos" },
];

export default function ChatFilters({ activeFilter, onChange }) {
  return (
    <div
      className="chat-filters"
      role="group"
      aria-label="Filtrar chats"
    >
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`chat-filter ${
            activeFilter === filter.id ? "active" : ""
          }`}
          onClick={() => onChange(filter.id)}
          aria-pressed={activeFilter === filter.id}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}