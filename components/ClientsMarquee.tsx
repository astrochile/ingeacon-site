const clientes = [
  "CODELCO",
  "ANGLO AMERICAN",
  "MINERA FLORIDA",
  "COSAPI",
  "KINROSS",
  "ENAMI",
  "MONTEC",
  "INCOLUR",
  "IMOPAC",
  "SCM LUMINA COPPER",
  "MINERA LOS PELAMBRES",
  "RELIX",
];

export default function ClientsMarquee() {
  const loop = [...clientes, ...clientes];
  return (
    <div className="overflow-hidden relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-white to-transparent" />
      <div className="flex w-max animate-marquee gap-14 py-2">
        {loop.map((c, i) => (
          <span
            key={c + i}
            className="font-display font-extrabold text-sm md:text-base tracking-[0.06em] whitespace-nowrap text-navy/60"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
