import ContactItem from "../ContactItem/ContactItem";
import "./ContactList.css";

export default function ContactList({
  contacts = [],
  emptyMessage = "No hay chats todavía",
}) {
  if (contacts.length === 0) {
    return (
      <div className="contact-list-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="contact-list" role="list">
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </div>
  );
}