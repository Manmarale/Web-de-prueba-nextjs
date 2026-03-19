export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  featured?: boolean;
  discountPercent?: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Guantes Pro Grip",
    category: "Fuerza",
    price: 29,
    image: "/imagen1.jpg?v=1",
    description: "Mejor agarre y proteccion para pesas y barras.",
    featured: true,
    discountPercent: 10,
  },
  {
    id: 2,
    name: "Bandas de Resistencia X3",
    category: "Movilidad",
    price: 35,
    image: "/imagen2.jpg?v=1",
    description: "Set de 3 niveles para activacion y recuperacion.",
    featured: true,
    discountPercent: 15,
  },
  {
    id: 3,
    name: "Cinturon de Levantamiento",
    category: "Fuerza",
    price: 48,
    image: "/imagen3.jpg?v=1",
    description: "Estabilidad lumbar en sentadilla y peso muerto.",
    featured: true,
  },
  {
    id: 4,
    name: "Botella Termica 1L",
    category: "Hidratacion",
    price: 22,
    image: "/imagen4.jpg?v=1",
    description: "Conserva la temperatura durante todo el entrenamiento.",
    discountPercent: 20,
  },
  {
    id: 5,
    name: "Straps de Muneca",
    category: "Fuerza",
    price: 19,
    image: "/imagen5.jpg?v=1",
    description: "Soporte extra para dominadas y remos pesados.",
  },
];

export const categories = [
  {
    name: "Fuerza",
    description: "Accesorios para mejorar tecnica y seguridad.",
    image: "/imagen3.jpg?v=cat",
    itemCount: products.filter((product) => product.category === "Fuerza").length,
  },
  {
    name: "Movilidad",
    description: "Material para activacion, elasticidad y calentamiento.",
    image: "/imagen2.jpg?v=cat",
    itemCount: products.filter((product) => product.category === "Movilidad").length,
  },
  {
    name: "Hidratacion",
    description: "Soluciones practicas para mantener rendimiento.",
    image: "/imagen4.jpg?v=cat",
    itemCount: products.filter((product) => product.category === "Hidratacion").length,
  },
];

export const offers = products.filter(
  (product) => (product.discountPercent ?? 0) > 0
);
