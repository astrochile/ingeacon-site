export default function CheckItem({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <li
      className={`flex items-center gap-3 rounded-lg px-4 py-3 ${
        dark ? "bg-white/5" : "bg-steel-pale"
      }`}
    >
      <span className="check-badge w-5 h-5">
        <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
          <path
            d="M1 4.5L4 7.5L10 1"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={dark ? "text-white/90" : "text-navy/85"}>{children}</span>
    </li>
  );
}
