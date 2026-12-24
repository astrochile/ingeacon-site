import type { Metadata } from "next";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "INGEACON | Sociedad Constructora",
  description:
    "Empresa con base en Los Andes, especializada en el desarrollo y ejecución de proyectos de construcción para el sector público y privado. Más de 12 años de experiencia en obras civiles, piping, movimiento de tierra, fortificación de taludes, metalmecánica y limpieza de plantas fotovoltaicas.",
  keywords: [
    "INGEACON",
    "construcción",
    "obras civiles",
    "piping HDPE",
    "movimiento de tierra",
    "fortificación de taludes",
    "metalmecánica",
    "limpieza de paneles solares",
    "plantas fotovoltaicas",
    "Los Andes",
    "minería",
    "MINVU",
    "MOP",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
