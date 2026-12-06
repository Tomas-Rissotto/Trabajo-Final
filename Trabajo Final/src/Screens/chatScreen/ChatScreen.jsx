import { useContext, useEffect } from "react";
import { Link, useParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext/ContactContext";
import ChatHeader from "../../Components/ChatHeader/ChatHeader";
import MessageList from "../../Components/MessageList/MessageList";
import ChatInput from "../../Components/ChatInput/ChatInput";
import "./chatScreen.css";

export default function ChatScreen() {
  const { contact_id } = useParams();
  const { contacts, markAsRead, sendMessage } = useContext(ContactContext);

  const contact = contacts.find(
    (item) => Number(item.id) === Number(contact_id)
  );

  const contactId = contact?.id;

  useEffect(() => {
    if (contactId != null) {
      markAsRead(contactId);
    }
  }, [contactId, markAsRead]);

  if (!contact) {
    return (
      <div className="chat-not-found">
        <h2>Chat no encontrado</h2>
        <p>El contacto que buscás no existe o fue eliminado.</p>
        <Link to="/">Volver a los chats</Link>
      </div>
    );
  }

  return (
    <section className="chat-screen">
      <ChatHeader contact={contact} />

      <MessageList
        contactId={contact.id}
        messages={contact.mensajes ?? []}
        contactName={contact.nombre}
      />

      <ChatInput
        key={contact.id}
        onSend={(text) => sendMessage(contact.id, text)}
      />
    </section>
  );
}