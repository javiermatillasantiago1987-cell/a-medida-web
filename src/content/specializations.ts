export const specializations = {
  hosteleria: {
    name: "A-Medida Hostelería",
    path: "/",
    contactPath: "/contacto?sector=hosteleria",
    tagline: "La operación que se vive. El negocio que se dirige.",
    description:
      "Gestión, optimización y crecimiento de restaurantes, hoteles y grupos hosteleros.",
    territory: "Restaurantes / Hoteles / Grupos",
  },
  retail: {
    name: "Contra-Tendencia",
    path: "/contra-tendencia",
    contactPath: "/contacto?sector=contra-tendencia",
    tagline: "La moda cambia. El criterio permanece.",
    description:
      "Gestión, optimización y crecimiento de negocios de retail de moda.",
    territory: "Tiendas / Marcas / Retail de moda",
  },
} as const;

export type SpecializationKey = keyof typeof specializations;

export const retailTeaser = {
  eyebrow: "Otra especialización de A-Medida",
  title: "También trabajamos con negocios de retail de moda.",
  description:
    "Contra-Tendencia lleva nuestra forma de diagnosticar, implantar y hacer seguimiento a las tiendas de moda, con una propuesta y una identidad propias.",
  cta: {
    label: "Conocer Contra-Tendencia",
    href: specializations.retail.path,
  },
} as const;
