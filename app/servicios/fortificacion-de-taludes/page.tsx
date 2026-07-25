import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { fortificacionDeTaludes } from "@/lib/services";

export const metadata: Metadata = {
  title: "Fortificación de Taludes | INGEACON",
  description: fortificacionDeTaludes.description,
};

export default function Page() {
  return <ServiceTemplate data={fortificacionDeTaludes} />;
}
