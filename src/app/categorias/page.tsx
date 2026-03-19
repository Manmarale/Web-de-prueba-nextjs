import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/store-data";

export default function CategoriasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Categorias</h1>
      <p className="text-gray-600 mb-6">
        Elige la categoria ideal para ti.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((category) => (
          <article key={category.name} className="border rounded overflow-hidden">
            <Image
              src={category.image}
              alt={category.name}
              width={640}
              height={420}
              className="h-40 w-full object-cover"
              unoptimized
            />
            <div className="p-4">
              <h2 className="font-bold mb-1">{category.name}</h2>
              <p className="text-sm text-gray-600 mb-2">{category.description}</p>
              <p className="text-sm font-medium">{category.itemCount} productos</p>
              <Link href="/productos" className="inline-block text-sm text-blue-600 mt-2">
                Ver productos
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
