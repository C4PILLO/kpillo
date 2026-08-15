import { useState, type FormEvent } from "react";
import { site } from "../data/site";

export default function ContactForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Completa nombre, email y la descripción del proyecto.");
      return;
    }

    const subject = encodeURIComponent(`Proyecto para kpillo — ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setError("");
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>
        Nombre
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Mensaje / Descripción del proyecto
        <textarea name="message" rows={6} required />
      </label>
      {error ? <p className="error">{error}</p> : null}
      {sent ? (
        <p className="ok">
          Se abrió tu cliente de correo. Si no, escríbenos a {site.email}.
        </p>
      ) : null}
      <button className="btn btn-primary" type="submit">
        Solicita tu auditoría
      </button>
    </form>
  );
}
