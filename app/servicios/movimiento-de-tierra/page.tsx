import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { movimientoDeTierra } from "@/lib/services";

export const metadata: Metadata = {
  title: "Movimiento de Tierra | INGEACON",
  description: movimientoDeTierra.description,
};

export default function Page() {
  return <ServiceTemplate data={movimientoDeTierra} />;
}
