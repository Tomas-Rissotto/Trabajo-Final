import { CheckDoubleIcon, CheckIcon } from "../Icons/Icons";
import "./MessageBubble.css";

function getMessageTime(fecha = "") {
  const match = fecha.match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : fecha;
}

export default function MessageBubble({ message }) {
  const isMine = message.autor === "YO";
  const isRead = message.estado === "VISTO";

  return (
    <div className={`message-row ${isMine ? "outgoing" : "incoming"}`}>
      <div className="message-bubble">
        <p className="message-text">{message.contenido}</p>

        <div className="message-meta">
          <span className="message-time">
            {getMessageTime(message.fecha)}
          </span>

          {isMine && (
            <span className={`message-tick ${isRead ? "read" : ""}`}>
              {isRead ? (
                <CheckDoubleIcon size={15} />
              ) : (
                <CheckIcon size={15} />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}