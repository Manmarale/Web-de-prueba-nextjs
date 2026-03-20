"use client";
import { Alert } from "@/components/ui/alert";
import { FormEvent, ChangeEvent, useState } from "react";

const channels = [
  {
    title: "WhatsApp",
    detail: "+34 689 99 45 05",
  },
  {
    title: "Correo",
    detail: "soporte@gymaccesorios.com",
  },
  {
    title: "Horario",
    detail: "Lun a Vie 9:00 - 18:00",
  },
  {
    title: "Direccion",
    detail: "Calle Principal, 123 - 28001 Madrid",
  }
];

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactoPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contactos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as { error?: string; id?: number };

      if (!response.ok) {
        setStatusMessage(data.error ?? "No se pudo enviar el formulario.");
        return(
          <Alert variant="destructive" className="mt-4">
            Error: {data.error ?? "No se pudo enviar el formulario."}
          </Alert>
        );
      }

      setStatusMessage("Mensaje enviado correctamente. Gracias por contactarnos.");
      setFormData({ name: "", email: "", message: "" });
      return(
        <Alert variant="success" className="mt-4">
          ¡Gracias por contactarnos! Hemos recibido tu mensaje y nos pondremos en
          contacto contigo lo antes posible.
        </Alert>
      );
    } catch {
      setStatusMessage("Error de red al enviar el formulario.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Contacto</h1>
      <p className="text-gray-600 mb-6">
        Te ayudamos a elegir el accesorio correcto.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {channels.map((channel) => (
          <article key={channel.title} className="border rounded p-4">
            <h2 className="font-bold mb-1">{channel.title}</h2>
            <p className="text-sm text-gray-600">{channel.detail}</p>
          </article>
        ))}
      </div>

      <section className="border rounded p-4">
        <h2 className="font-bold mb-3">Preguntas rapidas</h2>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>Enviamos a todo el pais.</li>
          <li>Pagos con tarjeta, transferencia y efectivo.</li>
          <li>Cambios en accesorios sin uso durante 7 dias.</li>
        </ul>
      </section>

      <section className="mt-6 border rounded p-4">
        <h2 className="text-xl font-bold mb-3">Contactanos</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Nombre</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full border rounded px-3 py-2"
              placeholder="Tu nombre"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Correo</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full border rounded px-3 py-2"
              placeholder="Tu correo"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Mensaje</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="mt-1 block w-full border rounded px-3 py-2"
              placeholder="Tu mensaje"
              rows={4}
              required
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            {isSubmitting ? "Enviando..." : "Enviar"}
          </button>
          {statusMessage ? (
            <p className="text-sm text-gray-700">{statusMessage}</p>
          ) : null}
        </form>

      </section>
    </main>
  );
}
