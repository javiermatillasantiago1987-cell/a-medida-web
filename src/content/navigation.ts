import type { CTA } from "@/content/types";

export const navigationItems = [
  { href: "/servicios", label: "Servicios" },
  { href: "/metodo", label: "Método" },
  { href: "/clientes", label: "Clientes" },
  { href: "/contra-tendencia", label: "Contra-Tendencia" },
];

export const hospitalityNavigationItems = [
  { href: "/", label: "Visión general" },
  { href: "/servicios", label: "Servicios" },
  { href: "/metodo", label: "Método" },
  { href: "/sectores", label: "Restaurantes, hoteles y grupos" },
  { href: "/clientes", label: "Clientes" },
  { href: "/tecnologia", label: "Tecnología" },
];

export const headerCta: CTA = {
  label: "Hablar del proyecto",
  href: "/contacto",
};
