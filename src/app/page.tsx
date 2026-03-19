import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/store-data";

export default function Home() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-10 grid gap-6 border rounded-lg p-6 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase text-gray-500 mb-2">
            Tienda de accesorios de gym
          </p>
          <h1 className="text-4xl font-bold mb-4">
            Equipa tu entrenamiento
          </h1>
          <p className="text-gray-600 mb-4">
            Encuentra guantes, bandas, botellas, straps y mas productos.
          </p>
          <div className="flex gap-2">
            <Link
              href="/productos"
              className="px-4 py-2 bg-black text-white text-sm rounded"
            >
              Ver productos
            </Link>
            <Link
              href="/ofertas"
              className="px-4 py-2 border rounded text-sm hover:bg-gray-100"
            >
              Ofertas
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border">
          <Image
            src="/imagen1.jpg?v=home"
            alt="Accesorios de entrenamiento"
            width={960}
            height={640}
            className="h-full w-full object-cover"
            unoptimized
            priority
          />
        </div>
      </section>

      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Destacados</h2>
          <Link href="/productos" className="text-sm text-blue-600">
            Ver todo
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProducts.map((product) => (
            <article key={product.id} className="border rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={400}
                className="h-40 w-full object-cover"
                unoptimized
              />
              <div className="p-4">
                <p className="text-xs text-gray-500 uppercase mb-1">
                  {product.category}
                </p>
                <h3 className="font-bold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                <p className="font-bold">${product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/categorias" className="border rounded p-4 hover:bg-gray-50">
          <h3 className="font-bold mb-2">Categorias</h3>
          <p className="text-sm text-gray-600">
            Navega por tipo de accesorio.
          </p>
        </Link>
        <Link href="/nosotros" className="border rounded p-4 hover:bg-gray-50">
          <h3 className="font-bold mb-2">Nosotros</h3>
          <p className="text-sm text-gray-600">
            Conoce nuestra propuesta.
          </p>
        </Link>
        <Link href="/contacto" className="border rounded p-4 hover:bg-gray-50">
          <h3 className="font-bold mb-2">Contacto</h3>
          <p className="text-sm text-gray-600">
            Escribenos para ayudarte.
          </p>
        </Link>
      </section>
    </main>
  );
}
