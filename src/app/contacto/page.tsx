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
];

export default function ContactoPage() {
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
    </main>
  );
}
