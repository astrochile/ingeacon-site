import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { metalmecanica } from "@/lib/services";

export const metadata: Metadata = {
  title: "Metalmecánica | INGEACON",
  description: metalmecanica.description,
};

export default function Page() {
  return <ServiceTemplate data={metalmecanica} />;
}
