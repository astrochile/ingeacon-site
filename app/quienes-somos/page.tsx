import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Quiénes Somos | INGEACON",
  description:
    "Empresa con base en Los Andes, especializada en el desarrollo y ejecución de proyectos de construcción para el sector público y privado.",
};

export default function QuienesSomos() {
  return (
    <div>
      <PageHero
        eyebrow="Quiénes Somos"
        title="Ingeniería que se ejecuta y se valida"
        subtitle="Más de 12 años acompañando proyectos de construcción para el sector público y privado, desde Los Andes hacia todo Chile."
        bgImage="/images/obras-civiles-2.jpg"
      />

      <section className="section-pad">
        <div className="container-page grid md:grid-cols-5 gap-12 items-center">
          <Reveal className="md:col-span-3">
            <p className="text-navy/70 text-lg leading-relaxed mb-5">
              Empresa con base en Los Andes, especializada en el desarrollo y
              ejecución de proyectos de construcción para el sector público y
              privado.
            </p>
            <p className="text-navy/70 text-lg leading-relaxed mb-5">
              Contamos con más de <strong className="text-navy">12 años de
              experiencia</strong> participando en obras para MINVU, MOP,
              minería, inmobiliaria y construcción en general, lo que nos
              permite abordar cada proyecto de forma integral.
            </p>
            <p className="text-navy/70 text-lg leading-relaxed mb-5">
              Nuestros servicios incluyen movimiento de tierra, piping,
              trabajos verticales, fortificación, ingeniería y construcción,
              y metalmecánica, integrando planificación y ejecución en
              terreno.
            </p>
            <p className="text-navy/70 text-lg leading-relaxed">
              En INGEACON nos enfocamos en entregar resultados concretos,
              trabajando bajo altos estándares de calidad, seguridad y
              compromiso con el medioambiente.
            </p>
          </Reveal>
          <Reveal className="md:col-span-2 flex flex-col gap-6" delay={150}>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/images/quienes-somos.jpg" alt="Faena de construcción INGEACON" fill className="object-cover" />
            </div>
            <div className="bg-navy text-white rounded-2xl p-7">
              <span className="font-display font-extrabold text-5xl text-orange block">+12</span>
              <span className="font-display font-semibold text-lg block mt-1 mb-3">
                años de experiencia
              </span>
              <p className="text-white/70 text-sm leading-relaxed">
                Validando resultados en terreno, con soluciones que se
                ejecutan, se cumplen y generan confianza.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISION Y VISION */}
      <section className="bg-steel-pale section-pad">
        <div className="container-page grid md:grid-cols-2 gap-8">
          <Reveal className="bg-white rounded-2xl p-9 border border-steel-light">
            <span className="eyebrow mb-3 block">Misión</span>
            <p className="text-navy/75 text-lg leading-relaxed">
              Desarrollar un servicio eficiente y eficaz a nuestros clientes,
              considerando como pilar fundamental la seguridad, calidad y
              cuidado del medio ambiente, utilizando herramientas de gestión
              y, sobre todo, la experiencia de nuestros profesionales y el
              trabajo en equipo.
            </p>
          </Reveal>
          <Reveal className="bg-navy rounded-2xl p-9 text-white" delay={150}>
            <span className="eyebrow mb-3 block">Visión</span>
            <p className="text-white/80 text-lg leading-relaxed">
              Ser una empresa de servicios especializados en construcción
              líder en Latinoamérica, enfocada en proyectos mineros, viales,
              hidroeléctricos, inmobiliarios y de construcción, ocupándonos
              permanentemente del bienestar de nuestros trabajadores y del
              compromiso con nuestros clientes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PILARES DE GESTION */}
      <section className="section-pad">
        <div className="container-page grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="eyebrow mb-3">Seguridad y Calidad</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-6 leading-tight">
              La seguridad es un pilar fundamental de nuestro negocio
            </h2>
            <p className="text-navy/70 text-lg leading-relaxed mb-4">
              Trabajamos bajo altos estándares de calidad, seguridad y
              compromiso con el medioambiente en cada etapa de nuestros
              proyectos, desde la planificación hasta la ejecución en
              terreno.
            </p>
            <p className="text-navy/70 text-lg leading-relaxed">
              Nuestro equipo de profesionales y técnicos está capacitado para
              adaptarse a los requerimientos de cada cliente y entorno,
              incluso en condiciones de alta exigencia y difícil acceso.
            </p>
          </Reveal>
          <Reveal className="grid grid-cols-3 gap-5" delay={150}>
            {[
              { t: "Calidad", d: "Estándares técnicos en cada etapa del proyecto." },
              { t: "Seguridad", d: "Bienestar de nuestros trabajadores ante todo." },
              { t: "Eficiencia", d: "Planificación y ejecución integradas en terreno." },
            ].map((v) => (
              <div key={v.t} className="bg-steel-pale rounded-xl p-5 text-center">
                <span className="check-badge w-10 h-10 mx-auto mb-3">
                  <svg width="16" height="13" viewBox="0 0 11 9" fill="none">
                    <path d="M1 4.5L4 7.5L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="font-display font-bold text-navy text-sm mb-1">{v.t}</h3>
                <p className="text-navy/55 text-xs leading-relaxed">{v.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-white py-16 text-center">
        <div className="container-page">
          <Reveal>
            <p className="font-display font-bold text-2xl md:text-3xl max-w-2xl mx-auto">
              "Experiencia, técnica y ejecución al servicio de cada proyecto."
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
