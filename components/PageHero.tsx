import Image from "next/image";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  bgImage?: string;
}) {
  return (
    <section className="bg-navy text-white relative overflow-hidden">
      {bgImage && (
        <>
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
        </>
      )}
      {!bgImage && (
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      )}
      <div className="container-page pt-16 pb-20 md:pt-20 md:pb-24 relative">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-[1.05] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-white/70 text-lg max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
