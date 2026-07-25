import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";
import { pipingHdpe } from "@/lib/services";

export const metadata: Metadata = {
  title: "Piping – HDPE | INGEACON",
  description: pipingHdpe.description,
};

export default function Page() {
  return <ServiceTemplate data={pipingHdpe} />;
}
