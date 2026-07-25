import { ServiceData } from "@/components/ServiceTemplate";

export const allServices: { href: string; label: string }[] = [
  { href: "/servicios/obras-civiles", label: "Obras Civiles" },
  { href: "/servicios/piping-hdpe", label: "Piping – HDPE" },
  { href: "/servicios/movimiento-de-tierra", label: "Movimiento de Tierra" },
  { href: "/servicios/fortificacion-de-taludes", label: "Fortificación de Taludes" },
  { href: "/servicios/metalmecanica", label: "Metalmecánica" },
];

function others(exceptHref: string) {
  return allServices.filter((s) => s.href !== exceptHref);
}

export const obrasCiviles: ServiceData = {
  number: "01",
  eyebrow: "Obras Civiles",
  title: "Obras Civiles",
  quote: "Desarrollamos proyectos de construcción integrales, con foco en calidad, cumplimiento y eficiencia en cada etapa.",
  description:
    "Contamos con equipos profesionales y técnicos altamente capacitados para ejecutar obras de diversa complejidad, adaptándonos a los requerimientos de cada cliente y entorno.",
  items: [
    "Proyectos inmobiliarios",
    "Caminos y pavimentos",
    "Obras civiles en general",
    "Montajes industriales",
    "Experiencia en proyectos asociados a minería",
  ],
  heroImage: "/images/obras-civiles-1.jpg",
  heroImageAlt: "Montaje de estructuras de hormigón en faena de obras civiles",
  galleryImage: "/images/obras-civiles-2.jpg",
  galleryImageAlt: "Izaje de estructura prefabricada de hormigón en terreno",
  otherServices: others("/servicios/obras-civiles"),
};

export const pipingHdpe: ServiceData = {
  number: "02",
  eyebrow: "Piping – HDPE",
  title: "Piping – HDPE",
  quote: "Soluciones eficientes para la conducción de fluidos en entornos industriales y mineros.",
  description:
    "Ejecutamos montaje, desmontaje y reemplazo de sistemas de tuberías en distintos materiales, incorporando tecnología HDPE para asegurar durabilidad, resistencia y eficiencia operativa.",
  items: [
    "Montaje y desmontaje de tuberías",
    "Reemplazo de líneas de agua",
    "Instalación de sistemas HDPE",
    "Mantenimiento y optimización de redes",
  ],
  heroImage: "/images/piping-1.jpg",
  heroImageAlt: "Técnico realizando trabajo vertical sobre tuberías industriales",
  galleryImage: "/images/piping-2.jpg",
  galleryImageAlt: "Detalle de válvula y flanges en instalación de piping industrial",
  otherServices: others("/servicios/piping-hdpe"),
};

export const movimientoDeTierra: ServiceData = {
  number: "03",
  eyebrow: "Movimiento de Tierra",
  title: "Movimiento de Tierra",
  quote: "Preparación y acondicionamiento de terrenos para proyectos de alta exigencia.",
  description:
    "Realizamos trabajos clave para el desarrollo de obras en entornos mineros y de construcción, asegurando estabilidad, seguridad y cumplimiento técnico desde la base del proyecto.",
  items: [
    "Excavaciones",
    "Rellenos estructurales",
    "Mejoramiento de taludes",
    "Preparación de plataformas",
  ],
  heroImage: "/images/movimiento-1.jpg",
  heroImageAlt: "Maquinaria pesada realizando movimiento de tierra en faena",
  galleryImage: "/images/movimiento-2.jpg",
  galleryImageAlt: "Excavadora y camión tolva trabajando en preparación de plataforma",
  otherServices: others("/servicios/movimiento-de-tierra"),
};

export const fortificacionDeTaludes: ServiceData = {
  number: "04",
  eyebrow: "Fortificación de Taludes",
  title: "Fortificación de Taludes",
  quote: "Estabilidad y control de riesgos en entornos de alta complejidad.",
  description:
    "Desarrollamos soluciones de fortificación para asegurar la estabilidad de taludes en proyectos mineros y de infraestructura, utilizando técnicas especializadas y altos estándares de seguridad.",
  items: [
    "Perforaciones",
    "Instalación de anclajes",
    "Fracturación de roca",
    "Aplicación de shotcrete",
    "Instalación de sistemas de protección",
  ],
  heroImage: "/images/fortificacion-1.jpg",
  heroImageAlt: "Especialista en trabajo vertical instalando malla dinámica en talud",
  galleryImage: "/images/fortificacion-2.jpg",
  galleryImageAlt: "Plataforma elevada realizando fortificación de talud rocoso",
  otherServices: others("/servicios/fortificacion-de-taludes"),
};

