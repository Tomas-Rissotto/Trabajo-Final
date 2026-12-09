import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import Avatar from "../../Components/Avatar/Avatar";
import { BackIcon } from "../../Components/Icons/Icons";
import { ContactContext } from "../../Context/ContactContext/ContactContext";
import "./nuevoContactoScreen.css";

export default function NuevoContactoScreen() {
  const { addContact } = useContext(ContactContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    estado: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.nombre.trim()) {
      setError("Escribí un nombre para el contacto.");
      return;
    }

    addContact(form);
    navigate("/");
  }

  return (
    <div className="new-contact-page">
      <header className="new-contact-header">
        <Link
          to="/"
          className="new-contact-back"
          aria-label="Volver"
          title="Volver"
        >
          <BackIcon />
        </Link>

        <h1>Nuevo contacto</h1>
      </header>

      <main className="new-contact-main">
        <form className="new-contact-card" onSubmit={handleSubmit}>
          <div className="new-contact-avatar">
            <Avatar
              name={form.nombre || "Nuevo contacto"}
              size={96}
            />
            <p>Agregá un contacto nuevo</p>
          </div>

          <div className="new-contact-field">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              placeholder="Ej. Juan Pérez"
              value={form.nombre}
              onChange={handleChange}
              autoComplete="off"
              autoFocus
            />
          </div>

          <div className="new-contact-field">
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              placeholder="Ej. 11 2345 6789"
              value={form.telefono}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className="new-contact-field">
            <label htmlFor="estado">Estado</label>
            <input
              id="estado"
              name="estado"
              type="text"
              placeholder="Ej. ¡Hola! Estoy usando WhatsApp."
              value={form.estado}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          {error && (
            <p className="new-contact-error" role="alert">
              {error}
            </p>
          )}

          <div className="new-contact-actions">
            <Link to="/" className="new-contact-cancel">
              Cancelar
            </Link>

            <button type="submit" className="new-contact-save">
              Guardar contacto
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}