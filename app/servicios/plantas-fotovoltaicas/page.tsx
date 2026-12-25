import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { plantasFotovoltaicas as d } from "@/lib/services";

export const metadata: Metadata = {
  title: "Plantas Fotovoltaicas | INGEACON",
  description: d.description,
};

const arrow = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Page() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="container-page py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="eyebrow mb-3">Servicio {d.number} · {d.eyebrow}</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-[1.08] mb-6">
              {d.title}
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">{d.description}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contacto"
                className="rounded-full bg-orange text-white font-display font-bold text-sm tracking-wide px-7 py-4 hover:bg-orange-light transition-colors uppercase"
              >
                Solicita una propuesta
              </Link>
              <a
                href={d.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/35 text-white font-display font-bold text-sm tracking-wide px-7 py-4 hover:border-orange hover:text-orange transition-colors uppercase inline-flex items-center gap-2"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Presentación PDF
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square">
            <Image
              src={d.heroImage}
              alt={d.heroImageAlt}
              fill
              priority
              className="object-cover"
              style={{ objectPosition: "72% center" }}
            />
            <span className="absolute top-3 right-3 text-[11px] bg-navy/70 text-white/80 px-2 py-1 rounded">
              Imagen referencial
            </span>
            <div className="absolute bottom-0 left-0 right-0 bg-navy/90 backdrop-blur px-5 py-4 text-sm text-white/90 border-t-2 border-orange">
              <span className="font-display font-semibold text-white block mb-1">Capacidad operativa en terreno</span>
              {d.quote}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CAPACIDAD Y PRODUCTIVIDAD */}
      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Capacidad y productividad</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-3">
              Rendimiento alcanzado en terreno
            </h2>
            <p className="text-navy/60 text-lg mb-10">
              Con cuadrillas y logística móvil.
            </p>
          </Reveal>

          <Reveal>
            <div className="bg-navy text-white rounded-2xl border-l-[6px] border-orange px-8 py-8 md:px-12 md:py-10 flex flex-col md:flex-row md:items-end gap-2 md:gap-8 mb-10">
              <span className="font-display font-extrabold text-6xl md:text-8xl leading-none text-white">
                <AnimatedCounter target={d.capacidadMaxima.value} thousands />
              </span>
              <div>
                <span className="font-display font-bold text-2xl md:text-3xl text-orange block">
                  {d.capacidadMaxima.label}
                </span>
                <span className="text-white/70 block mt-1">{d.capacidadMaxima.detail}</span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {d.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="border-t-2 border-steel-light pt-5 h-full">
                  <span className="font-display font-extrabold text-4xl md:text-5xl text-navy block">
                    <AnimatedCounter target={s.value} suffix={s.suffix} thousands />
                  </span>
                  <span className="text-navy/60 text-sm md:text-base mt-2 block leading-snug">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <figure>
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[2/1]">
                <Image
                  src={d.equiposImage}
                  alt={d.equiposImageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1200px) 1120px, 100vw"
                />
              </div>
              <figcaption className="mt-3">
                <span className="font-display font-semibold text-navy text-sm block">
                  Configuración de carros y camionetas (imagen referencial)
                </span>
                <span className="text-navy/50 text-xs block mt-1">{d.fuente}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* SISTEMA MÓVIL DE LIMPIEZA */}
      <section className="bg-steel-pale section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Sistema móvil de limpieza</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-3 max-w-3xl">
              Abastecimiento y lavado por hileras
            </h2>
            <p className="text-navy/60 text-lg mb-10 max-w-2xl">
              Para operar distintos frentes de manera coordinada.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {d.galeria.map((g, i) => (
              <Reveal key={g.image} delay={i * 100}>
                <figure>
                  <div className="relative rounded-xl overflow-hidden aspect-[663/416]">
                    <Image src={g.image} alt={g.caption} fill className="object-cover" sizes="(min-width: 640px) 33vw, 100vw" />
                  </div>
                  <figcaption className="font-display font-semibold text-navy text-sm mt-3">{g.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="bg-white rounded-2xl border border-steel-light px-8 py-8 grid md:grid-cols-2 gap-8 md:divide-x md:divide-steel-light items-center">
              <div className="flex flex-col gap-4">
                {d.recursos.map((r) => (
                  <div key={r.label} className="flex items-center gap-5">
                    <span className="font-display font-extrabold text-5xl text-orange leading-none w-10">{r.value}</span>
                    <span className="font-display font-semibold text-xl text-navy">{r.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-navy/70 text-lg leading-relaxed md:pl-8">{d.recursosDetalle}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VIDEO DE TERRENO */}
      <section className="bg-navy text-white section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Registro en terreno</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-3">
              Así trabajamos en terreno
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl">
              Mantención y limpieza de paneles fotovoltaicos, paso a paso, contada por nuestro equipo.
            </p>
          </Reveal>
          <Reveal>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-navy-deep aspect-video">
              <video
                className="w-full h-full object-cover"
                controls
                playsInline
                preload="none"
                poster={d.videoPoster}
              >
                <source src={d.video} type="video/mp4" />
                Tu navegador no puede reproducir este video.
              </video>
            </div>
          </Reveal>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className="section-pad">
        <div className="container-page grid md:grid-cols-5 gap-12">
          <Reveal className="md:col-span-2">
            <p className="eyebrow mb-3">Metodología de ejecución</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-6 leading-tight">
              Cuatro etapas, de la planificación a la entrega
            </h2>
            <div className="bg-navy text-white rounded-2xl p-7">
              <h3 className="font-display font-bold text-lg mb-2">Controles de seguridad y calidad</h3>
              <p className="text-white/75 leading-relaxed">{d.controles}</p>
            </div>
          </Reveal>
          <ol className="md:col-span-3 flex flex-col gap-5">
            {d.metodologia.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <li className="flex gap-5 border-l-4 border-orange bg-steel-pale rounded-r-xl px-6 py-5">
                  <span className="font-mono text-xs text-orange font-bold pt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-navy mb-1">{m.title}</h3>
                    <p className="text-navy/65 leading-relaxed">{m.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="bg-steel-pale rounded-3xl px-8 py-14 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="font-display font-bold text-3xl text-navy mb-3">
                  Solicita una propuesta técnica y comercial para tu planta solar
                </h2>
                <a href="mailto:contacto@ingeaconchile.cl" className="text-orange font-display font-semibold text-lg hover:underline">
                  contacto@ingeaconchile.cl
                </a>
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

      {/* OTRAS ESPECIALIDADES (mismo bloque que las demás páginas de servicio) */}
      <section className="bg-steel-pale section-pad">
        <div className="container-page">
          <Reveal>
            <h2 className="eyebrow mb-2">Otras Especialidades</h2>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-8">
              Conoce el resto de nuestros servicios
            </h3>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {d.otherServices.map((s, i) => (
              <Reveal key={s.href} delay={i * 80}>
                <Link
                  href={s.href}
                  className="group bg-white rounded-xl px-6 py-5 border border-steel-light hover:border-orange hover:shadow-lg transition-all flex items-center justify-between"
                >
                  <span className="font-display font-semibold text-navy">{s.label}</span>
                  <span className="text-orange group-hover:translate-x-1 transition-transform shrink-0 ml-2">{arrow}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