export const metalmecanica: ServiceData = {
  number: "05",
  eyebrow: "Metalmecánica",
  title: "Metalmecánica",
  quote: "Fabricación, montaje y mantenimiento para entornos industriales de alta exigencia.",
  description:
    "Desarrollamos soluciones metalmecánicas orientadas a la fabricación, montaje y mantenimiento de estructuras y equipos industriales, asegurando continuidad operacional y altos estándares de calidad en cada proyecto.",
  items: [
    "Fabricación y montaje de estructuras metálicas",
    "Mantenimiento de plantas industriales",
    "Mantenimiento y montaje de equipos mineros",
    "Servicios de maestranza",
  ],
  heroImage: "/images/metalmecanica-1.jpg",
  heroImageAlt: "Soldador trabajando en fabricación de estructura metálica",
  galleryImage: "/images/metalmecanica-2.jpg",
  galleryImageAlt: "Estructura metálica y pasarela industrial instalada en planta",
  otherServices: others("/servicios/metalmecanica"),
};

export const experienciaRows: { anio: string; mandante: string }[] = [
  { anio: "2017", mandante: "Sociedad Servicios y Construcción SCM" },
  { anio: "2017", mandante: "Montajes Industriales MONTEC S.A." },
  { anio: "2018", mandante: "INCOLUR S.A." },
  { anio: "2018", mandante: "Ingeniería y Construcción El Patagual Ltda" },
  { anio: "2018", mandante: "Constructora Illapel S.A." },
  { anio: "2018", mandante: "INCOLUR S.A." },
  { anio: "2018", mandante: "CODELCO" },
  { anio: "2019", mandante: "LOS ESTANQUES SPA" },
  { anio: "2019", mandante: "CODELCO" },
  { anio: "2019", mandante: "CODELCO" },
  { anio: "2019", mandante: "Montajes Industriales MONTEC S.A." },
  { anio: "2019", mandante: "Montajes Industriales MONTEC S.A." },
  { anio: "2020", mandante: "INCOLUR S.A." },
  { anio: "2021", mandante: "Anglo American Sur S.A." },
  { anio: "2021", mandante: "COSAPI S.A." },
  { anio: "2021", mandante: "MINERA FLORIDA LTDA" },
  { anio: "2021", mandante: "ARRIGONI INGENIERÍA Y CONSTRUCCIÓN S.A." },
  { anio: "2021", mandante: "IMOPAC" },
  { anio: "2022", mandante: "SCM MINERA LUMINA COPPER CHILE" },
  { anio: "2022", mandante: "Anglo American Sur S.A." },
  { anio: "2022", mandante: "Anglo American Sur S.A." },
  { anio: "2023", mandante: "Anglo American Sur S.A." },
  { anio: "2023", mandante: "RELIX S.A." },
  { anio: "2023", mandante: "Anglo American Technical & Sustainability Services LTD" },
  { anio: "2023", mandante: "ECOMUNDO LTDA" },
  { anio: "2024", mandante: "Anglo American Sur S.A." },
  { anio: "2024", mandante: "MINERA FLORIDA LTDA" },
  { anio: "2025", mandante: "Compañía Minera El Inglés" },
];

export const featuredProjects: {
  year: string;
  mandante: string;
  description: string;
  image: string;
}[] = [
  {
    year: "2025",
    mandante: "Minera Florida Ltda",
    description: "Saneamiento de infraestructura, acuñadura y fortificación MFL.",
    image: "/images/proyecto-minera-florida.jpg",
  },
  {
    year: "2025",
    mandante: "Minera Los Pelambres",
    description: "Fortificación taludes canal de contorno.",
    image: "/images/proyecto-los-pelambres.jpg",
  },
  {
    year: "2025",
    mandante: "ENAMI",
    description: "Fase 1: Readecuación e impermeabilización de piscina y obras de cañería, obras restantes – Paquete A.",
    image: "/images/proyecto-enami-1.jpg",
  },
  {
    year: "2025",
    mandante: "ENAMI",
    description: "Servicio de movimiento y gestión de botaderos de ripios, Planta Osvaldo Martínez, El Salado.",
    image: "/images/proyecto-enami-2.jpg",
  },
  {
    year: "2025",
    mandante: "Explodesa",
    description: "Saneamiento de infraestructura, acuñadura y fortificación.",
    image: "/images/proyecto-explodesa.jpg",
  },
  {
    year: "2025",
    mandante: "Kinross",
    description: "Fortificación de taludes en canal de contorno.",
    image: "/images/proyecto-kinross.jpg",
  },
  {
    year: "2026",
    mandante: "ENAMI",
    description: "Sistema de impermeabilización y sistema de drenaje, nuevo depósito de ripios – Planta Taltal.",
    image: "/images/proyecto-enami-taltal.jpg",
  },
];
