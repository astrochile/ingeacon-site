import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import ClientsMarquee from "@/components/ClientsMarquee";
import { allServices, featuredProjects } from "@/lib/services";

const serviceThumbs: Record<string, { image: string; alt: string; desc: string }> = {
  "/servicios/obras-civiles": {
    image: "/images/servicio-obras-civiles-thumb.jpg",
    alt: "Montaje de estructura en obra civil",
    desc: "Ejecución integral de proyectos de construcción para el sector público y privado.",
  },
  "/servicios/piping-hdpe": {
    image: "/images/servicio-piping-thumb.jpg",
    alt: "Instalación de tuberías HDPE en faena",
    desc: "Instalación y mantenimiento de sistemas de tuberías para conducción eficiente de fluidos.",
  },
  "/servicios/movimiento-de-tierra": {
    image: "/images/servicio-movimiento-thumb.jpg",
    alt: "Movimiento de tierra en faena minera",
    desc: "Preparación y estabilización de terrenos para el desarrollo de obras de alta exigencia.",
  },
  "/servicios/fortificacion-de-taludes": {
    image: "/images/servicio-fortificacion-thumb.jpg",
    alt: "Trabajo vertical en fortificación de talud",
    desc: "Soluciones especializadas para la estabilidad y seguridad de terrenos complejos.",
  },
  "/servicios/metalmecanica": {
    image: "/images/servicio-metalmecanica-thumb.jpg",
    alt: "Montaje de estructura metálica industrial",
    desc: "Fabricación, montaje y mantenimiento de estructuras y equipos industriales.",
  },
  "/servicios/plantas-fotovoltaicas": {
    image: "/images/servicio-fotovoltaica-thumb.jpg",
    alt: "Limpieza manual húmeda de paneles solares en planta fotovoltaica",
    desc: "Limpieza de paneles solares a escala industrial, con cuadrillas y abastecimiento móvil de agua.",
  },
};

const stats = [
  { value: 12, suffix: "+", label: "Años de experiencia" },
  { value: 35, suffix: "+", label: "Proyectos ejecutados" },
  { value: 20, suffix: "+", label: "Clientes y mandantes" },
  { value: 6, suffix: "", label: "Líneas de servicio" },
];

