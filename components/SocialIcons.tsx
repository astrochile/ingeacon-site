export default function SocialIcons({ dark = false }: { dark?: boolean }) {
  const base = dark
    ? "text-white/50 border-white/15 hover:text-orange hover:border-orange"
    : "text-navy/40 border-steel-light hover:text-orange hover:border-orange";
  return (
    <div className="flex items-center gap-2">
      <span
        title="Instagram (próximamente)"
        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-default ${base}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      </span>
      <span
        title="YouTube (próximamente)"
        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-default ${base}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 9.5L15 12L10.5 14.5V9.5Z" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}
