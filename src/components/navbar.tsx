"use client";
import Link from "next/link";
import { Heart, ShoppingBag, User } from "lucide-react";
import { MenuList } from "./menu-list";

const Navbar = () => {
  return (
    <div className="bg-slate-900 text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="shrink-0 text-xl font-bold tracking-tight">
          Gym<span className="text-slate-300">Accesorios</span>
        </Link>
        <div className="hidden min-w-0 flex-1 items-center justify-center sm:flex">
          <MenuList />
        </div>
        <div className="ml-auto flex shrink-0 items-center justify-between gap-2 sm:gap-4">
          <Link href="/productos" className="rounded-md p-1.5 hover:bg-white/10">
            <ShoppingBag strokeWidth="1.5" className="cursor-pointer" />
          </Link>
          <Link href="/ofertas" className="rounded-md p-1.5 hover:bg-white/10">
            <Heart strokeWidth="1.5" className="cursor-pointer" />
          </Link>
          <Link href="/nosotros" className="rounded-md p-1.5 hover:bg-white/10">
            <User strokeWidth="1.5" className="cursor-pointer" />
          </Link>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 pb-3 sm:hidden">
        <Link href="/productos" className="rounded-md border border-white/20 px-3 py-1 text-sm">
          Productos
        </Link>
        <Link href="/categorias" className="rounded-md border border-white/20 px-3 py-1 text-sm">
          Categorias
        </Link>
        <Link href="/ofertas" className="rounded-md border border-white/20 px-3 py-1 text-sm">
          Ofertas
        </Link>
        <Link href="/contacto" className="rounded-md border border-white/20 px-3 py-1 text-sm">
          Contacto
        </Link>
      </div>
    </div>
  );
};

export default Navbar;