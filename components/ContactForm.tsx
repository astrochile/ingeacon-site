"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("sent");
      setForm({ nombre: "", email: "", mensaje: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="nombre" className="block font-display font-semibold text-sm text-navy mb-2">
          Nombre
        </label>
        <input
          id="nombre"
          required
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          className="w-full rounded-lg border border-steel-light px-4 py-3 text-navy focus:border-orange outline-none transition-colors"
          placeholder="Tu nombre"
        />
      </div>
      <div>
        <label htmlFor="email" className="block font-display font-semibold text-sm text-navy mb-2">
          Correo Electrónico
        </label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-lg border border-steel-light px-4 py-3 text-navy focus:border-orange outline-none transition-colors"
          placeholder="tucorreo@ejemplo.cl"
        />
      </div>
      <div>
        <label htmlFor="mensaje" className="block font-display font-semibold text-sm text-navy mb-2">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          required
          rows={5}
          value={form.mensaje}
          onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
          className="w-full rounded-lg border border-steel-light px-4 py-3 text-navy focus:border-orange outline-none transition-colors resize-none"
          placeholder="Cuéntanos sobre tu proyecto..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-orange text-white font-display font-semibold px-8 py-3.5 hover:bg-navy transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Enviando..." : "Enviar Mensaje"}
      </button>

      {status === "sent" && (
        <p className="text-sm font-medium text-green-700 bg-green-50 rounded-lg px-4 py-3">
          Mensaje enviado. Gracias por contactarnos, te responderemos a la brevedad.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm font-medium text-red-700 bg-red-50 rounded-lg px-4 py-3">
          Ocurrió un error al enviar el mensaje. Inténtalo nuevamente o
          escríbenos directo a contacto@ingeaconchile.cl.
        </p>
      )}
    </form>
  );
}
