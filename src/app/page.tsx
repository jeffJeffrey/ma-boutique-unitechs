import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";

const etapes = [
  {
    titre: "Écrivez-nous sur whatsApp",
    texte: "Dites-nous sur WhatsApp quel produit vous cherchez et dans quelle ville vous êtes.",
  },
  {
    titre: "Payez par Mobile Money",
    texte: "Nous confirmons le prix avec vous, puis vous payez depuis votre téléphone.",
  },
  {
    titre: "Recevez votre commande en moin de 24h",
    texte: "Nous préparons votre colis et vous tenons informé jusqu’à la livraison.",
  },
];

// « icone » contient le dessin (path SVG) affiché dans la carte.
const avantages = [
  {
    titre: "Livraison rapide et Securise",
    texte: "Nous préparons votre commande sans attendre et la livrons au plus vite.",
    icone:
      "M2 6h12v11H2zM14 10h4l4 4v3h-8M5 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  },
  {
    titre: "Paiement Mobile Money",
    texte: "Payez simplement depuis votre téléphone, sans carte bancaire.",
    icone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  },
  {
    titre: "Service client sur WhatsApp",
    texte: "Posez vos questions et suivez votre commande dans une simple discussion.",
    icone: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.5-1.2A9 9 0 1 0 12 3zM8 11h8M8 14h5",
  },
];

const questions = [
  {
    question: "Comment passer commande ?",
    reponse:
      "Cliquez sur « Commander sur WhatsApp » et dites-nous ce que vous cherchez. Nous vous répondons dans la discussion.",
  },
  {
    question: "Faut-il une carte bancaire ?",
    reponse: "Non, vous payez par Mobile Money, directement depuis votre téléphone.",
  },
  {
    question: "Livrez-vous dans ma ville ?",
    reponse:
      "Indiquez-nous votre ville sur WhatsApp : nous vous confirmons si la livraison est possible, le délai et les frais.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          id="accueil"
          className="scroll-mt-16 bg-nuit bg-radial-[at_85%_35%] from-petrole/60 to-nuit to-60% text-white"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-white/80">
                <span className="size-2 rounded-full bg-menthe" />
                Bientôt en ligne
              </p>
              <h1 className="mt-6 font-titre text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Vos produits préférés, en quelques clics.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/75 sm:text-xl">
                {site.nom} prend vos commandes sur WhatsApp. Vous payez par Mobile
                Money, nous nous occupons de la livraison.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.whatsapp}
                  className="rounded-full bg-white px-7 py-3.5 text-center font-semibold text-encre hover:bg-white/90"
                >
                  Commander sur WhatsApp
                </a>
                <a
                  href="#commander"
                  className="rounded-full border border-white/30 px-7 py-3.5 text-center font-semibold hover:bg-white/10"
                >
                  Voir comment ça marche
                </a>
              </div>
            </div>

            {/* Illustration : une discussion d'exemple (décorative) */}
            <div
              aria-hidden="true"
              className="mx-auto w-full max-w-xs rounded-[2.5rem] border border-white/20 bg-nuit-clair p-3 shadow-2xl lg:rotate-3"
            >
              <div className="rounded-[2rem] bg-nuit p-5">
                <p className="border-b border-white/10 pb-4 font-titre font-semibold">
                  Ma Boutique
                </p>
                <div className="space-y-3 py-6 text-sm">
                  <p className="ml-8 rounded-2xl rounded-br-sm bg-petrole p-3">
                    Bonjour, je voudrais passer une commande.
                  </p>
                  <p className="mr-8 rounded-2xl rounded-bl-sm bg-white/10 p-3">
                    Bonjour ! Quel produit vous intéresse ?
                  </p>
                  <p className="ml-8 rounded-2xl rounded-br-sm bg-petrole p-3">
                    Je peux payer par Mobile&nbsp;Money&nbsp;?
                  </p>
                  <p className="mr-8 rounded-2xl rounded-bl-sm bg-white/10 p-3">
                    Bien sûr.
                  </p>
                </div>
                <p className="rounded-full bg-menthe py-3 text-center text-sm font-semibold text-encre">
                  Commande confirmée
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Comment commander */}
        <section id="commander" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="max-w-xl font-titre text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Commander en trois étapes
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {etapes.map((etape, index) => (
              <li key={etape.titre} className="border-t-2 border-petrole pt-6">
                <span className="font-titre text-4xl font-bold text-petrole">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-titre text-2xl font-semibold">{etape.titre}</h3>
                <p className="mt-2 text-ardoise">{etape.texte}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Pourquoi commander chez nous */}
        <section id="avantages" className="scroll-mt-16 bg-papier">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <h2 className="max-w-xl font-titre text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Pourquoi commander chez nous
            </h2>
            <div className="mt-12 grid divide-y divide-ligne overflow-hidden rounded-2xl border border-ligne bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {avantages.map((avantage) => (
                <div key={avantage.titre} className="p-8">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-petrole/10 text-petrole">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6"
                      aria-hidden="true"
                    >
                      <path d={avantage.icone} />
                    </svg>
                  </div>
                  <h3 className="mt-6 font-titre text-2xl font-semibold text-balance">
                    {avantage.titre}
                  </h3>
                  <p className="mt-2 text-ardoise">{avantage.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions */}
        <section
          id="questions"
          className="mx-auto grid max-w-6xl scroll-mt-16 gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:py-28"
        >
          <h2 className="font-titre text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Vos questions
          </h2>
          <div className="divide-y divide-ligne border-y border-ligne">
            {questions.map((q) => (
              <details key={q.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl font-normal text-petrole group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-ardoise">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="bg-petrole text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl font-titre text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Un produit en tête ? Parlons-en.
            </h2>
            <a
              href={site.whatsapp}
              className="shrink-0 rounded-full bg-white px-7 py-3.5 text-center font-semibold text-encre hover:bg-white/90"
            >
              Commander sur WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
