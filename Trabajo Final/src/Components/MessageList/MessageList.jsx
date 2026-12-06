import { useLayoutEffect, useRef } from "react";
import MessageBubble from "../MessageBubble/MessageBubble";
import "./MessageList.css";

export default function MessageList({
  contactId,
  messages = [],
  contactName = "",
}) {
  const listRef = useRef(null);
  const bottomRef = useRef(null);
  const previousContactId = useRef(null);

  useLayoutEffect(() => {
    const contactChanged = previousContactId.current !== contactId;
    previousContactId.current = contactId;

    if (!listRef.current) return;

    if (contactChanged) {
      // Al cambiar de chat, ir al final sin animación.
      listRef.current.scrollTop = listRef.current.scrollHeight;
      return;
    }

    // Al enviar un mensaje nuevo, hacer scroll suave.
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [contactId, messages.length]);

  return (
    <div className="message-list" ref={listRef}>
      <div className="message-list-day">HOY</div>

      {messages.length === 0 ? (
        <p className="message-list-empty">
          Todavía no hay mensajes con {contactName}.
        </p>
      ) : (
        messages.map((message, index) => (
          <MessageBubble
            key={`${message.autor}-${message.fecha}-${index}`}
            message={message}
          />
        ))
      )}

      <div ref={bottomRef} />
    </div>
  );
}