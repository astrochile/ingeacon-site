import { NextRequest, NextResponse } from "next/server";

// Contact form endpoint.
// Currently logs submissions server-side. To actually deliver messages to
// contacto@ingeaconchile.cl, connect an email provider here (e.g. Resend,
// Postmark) using an API key stored in an environment variable — see the
// note left for Francisco in the project README.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nombre, email, mensaje } = body ?? {};

    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { ok: false, error: "Faltan campos requeridos." },
        { status: 400 }
      );
    }

    // eslint-disable-next-line no-console
    console.log("Nuevo mensaje de contacto INGEACON:", { nombre, email, mensaje });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Error del servidor." },
      { status: 500 }
    );
  }
}
