import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { experienciaRows, featuredProjects } from "@/lib/services";

export const metadata: Metadata = {
  title: "Experiencia | INGEACON",
  description:
    "Experiencia comprobada en la ejecución de proyectos de alta exigencia para CODELCO, Anglo American, Minera Florida, ENAMI y más.",
};

function splitInThree<T>(arr: T[]): T[][] {
  const size = Math.ceil(arr.length / 3);
  return [arr.slice(0, size), arr.slice(size, size * 2), arr.slice(size * 2)];
}

export default function Experiencia() {
  const columns = splitInThree(experienciaRows);

  return (
    <div>
      <PageHero
        eyebrow="Experiencia"
        title="Experiencia validada en terreno, proyecto tras proyecto"
        subtitle="Capacidad operativa para enfrentar proyectos complejos con resultados confiables, construyendo confianza a través de resultados en obras de alta exigencia."
        bgImage="/images/movimiento-2.jpg"
      />

      {/* PROYECTOS DESTACADOS */}
      <section className="section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Proyectos Destacados</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-12 max-w-2xl">
              Confianza construida a través de resultados
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.mandante + p.description} delay={(i % 3) * 100} className="rounded-2xl overflow-hidden border border-steel-light group">
                <div className="relative h-52">
                  <Image src={p.image} alt={p.mandante} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 font-mono text-xs bg-orange text-white px-2.5 py-1 rounded-full">
                    {p.year}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-navy mb-2">{p.mandante}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TABLA DE MANDANTES */}
      <section className="bg-steel-pale section-pad">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow mb-3">Nuestra Experiencia</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-navy mb-4 max-w-2xl">
              Experiencia comprobada en la ejecución de proyectos de alta exigencia
            </h2>
            <p className="text-navy/60 text-lg mb-12 max-w-2xl">
              Un registro de mandantes que refleja nuestra trayectoria desde 2017 a la fecha.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {columns.map((col, ci) => (
              <Reveal key={ci} delay={ci * 120} className="bg-white rounded-2xl border border-steel-light overflow-hidden">
                <div className="grid grid-cols-[70px_1fr] bg-navy text-white font-display font-semibold text-xs tracking-wide uppercase">
                  <span className="px-4 py-3">Año</span>
                  <span className="px-4 py-3">Mandante</span>
                </div>
                {col.map((row, i) => (
                  <div
                    key={row.anio + row.mandante + i}
                    className={`grid grid-cols-[70px_1fr] text-sm ${i % 2 === 0 ? "bg-white" : "bg-steel-pale/60"}`}
                  >
                    <span className="px-4 py-3 font-mono text-orange font-semibold">{row.anio}</span>
                    <span className="px-4 py-3 text-navy/75">{row.mandante}</span>
                  </div>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
