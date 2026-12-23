"use client"; // nécessaire car le menu mobile utilise useState

import { useState } from "react";
import Logo from "@/components/Logo";
import { liens, site } from "@/lib/site";

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-nuit text-white">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Logo />

        {/* Liens visibles sur tablette et ordinateur */}
        <div className="hidden items-center gap-8 md:flex">
          {liens.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              className="text-sm text-white/80 hover:text-white"
            >
              {lien.texte}
            </a>
          ))}
          <a
            href={site.whatsapp}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-encre hover:bg-white/90"
          >
            Commander
          </a>
        </div>

        {/* Bouton du menu, visible seulement sur téléphone */}
        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="-mr-2.5 flex size-11 items-center justify-center md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-6"
            aria-hidden="true"
          >
            <path d={ouvert ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!ouvert}
        className="absolute inset-x-0 top-full border-b border-white/10 bg-nuit px-5 pb-6 sm:px-8 md:hidden"
      >
        {liens.map((lien) => (
          <a
            key={lien.href}
            href={lien.href}
            onClick={() => setOuvert(false)}
            className="block border-b border-white/10 py-4"
          >
            {lien.texte}
          </a>
        ))}
        <a
          href={site.whatsapp}
          className="mt-6 block rounded-full bg-white py-3 text-center font-semibold text-encre"
        >
          Commander
        </a>
      </div>
    </header>
  );
}
