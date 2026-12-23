// Logo : un sac de courses dont l'anse dessine un sourire en forme de « U ».
export default function Logo() {
  return (
    <a
      href="#accueil"
      className="flex items-center gap-2.5 font-titre text-lg font-bold text-white"
    >
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <path d="M5 8h22l2 19a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" className="fill-menthe" />
        <path
          d="M11 13v5a5 5 0 0 0 10 0v-5"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-nuit"
        />
      </svg>
      <span className="whitespace-nowrap">Ma Boutique</span>
    </a>
  );
}
