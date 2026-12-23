import Logo from "@/components/Logo";
import { liens, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-nuit text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-white/70">
              Vos produits préférés, commandés sur WhatsApp et payés par Mobile Money.
            </p>
          </div>
          <ul className="space-y-3">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a href={lien.href} className="text-white/80 hover:text-white">
                  {lien.texte}
                </a>
              </li>
            ))}
            <li>
              <a href={site.whatsapp} className="text-menthe hover:underline">
                Nous écrire sur WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/70">
          Créé par Msc Jeffrey Kenfack pendant le bootcamp Unitechs
        </p>
      </div>
    </footer>
  );
}
