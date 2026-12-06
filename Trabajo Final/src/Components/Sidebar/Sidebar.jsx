import { useContext, useMemo } from "react";
import { useSearchParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext/ContactContext";
import SidebarHeader from "../SidebarHeader/SidebarHeader";
import SearchBar from "../SearchBar/SearchBar";
import ChatFilters from "../ChatFilters/ChatFilters";
import ContactList from "../ContactList/ContactList";
import "./Sidebar.css";

function normalize(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function Sidebar() {
  const { contacts } = useContext(ContactContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("q") ?? "";

  const activeFilter =
    searchParams.get("filtro") === "no-leidos"
      ? "no-leidos"
      : "todos";

  const filteredContacts = useMemo(() => {
    const term = normalize(searchTerm);

    return contacts.filter((contact) => {
      const messages = contact.mensajes ?? [];

      const matchesSearch =
        !term ||
        normalize(contact.nombre).includes(term) ||
        messages.some((message) =>
          normalize(message.contenido).includes(term)
        );

      const matchesFilter =
        activeFilter === "todos" ||
        (activeFilter === "no-leidos" &&
          Number(contact.no_leidos) > 0);

      return matchesSearch && matchesFilter;
    });
  }, [contacts, searchTerm, activeFilter]);

  function handleSearchChange(value) {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set("q", value);
    } else {
      nextParams.delete("q");
    }

    setSearchParams(nextParams, { replace: true });
  }

  function handleFilterChange(value) {
    const nextParams = new URLSearchParams(searchParams);

    if (value && value !== "todos") {
      nextParams.set("filtro", value);
    } else {
      nextParams.delete("filtro");
    }

    setSearchParams(nextParams, { replace: true });
  }

  const emptyMessage = searchTerm.trim()
    ? "No se encontraron chats"
    : activeFilter === "no-leidos"
      ? "No hay chats no leídos"
      : "No hay chats todavía";

  return (
    <aside className="sidebar">
      <SidebarHeader />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
      />

      <ChatFilters
        activeFilter={activeFilter}
        onChange={handleFilterChange}
      />

      <ContactList
        contacts={filteredContacts}
        emptyMessage={emptyMessage}
      />
    </aside>
  );
}