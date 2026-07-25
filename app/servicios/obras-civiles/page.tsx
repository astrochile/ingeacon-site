import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { obrasCiviles } from "@/lib/services";

export const metadata: Metadata = {
  title: "Obras Civiles | INGEACON",
  description: obrasCiviles.description,
};

export default function Page() {
  return <ServiceTemplate data={obrasCiviles} />;
}
