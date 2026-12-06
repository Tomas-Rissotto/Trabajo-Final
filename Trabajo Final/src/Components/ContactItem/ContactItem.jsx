import { Link, useLocation } from "react-router";
import Avatar from "../Avatar/Avatar";
import { CheckDoubleIcon, CheckIcon } from "../Icons/Icons";
import "./ContactItem.css";

function getTime(contact) {
  const messages = contact.mensajes ?? [];
  const lastMessage = messages[messages.length - 1];
  const source = contact.ultima_conexion || lastMessage?.fecha || "";
  const match = source.match(/(\d{1,2}:\d{2})/);

  return match ? match[1] : source;
}

export default function ContactItem({ contact }) {
  const location = useLocation();
  const isActive = location.pathname === `/contact/${contact.id}`;

  const messages = contact.mensajes ?? [];
  const lastMessage = messages[messages.length - 1];
  const isMine = lastMessage?.autor === "YO";
  const isRead = lastMessage?.estado === "VISTO";
  const unread = Number(contact.no_leidos) || 0;

  return (
    <Link
      to={`/contact/${contact.id}`}
      className={`contact-item ${isActive ? "active" : ""}`}
      role="listitem"
    >
      <Avatar name={contact.nombre} size={49} />

      <div className="contact-item-body">
        <div className="contact-item-top">
          <span className="contact-item-name">
            {contact.nombre}
          </span>

          <span
            className={`contact-item-time ${
              unread > 0 ? "unread" : ""
            }`}
          >
            {getTime(contact)}
          </span>
        </div>

        <div className="contact-item-bottom">
          <span className="contact-item-preview">
            {isMine && (
              <span
                className={`contact-item-tick ${
                  isRead ? "read" : ""
                }`}
              >
                {isRead ? <CheckDoubleIcon /> : <CheckIcon />}
              </span>
            )}

            <span className="contact-item-preview-text">
              {isMine ? "Tú: " : ""}
              {lastMessage ? lastMessage.contenido : "Sin mensajes"}
            </span>
          </span>

          {unread > 0 && (
            <span className="contact-item-badge">{unread}</span>
          )}
        </div>
      </div>
    </Link>
  );
}