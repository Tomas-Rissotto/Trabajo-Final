import {
  createContext,
  useCallback,
  useMemo,
  useState,
} from "react";
import { initialContactState } from "../../data/contactData";

export const ContactContext = createContext();

function formatCurrentTime() {
  return new Date().toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function ContactContextProvider({ children }) {
  const [contacts, setContacts] = useState(initialContactState);

  const getContactById = useCallback(
    (contact_id) =>
      contacts.find(
        (contact) => Number(contact.id) === Number(contact_id)
      ) ?? null,
    [contacts]
  );

  const addContact = useCallback(
    ({ nombre = "", telefono = "", estado = "" } = {}) => {
      const cleanName = String(nombre ?? "").trim();

      if (!cleanName) return null;

      const nextId =
        contacts.reduce(
          (maxId, contact) =>
            Math.max(maxId, Number(contact.id) || 0),
          0
        ) + 1;

      const newContact = {
        id: nextId,
        nombre: cleanName,
        telefono: String(telefono ?? "").trim(),
        estado:
          String(estado ?? "").trim() ||
          "¡Hola! Estoy usando WhatsApp.",
        ultima_conexion: "",
        no_leidos: 0,
        mensajes: [],
      };

      setContacts((currentContacts) => [
        ...currentContacts,
        newContact,
      ]);

      return nextId;
    },
    [contacts]
  );

  const markAsRead = useCallback((contact_id) => {
    setContacts((currentContacts) => {
      const contact = currentContacts.find(
        (item) => Number(item.id) === Number(contact_id)
      );

      if (!contact || !Number(contact.no_leidos)) {
        return currentContacts;
      }

      return currentContacts.map((item) =>
        Number(item.id) === Number(contact_id)
          ? { ...item, no_leidos: 0 }
          : item
      );
    });
  }, []);

  const sendMessage = useCallback((contact_id, content) => {
    const text = content.trim();

    if (!text) return;

    const time = formatCurrentTime();

    setContacts((currentContacts) =>
      currentContacts.map((contact) => {
        if (Number(contact.id) !== Number(contact_id)) {
          return contact;
        }

        const newMessage = {
          autor: "YO",
          contenido: text,
          estado: "RECIBIDO",
          fecha: `Hoy a las ${time}`,
        };

        return {
          ...contact,
          ultima_conexion: `Hoy ${time}`,
          no_leidos: 0,
          mensajes: [...(contact.mensajes ?? []), newMessage],
        };
      })
    );
  }, []);

  const providerValues = useMemo(
    () => ({
      contacts,
      getContactById,
      addContact,
      markAsRead,
      sendMessage,
    }),
    [contacts, getContactById, addContact, markAsRead, sendMessage]
  );

  return (
    <ContactContext.Provider value={providerValues}>
      {children}
    </ContactContext.Provider>
  );
}