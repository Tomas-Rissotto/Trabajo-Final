import { useState } from "react";
import {
  AttachIcon,
  EmojiIcon,
  MicIcon,
  SendIcon,
} from "../Icons/Icons";
import "./ChatInput.css";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  const hasText = text.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();

    if (!trimmed) return;

    onSend(trimmed);
    setText("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <button
        type="button"
        className="chat-input-button"
        title="Emoji"
        aria-label="Emoji"
      >
        <EmojiIcon />
      </button>

      <button
        type="button"
        className="chat-input-button"
        title="Adjuntar"
        aria-label="Adjuntar archivo"
      >
        <AttachIcon />
      </button>

      <input
        type="text"
        className="chat-input-field"
        placeholder="Escribí un mensaje"
        aria-label="Escribir mensaje"
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button
        type="submit"
        className={`chat-input-send ${hasText ? "active" : ""}`}
        title={hasText ? "Enviar" : "Grabar audio"}
        aria-label={hasText ? "Enviar mensaje" : "Grabar audio"}
      >
        {hasText ? <SendIcon /> : <MicIcon />}
      </button>
    </form>
  );
}