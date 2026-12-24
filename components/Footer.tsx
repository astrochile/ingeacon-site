import Link from "next/link";
import Image from "next/image";
import SocialIcons from "./SocialIcons";
import InfoBar from "./InfoBar";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page pt-14 pb-14 grid gap-10 md:grid-cols-4 md:divide-x md:divide-dotted md:divide-white/25">
        <div className="flex md:items-start md:pr-8">
          <Image
            src="/images/logo-white.png"
            alt="INGEACON Sociedad Constructora"
            width={1000}
            height={600}
            className="h-28 w-auto"
          />
        </div>

        <div className="md:px-8">
          <h3 className="eyebrow mb-4">Empresa</h3>
          <p className="text-white/70 leading-relaxed mb-6">
            Empresa con base en Los Andes, especializada en el desarrollo y ejecución
            de proyectos de construcción para el sector público y privado. Más de 12
            años de experiencia en MINVU, MOP, minería, inmobiliaria y construcción.
          </p>
          <SocialIcons dark />
        </div>

        <div className="md:px-8">
          <h3 className="eyebrow mb-4">Áreas de Negocio</h3>
          <ul className="flex flex-col gap-2.5 text-white/80 text-[15px]">
            <li><Link href="/servicios/obras-civiles" className="hover:text-orange transition-colors">Obras Civiles</Link></li>
            <li><Link href="/servicios/piping-hdpe" className="hover:text-orange transition-colors">Piping – HDPE</Link></li>
            <li><Link href="/servicios/movimiento-de-tierra" className="hover:text-orange transition-colors">Movimiento de Tierra</Link></li>
            <li><Link href="/servicios/fortificacion-de-taludes" className="hover:text-orange transition-colors">Fortificación de Taludes</Link></li>
            <li><Link href="/servicios/metalmecanica" className="hover:text-orange transition-colors">Metalmecánica</Link></li>
            <li><Link href="/servicios/plantas-fotovoltaicas" className="hover:text-orange transition-colors">Plantas Fotovoltaicas</Link></li>
          </ul>
        </div>

        <div className="md:pl-8">
          <h3 className="eyebrow mb-4">Contacto</h3>
          <ul className="flex flex-col gap-3 text-white/80 text-[15px]">
            <li>Los Andes, Región de Valparaíso, Chile</li>
            <li>
              <a href="mailto:contacto@ingeaconchile.cl" className="hover:text-orange transition-colors">
                contacto@ingeaconchile.cl
              </a>
            </li>
            <li>
              <a href="https://www.ingeaconchile.cl" className="hover:text-orange transition-colors">
                www.ingeaconchile.cl
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-white/50 text-xs">
          <span>© {new Date().getFullYear()} INGEACON Sociedad Constructora. Todos los derechos reservados.</span>
          <span className="font-mono">LOS ANDES · REGIÓN DE VALPARAÍSO</span>
        </div>
      </div>
      <InfoBar />
    </footer>
  );
}
