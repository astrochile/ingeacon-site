import Image from "next/image";
import Link from "next/link";
import CheckItem from "./CheckItem";
import Reveal from "./Reveal";

const icons = {
  calidad: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L14.5 8.5L21 9.3L16.2 13.7L17.6 20.2L12 16.9L6.4 20.2L7.8 13.7L3 9.3L9.5 8.5L12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  seguridad: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L20 5.5V11C20 16 16.5 20 12 22C7.5 20 4 16 4 11V5.5L12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.5 12L11 14.5L15.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  eficiencia: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7H21V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export type ServiceData = {
  number: string;
  eyebrow: string;
  title: string;
  quote: string;
  description: string;
  items: string[];
  heroImage: string;
  heroImageAlt: string;
  galleryImage: string;
  galleryImageAlt: string;
  otherServices: { href: string; label: string }[];
};

export default function ServiceTemplate({ data }: { data: ServiceData }) {
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="container-page py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="eyebrow mb-3">Servicio {data.number} · {data.eyebrow}</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-[1.08] mb-6">
              {data.title}
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">{data.description}</p>
            <div className="flex gap-8 font-mono text-sm">
              {(["calidad", "seguridad", "eficiencia"] as const).map((k) => (
                <div key={k} className="flex flex-col items-center gap-2 text-orange">
                  {icons[k]}
                  <span className="text-white/70 capitalize tracking-wide">{k}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150} className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square">
            <Image src={data.heroImage} alt={data.heroImageAlt} fill className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-navy/90 backdrop-blur px-5 py-4 text-sm text-white/90 border-t-2 border-orange">
              “{data.quote}”
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid md:grid-cols-5 gap-12">
          <Reveal className="md:col-span-2">
            <h2 className="font-display font-bold text-2xl mb-6 text-navy">
              Servicios especializados
            </h2>
            <ul className="flex flex-col gap-3">
              {data.items.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="md:col-span-3 relative rounded-2xl overflow-hidden min-h-[320px]">
            <Image src={data.galleryImage} alt={data.galleryImageAlt} fill className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-steel-pale section-pad">
        <div className="container-page">
          <Reveal>
            <h2 className="eyebrow mb-2">Otras Especialidades</h2>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-8">
              Conoce el resto de nuestros servicios
            </h3>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.otherServices.map((s, i) => (
              <Reveal key={s.href} delay={i * 80}>
              <Link
                href={s.href}
                className="group bg-white rounded-xl px-6 py-5 border border-steel-light hover:border-orange hover:shadow-lg transition-all flex items-center justify-between"
              >
                <span className="font-display font-semibold text-navy">{s.label}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-orange group-hover:translate-x-1 transition-transform shrink-0 ml-2">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
