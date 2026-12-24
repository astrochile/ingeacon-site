"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import SocialIcons from "./SocialIcons";

const servicios = [
  { href: "/servicios/obras-civiles", label: "Obras Civiles" },
  { href: "/servicios/piping-hdpe", label: "Piping – HDPE" },
  { href: "/servicios/movimiento-de-tierra", label: "Movimiento de Tierra" },
  { href: "/servicios/fortificacion-de-taludes", label: "Fortificación de Taludes" },
  { href: "/servicios/metalmecanica", label: "Metalmecánica" },
  { href: "/servicios/plantas-fotovoltaicas", label: "Plantas Fotovoltaicas" },
];

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`relative py-1 transition-colors ${active ? "text-orange" : "hover:text-orange"}`}>
      {children}
      {active && (
        <span className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full bg-orange" />
      )}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servOpen, setServOpen] = useState(false);
  const [mobileServOpen, setMobileServOpen] = useState(false);
  const isServiceActive = servicios.some((s) => s.href === pathname);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-steel-light">
      <div className="hidden lg:block bg-navy text-white/70 text-xs">
        <div className="container-page flex items-center justify-between h-12">
          <a href="mailto:contacto@ingeaconchile.cl" className="hover:text-orange transition-colors font-mono tracking-wide">
            contacto@ingeaconchile.cl
          </a>
          <SocialIcons dark />
        </div>
      </div>
      <div className="container-page flex items-center justify-between h-36">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo.png"
            alt="INGEACON Sociedad Constructora"
            width={1000}
            height={600}
            className="h-28 w-auto"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 font-display font-semibold text-[15px] text-navy">
          <NavLink href="/" active={pathname === "/"}>Inicio</NavLink>
          <NavLink href="/quienes-somos" active={pathname === "/quienes-somos"}>Quiénes Somos</NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServOpen(true)}
            onMouseLeave={() => setServOpen(false)}
          >
            <button className={`relative py-1 flex items-center gap-1 transition-colors ${isServiceActive ? "text-orange" : "hover:text-orange"}`}>
              Servicios
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-0.5">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {isServiceActive && (
                <span className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full bg-orange" />
              )}
            </button>
            {servOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64">
                <div className="bg-white rounded-xl shadow-xl border border-steel-light overflow-hidden">
                  {servicios.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className={`block px-5 py-3 text-sm font-body font-medium transition-colors border-b border-steel-pale last:border-0 ${
                        pathname === s.href ? "bg-orange-soft text-orange" : "text-navy hover:bg-orange-soft hover:text-orange"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink href="/experiencia" active={pathname === "/experiencia"}>Experiencia</NavLink>
          <a
            href="/docs/Brochure_Corporativo_INGEACON_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-navy hover:text-orange transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Brochure
          </a>
          <Link
            href="/contacto"
            className={`ml-2 rounded-full px-5 py-2.5 transition-colors ${
              pathname === "/contacto" ? "bg-orange text-white" : "bg-navy text-white hover:bg-orange"
            }`}
          >
            Contacto
          </Link>
        </nav>

        <button
          className="lg:hidden text-navy"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6H21M3 12H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-steel-light bg-white px-6 py-4 font-display font-semibold text-navy">
          <div className="flex flex-col gap-1">
            <Link href="/" className={`py-2.5 ${pathname === "/" ? "text-orange" : ""}`} onClick={() => setOpen(false)}>Inicio</Link>
            <Link href="/quienes-somos" className={`py-2.5 ${pathname === "/quienes-somos" ? "text-orange" : ""}`} onClick={() => setOpen(false)}>Quiénes Somos</Link>
            <button
              className={`py-2.5 flex items-center justify-between w-full text-left ${isServiceActive ? "text-orange" : ""}`}
              onClick={() => setMobileServOpen(!mobileServOpen)}
            >
              Servicios
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={mobileServOpen ? "rotate-180" : ""}>
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            {mobileServOpen && (
              <div className="pl-4 flex flex-col gap-1 pb-2 font-body font-medium text-[15px]">
                {servicios.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className={`py-2 ${pathname === s.href ? "text-orange" : "text-navy/80"}`}
                    onClick={() => setOpen(false)}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
            <Link href="/experiencia" className={`py-2.5 ${pathname === "/experiencia" ? "text-orange" : ""}`} onClick={() => setOpen(false)}>Experiencia</Link>
            <a
              href="/docs/Brochure_Corporativo_INGEACON_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 inline-flex items-center gap-1.5"
              onClick={() => setOpen(false)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Brochure Corporativo
            </a>
            <Link
              href="/contacto"
              className="mt-2 text-center rounded-full bg-orange text-white px-5 py-3"
              onClick={() => setOpen(false)}
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
