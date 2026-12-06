import { ChatIcon } from "../Icons/Icons";
import "./ChatEmptyState.css";

export default function ChatEmptyState() {
  return (
    <div className="chat-empty">
      <ChatIcon className="chat-empty-icon" size={72} />

      <h2>WhatsApp Web</h2>

      <p>
        Enviá y recibí mensajes sin necesidad de mantener tu teléfono
        conectado.
      </p>
    </div>
  );
}