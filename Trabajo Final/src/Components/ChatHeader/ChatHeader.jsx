import { Link } from "react-router";
import Avatar from "../Avatar/Avatar";
import {
  BackIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  VideoIcon,
} from "../Icons/Icons";
import "./ChatHeader.css";

export default function ChatHeader({ contact }) {
  return (
    <header className="chat-header">
      <div className="chat-header-contact">
        <Link
          to="/"
          className="chat-back-button"
          aria-label="Volver a los chats"
          title="Volver"
        >
          <BackIcon />
        </Link>

        <Avatar name={contact.nombre} size={40} />

        <div className="chat-header-info">
          <h2>{contact.nombre}</h2>
          <span>{contact.ultima_conexion || "En línea"}</span>
        </div>
      </div>

      <div className="chat-header-actions">
        <button
          type="button"
          className="chat-icon-button"
          title="Videollamada"
          aria-label="Videollamada"
        >
          <VideoIcon />
        </button>

        <button
          type="button"
          className="chat-icon-button"
          title="Llamada"
          aria-label="Llamada"
        >
          <PhoneIcon />
        </button>

        <button
          type="button"
          className="chat-icon-button"
          title="Buscar en el chat"
          aria-label="Buscar en el chat"
        >
          <SearchIcon size={22} />
        </button>

        <button
          type="button"
          className="chat-icon-button"
          title="Menú"
          aria-label="Menú"
        >
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}