const pilares = [
  {
    k: "Calidad",
    d: "Altos estándares técnicos en cada etapa del proyecto, desde la planificación hasta la entrega.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14.5 8.5L21 9.3L16.2 13.7L17.6 20.2L12 16.9L6.4 20.2L7.8 13.7L3 9.3L9.5 8.5L12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    k: "Seguridad",
    d: "El bienestar de nuestros trabajadores y el cumplimiento normativo son pilares no negociables.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L20 5.5V11C20 16 16.5 20 12 22C7.5 20 4 16 4 11V5.5L12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8.5 12L11 14.5L15.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    k: "Eficiencia",
    d: "Planificación y ejecución en terreno integradas para entregar resultados concretos.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 7H21V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO — full-width image with navy gradient, text overlaid, ~650px */}
      <section className="relative h-[560px] md:h-[650px] overflow-hidden">
        <Image
          src="/images/hero-cover.jpg"
          alt="Vista aérea de faena INGEACON con maquinaria en movimiento de tierra"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center 45%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(24,40,57,0.97) 0%, rgba(24,40,57,0.92) 32%, rgba(24,40,57,0.55) 58%, rgba(24,40,57,0.15) 82%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />

        <div className="container-page relative h-full flex flex-col justify-center">
          <p className="eyebrow mb-5">Sociedad Constructora · Los Andes, Chile</p>
          <h1 className="font-display font-extrabold text-white text-4xl md:text-6xl leading-[1.05] mb-6 max-w-3xl">
            Experiencia, técnica y ejecución al servicio de cada proyecto<span className="text-orange">.</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-9 max-w-2xl">
            Ingeniería que se ejecuta y se valida. Más de 12 años desarrollando
            obras para el sector público y privado, minería, MINVU, MOP,
            inmobiliaria y construcción.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contacto"
              className="rounded-full bg-orange text-white font-display font-bold text-sm tracking-wide px-7 py-4 hover:bg-orange-light transition-colors uppercase"
            >
              Agenda una reunión
            </Link>
            <Link
              href="/servicios/obras-civiles"
              className="rounded-full border border-white/35 text-white font-display font-bold text-sm tracking-wide px-7 py-4 hover:border-orange hover:text-orange transition-colors uppercase inline-flex items-center gap-2"
            >
              Conoce nuestros servicios
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-navy text-white">
        <div className="container-page grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="text-center py-10 px-4">
                <span className="font-display font-extrabold text-4xl md:text-5xl text-orange block">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </span>
                <span className="text-white/60 text-sm md:text-base mt-2 block">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* QUIENES SOMOS SNAPSHOT */}
      <section className="section-pad">
        <div className="container-page grid md:grid-cols-5 gap-12 items-center">
          <Reveal className="md:col-span-3">
            <p className="eyebrow mb-3">Quiénes Somos</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-6 leading-tight">
              Ingeniería y construcción con base en Los Andes
            </h2>
            <p className="text-navy/70 text-lg leading-relaxed mb-4">
              Empresa especializada en el desarrollo y ejecución de proyectos de
              construcción para el sector público y privado. Nuestros servicios
              integran movimiento de tierra, piping, trabajos verticales,
              fortificación, ingeniería y construcción, y metalmecánica.
            </p>
            <p className="text-navy/70 text-lg leading-relaxed mb-8">
              Nos enfocamos en entregar resultados concretos, trabajando bajo
              altos estándares de calidad, seguridad y compromiso con el
              medioambiente.
            </p>
            <Link
              href="/quienes-somos"
              className="inline-flex items-center gap-2 font-display font-semibold text-orange hover:gap-3 transition-all"
            >
              Conocer más sobre INGEACON
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
          <Reveal className="md:col-span-2" delay={150}>
            <div className="bg-navy text-white rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-orange/10 rounded-full -mr-10 -mt-10" />
              <span className="font-display font-extrabold text-6xl text-orange block">+12</span>
              <span className="font-display font-semibold text-xl block mt-1 mb-4">
                años de experiencia
              </span>
              <p className="text-white/70 leading-relaxed">
                Validando resultados en terreno, con soluciones que se ejecutan,
                se cumplen y generan confianza.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="bg-steel-pale section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Nuestros Servicios</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-12 max-w-2xl">
              Capacidades técnicas y operativas para proyectos de alta exigencia
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((s, i) => {
              const t = serviceThumbs[s.href];
              return (
                <Reveal key={s.href} delay={(i % 3) * 100}>
                  <Link
                    href={s.href}
                    className="group bg-white rounded-2xl overflow-hidden border border-steel-light hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full"
                  >
                    <div className="relative h-48">
                      <Image src={t.image} alt={t.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-4 left-4 font-mono text-xs bg-orange text-white px-2.5 py-1 rounded-full">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display font-bold text-lg text-navy mb-2">{s.label}</h3>
                      <p className="text-navy/60 text-sm leading-relaxed flex-1">{t.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-orange font-display font-semibold text-sm">
                        Ver más
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="group-hover:translate-x-1 transition-transform">
                          <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUOTE / BANNER */}
      <section className="relative py-28 md:py-36">
        <Image
          src="/images/quote-bg.jpg"
          alt="Faena de INGEACON al atardecer"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-orange/80" />
        <div className="container-page relative text-center">
          <Reveal>
            <p className="font-display font-extrabold text-white text-3xl md:text-5xl leading-tight max-w-3xl mx-auto mb-4">
              "Experiencia, técnica y ejecución al servicio de cada proyecto."
            </p>
            <p className="text-white/90 font-display font-semibold tracking-wide">
              Ingeniería que se ejecuta y se valida
            </p>
          </Reveal>
        </div>
      </section>

      {/* PILARES */}
      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3 text-center">Nuestros Pilares</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-14 text-center">
              Lo que sostiene cada proyecto
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-8">
            {pilares.map((p, i) => (
              <Reveal key={p.k} delay={i * 120}>
                <div className="text-center px-4">
                  <div className="check-badge w-16 h-16 mx-auto mb-5">{p.icon}</div>
                  <h3 className="font-display font-bold text-xl text-navy mb-2">{p.k}</h3>
                  <p className="text-navy/60 leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCIA PREVIEW */}
      <section className="bg-navy text-white section-pad">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <div>
                <p className="eyebrow mb-3">Experiencia</p>
                <h2 className="font-display font-bold text-3xl md:text-4xl">
                  Proyectos recientes
                </h2>
              </div>
              <Link
                href="/experiencia"
                className="inline-flex items-center gap-2 font-display font-semibold text-orange hover:gap-3 transition-all"
              >
                Ver toda la experiencia
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProjects.slice(0, 4).map((p, i) => (
              <Reveal key={p.mandante + p.description} delay={i * 100}>
                <div className="rounded-xl overflow-hidden bg-white/5 border border-white/10 h-full">
                  <div className="relative h-36">
                    <Image src={p.image} alt={p.mandante} fill className="object-cover" />
                    <span className="absolute top-3 left-3 font-mono text-[11px] bg-navy/80 px-2 py-1 rounded">{p.year}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-sm mb-1">{p.mandante}</h3>
                    <p className="text-white/60 text-xs leading-relaxed">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTES MARQUEE */}
      <section className="bg-white py-14 border-b border-steel-light">
        <div className="container-page mb-6">
          <p className="text-center text-navy/40 font-mono text-xs tracking-[0.2em] uppercase">
            Empresas que han confiado en nosotros
          </p>
        </div>
        <ClientsMarquee />
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <div className="bg-steel-pale rounded-3xl px-8 py-14 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="font-display font-bold text-3xl text-navy mb-3">
                  ¿Tienes un proyecto en mente?
                </h2>
                <p className="text-navy/60 text-lg max-w-md">
                  Conversemos sobre cómo podemos aportar experiencia, técnica y
                  ejecución a tu próxima obra.
                </p>
              </div>
              <Link
                href="/contacto"
                className="rounded-full bg-orange text-white font-display font-semibold px-8 py-4 hover:bg-navy transition-colors whitespace-nowrap"
              >
                Escríbenos
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
