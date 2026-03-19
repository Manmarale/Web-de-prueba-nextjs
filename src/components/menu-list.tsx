"use client"

import * as React from "react"
import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Flame,
  Grid3X3,
  Home,
  Info,
  ShoppingBag,
  Tag,
} from "lucide-react"

const catalogLinks: { title: string; href: string; description: string }[] = [
  {
    title: "Productos",
    href: "/productos",
    description:
      "Mira todo el catalogo de accesorios para gimnasio.",
  },
  {
    title: "Categorias",
    href: "/categorias",
    description:
      "Explora por tipo de accesorio: fuerza, cardio y recuperacion.",
  },
  {
    title: "Ofertas",
    href: "/ofertas",
    description:
      "Aprovecha descuentos semanales y combos de entrenamiento.",
  },
]

const companyLinks: { title: string; href: string; description: string }[] = [
  {
    title: "Nosotros",
    href: "/nosotros",
    description: "Conoce nuestra mision y como seleccionamos cada producto.",
  },
  {
    title: "Contacto",
    href: "/contacto",
    description: "Escribenos para resolver dudas sobre pedidos y envios.",
  },
]

export const MenuList = () => {
  return (
    <NavigationMenu viewport={false} className="w-full max-w-none justify-center">
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/"
              className={`${navigationMenuTriggerStyle()} bg-transparent text-white hover:bg-white/10 hover:text-white`}
            >
              <Home className="size-4" />
              Inicio
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-white hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white">
            <ShoppingBag className="size-4" />
            Tienda
          </NavigationMenuTrigger>
          <NavigationMenuContent className="min-w-[20rem] md:min-w-[28rem]">
            <ul className="grid gap-2 p-1">
              {catalogLinks.map((link) => (
                <ListItem
                  key={link.title}
                  title={link.title}
                  href={link.href}
                >
                  {link.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger className="bg-transparent text-white hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white">
            <Info className="size-4" />
            Empresa
          </NavigationMenuTrigger>
          <NavigationMenuContent className="min-w-[20rem]">
            <ul className="grid gap-1 p-1">
              {companyLinks.map((link) => (
                <ListItem key={link.title} href={link.href} title={link.title}>
                  {link.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/categorias"
              className={`${navigationMenuTriggerStyle()} bg-transparent text-white hover:bg-white/10 hover:text-white`}
            >
              <Grid3X3 className="size-4" />
              Categorias
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/ofertas"
              className={`${navigationMenuTriggerStyle()} bg-transparent text-white hover:bg-white/10 hover:text-white`}
            >
              <Tag className="size-4" />
              Ofertas
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden lg:flex">
          <NavigationMenuLink asChild>
            <Link
              href="/contacto"
              className={`${navigationMenuTriggerStyle()} bg-transparent text-white hover:bg-white/10 hover:text-white`}
            >
              <Flame className="size-4" />
              Contacto
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"><div className="flex flex-col gap-1 text-sm text-popover-foreground">
            <div className="leading-none font-medium">{title}</div>
            <div className="line-clamp-2 text-muted-foreground">{children}</div>
          </div></Link>
      </NavigationMenuLink>
    </li>
  )
}
