import { Link } from "react-router";
import Avatar from "../Avatar/Avatar";
import {
  ChannelsIcon,
  CommunitiesIcon,
  MenuIcon,
  NewChatIcon,
  StatusIcon,
} from "../Icons/Icons";
import "./SidebarHeader.css";

export default function SidebarHeader() {
  return (
    <header className="sidebar-header">
      <Avatar name="Yo" size={40} />

      <nav
        className="sidebar-header-actions"
        aria-label="Acciones del sidebar"
      >
        <button
          type="button"
          className="icon-button"
          title="Comunidades"
          aria-label="Comunidades"
        >
          <CommunitiesIcon />
        </button>

        <button
          type="button"
          className="icon-button"
          title="Estados"
          aria-label="Estados"
        >
          <StatusIcon />
        </button>

        <button
          type="button"
          className="icon-button"
          title="Canales"
          aria-label="Canales"
        >
          <ChannelsIcon />
        </button>

        <Link
          to="/Nuevo-Contacto"
          className="icon-button"
          title="Nuevo chat"
          aria-label="Nuevo chat"
        >
          <NewChatIcon />
        </Link>

        <button
          type="button"
          className="icon-button"
          title="Menú"
          aria-label="Menú"
        >
          <MenuIcon />
        </button>
      </nav>
    </header>
  );
}