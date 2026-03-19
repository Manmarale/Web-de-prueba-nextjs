import Image from "next/image";
import { products } from "@/lib/store-data";

export default function ProductosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Productos</h1>
      <p className="text-gray-600 mb-6">
        Catalogo de accesorios para gym.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <article key={product.id} className="border rounded overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              width={700}
              height={500}
              className="h-40 w-full object-cover"
              unoptimized
            />
            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-500 uppercase">
                  {product.category}
                </span>
                {product.discountPercent ? (
                  <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded">
                    -{product.discountPercent}%
                  </span>
                ) : null}
              </div>
              <h2 className="font-bold mb-1">{product.name}</h2>
              <p className="text-sm text-gray-600 mb-2">{product.description}</p>
              <p className="font-bold">${product.price}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
