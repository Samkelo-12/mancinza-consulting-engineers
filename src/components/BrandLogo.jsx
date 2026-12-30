export default function BrandLogo({ dark = false }) {
  const stroke = dark ? '#F7F6F2' : '#2F3640';
  const titleColor = dark ? 'text-white' : 'text-[#2F3640]';
  const subColor = dark ? 'text-stone-300' : 'text-stone-600';

  return (
    <a href="#top" className="inline-flex items-center gap-3 group">
      <svg
        width="44"
        height="44"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="22" cy="32" r="15" stroke={stroke} strokeWidth="5" />
        <path d="M12 31L22 22L32 31V40H12V31Z" fill="#C06C2B" />
        <rect x="19" y="33" width="6" height="7" fill={stroke} />
        <path
          d="M37 32H59M51 32V41M56 32V39"
          stroke={stroke}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <div
          className={`font-serif font-black tracking-[0.14em] text-base sm:text-lg ${titleColor}`}
        >
          MANCINZA
        </div>
        <div
          className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${subColor}`}
        >
          Consulting Engineers
        </div>
      </div>
    </a>
  );
}