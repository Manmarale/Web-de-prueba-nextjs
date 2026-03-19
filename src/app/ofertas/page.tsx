import Image from "next/image";
import { offers } from "@/lib/store-data";

export default function OfertasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Ofertas</h1>
      <p className="text-gray-600 mb-6">
        Descuentos activos ahora.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {offers.map((product) => {
          const discount = product.discountPercent ?? 0;
          const discountedPrice = Math.round(product.price * (1 - discount / 100));

          return (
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
                  <h2 className="font-bold">{product.name}</h2>
                  <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                <div className="flex items-center gap-2">
                  <p className="font-bold">${discountedPrice}</p>
                  <p className="text-sm text-gray-600 line-through">
                    ${product.price}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
