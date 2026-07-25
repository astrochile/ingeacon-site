import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto | INGEACON",
  description: "Envíanos un mensaje o visítanos. Los Andes, Región de Valparaíso, Chile.",
};

export default function Contacto() {
  return (
    <div>
      <PageHero
        eyebrow="Contacto"
        title="Envíanos un mensaje o visítanos"
        subtitle="Si deseas realizar una consulta, completa el siguiente formulario y nos pondremos en contacto contigo a la brevedad."
        bgImage="/images/quote-bg.jpg"
      />

      <section className="section-pad">
        <div className="container-page grid lg:grid-cols-5 gap-14">
          <div className="lg:col-span-3 bg-white rounded-2xl border border-steel-light p-8 md:p-10">
            <ContactForm />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-navy text-white rounded-2xl p-8">
              <h3 className="eyebrow mb-6 text-white/70">Datos de Contacto</h3>
              <ul className="flex flex-col gap-6">
                <li className="flex gap-4">
                  <span className="check-badge w-10 h-10 shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M12 21C12 21 20 14.5 20 9.5C20 5.36 16.64 2 12.5 2C8.36 2 5 5.36 5 9.5C5 14.5 12 21 12 21Z" stroke="white" strokeWidth="1.6" />
                      <circle cx="12.5" cy="9.5" r="2.5" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display font-semibold mb-1">Dirección</p>
                    <p className="text-white/70 text-sm">Los Andes, Región de Valparaíso, Chile</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="check-badge w-10 h-10 shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M3 6L12 13L21 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display font-semibold mb-1">Correo</p>
                    <a href="mailto:contacto@ingeaconchile.cl" className="text-white/70 text-sm hover:text-orange transition-colors">
                      contacto@ingeaconchile.cl
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="check-badge w-10 h-10 shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.6" />
                      <path d="M3 12H21M12 3C14.5 5.7 15.8 9 15.8 12C15.8 15 14.5 18.3 12 21C9.5 18.3 8.2 15 8.2 12C8.2 9 9.5 5.7 12 3Z" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display font-semibold mb-1">Sitio Web</p>
                    <a href="https://www.ingeaconchile.cl" className="text-white/70 text-sm hover:text-orange transition-colors">
                      www.ingeaconchile.cl
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-steel-light h-64">
              <iframe
                title="Mapa Los Andes, Región de Valparaíso"
                src="https://maps.google.com/maps?q=Los%20Andes%2C%20Region%20de%20Valparaiso%2C%20Chile&t=m&z=11&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
