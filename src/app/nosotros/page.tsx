import Image from "next/image";

const values = [
  {
    title: "Seleccion tecnica",
    description:
      "Trabajamos con accesorios utiles para entrenamiento real en gimnasio.",
  },
  {
    title: "Calidad-precio",
    description:
      "Priorizamos productos durables con precio justo para el dia a dia.",
  },
  {
    title: "Atencion cercana",
    description:
      "Respondemos rapido para ayudarte a elegir lo que mejor te sirve.",
  },
];

export default function NosotrosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-8 grid gap-6 border rounded p-6 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold mb-4">Nosotros</h1>
          <p className="text-gray-600 mb-3">
            Tienda enfocada en accesorios de gym para entrenar mejor,
            con seguridad y constancia.
          </p>
          <p className="text-gray-600">
            Simplificamos la compra de productos utiles sin relleno.
          </p>
        </div>
        <div className="rounded border overflow-hidden">
          <Image
            src="/imagen5.jpg?v=about"
            alt="Equipo de tienda"
            width={960}
            height={640}
            className="w-full h-40 object-cover"
            unoptimized
          />
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {values.map((value) => (
          <article key={value.title} className="border rounded p-4">
            <h2 className="font-bold mb-2">{value.title}</h2>
            <p className="text-sm text-gray-600">{value.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
