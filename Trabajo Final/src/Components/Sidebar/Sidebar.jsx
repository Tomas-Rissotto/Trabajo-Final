import { useContext, useMemo, useState } from "react";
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
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("todos");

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
        onChange={setSearchTerm}
      />

      <ChatFilters
        activeFilter={activeFilter}
        onChange={setActiveFilter}
      />

      <ContactList
        contacts={filteredContacts}
        emptyMessage={emptyMessage}
      />
    </aside>
  );
}