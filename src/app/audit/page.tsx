import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { AuditForm } from '@/components/AuditForm';

export const metadata: Metadata = {
  title: 'Objednať audit procesov v Košiciach a Prešove | EastFlow AI',
  description:
    'Dohodnite si 30-minútový technický audit priamo s vývojármi EastFlow AI. Osobne v Košiciach, Prešove a na východnom Slovensku alebo online.',
  alternates: {
    canonical: '/audit/',
  },
  openGraph: {
    title: 'Objednať audit procesov v Košiciach a Prešove | EastFlow AI',
    description:
      'Zistite za 30 minút, koľko hodín ručného prepisovania dokladov dokážeme vo vašej firme nahradiť do 14 dní.',
    url: '/audit/',
    type: 'website',
    images: [
      {
        url: '/share.jpg',
        width: 1440,
        height: 900,
        alt: 'EastFlow AI — Objednať audit procesov',
      },
    ],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Musíme meniť náš súčasný ERP systém (Pohoda, Kros, SAP, Helios)?',
    a: 'Nie. Vaše súčasné ERP ani účtovný systém nemeníme. Staviame nad ním inteligentný most, ktorý pripraví a skontroluje dáta z PDF dokladov alebo e-mailov a po schválení vaším pracovníkom ich zapíše cez štandardné rozhranie priamo do vášho ERP.',
  },
  {
    q: 'Kam odchádzajú naše firemné faktúry, cenové ponuky a výkresy?',
    a: 'Nikam mimo vašej kontroly. Riešenie vieme nasadiť priamo na váš lokálny firemný server (On-Premise) alebo do vyhradeného európskeho cloudu (Frankfurt / Viedeň) so zmluvnou garanciou, že vaše dáta sa nikdy nepoužívajú na trénovanie verejných AI modelov.',
  },
  {
    q: 'Čo ak AI urobí chybu pri čítaní dodacieho listu alebo šarže?',
    a: 'Každý proces navrhujeme v režime Human-in-the-Loop (človek v slučke). Systém automaticky porovná súčty, IČO a skladové karty; ak narazí na nesúlad, políčko zvýrazní. Žiadny doklad sa nezapíše do ERP bez finálneho potvrdenia zodpovedným zamestnancom.',
  },
  {
    q: 'Koľko času zaberie audit našim zamestnancom v prevádzke?',
    a: 'Úvodný rozhovor trvá 30 minút. Následné zmapovanie procesu priamo v prevádzke vyžaduje približne 2 hodiny pri bežnej práci skladníka alebo referenta, takže nemusíte kvôli nám zastavovať výrobu ani administratívu.',
  },
];

export default function AuditPage() {
  return (
    <SiteShell activePath="/audit/">
      {/* Hero + Form Split */}
      <section className="border-b border-[#d4d4cc]">
        <div className="mx-auto max-w-[1440px] grid lg:grid-cols-12">
          <div className="lg:col-span-6 p-6 sm:p-12 lg:border-r border-[#d4d4cc] flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
                PRIAMA KONZULTÁCIA S VÝVOJÁRMI · BEZ OBCHODNÍKOV
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.035em] leading-[1.05] text-[#141413]">
                Objednať <span className="text-[#585b4e]">audit procesov</span> vo vašej firme.
              </h1>
              <p className="text-base sm:text-lg text-[#5c5d56] leading-relaxed max-w-xl">
                Napíšte nám, ktoré oddelenie alebo ručné prepisovanie vás najviac brzdí. Ozveme sa vám do 24 hodín a stretneme sa na 30 minút osobne v Košiciach, Prešove a okolí alebo online.
              </p>

              <div className="rounded-md border border-[#d4d4cc] bg-white p-5 space-y-3">
                <div className="font-mono-code text-xs uppercase tracking-wider text-[#141413]">
                  ČO ZÍSKATE PO ÚVODNOM STRETNUTÍ:
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#5c5d56]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
                    <span>Konkrétne zhodnotenie, či je váš proces vhodný na 14-dňový pilot</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
                    <span>Odhad dennej úspory hodín a návratnosti investície (ROI)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
                    <span>Jasný technický postup prepojenia s vaším ERP alebo CRM</span>
                  </li>
                </ul>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-[#d4d4cc] pt-6">
              <div>
                <dt className="font-mono-code text-[11px] uppercase text-[#585b4e]">Konzultácia</dt>
                <dd className="mt-1 text-base font-medium text-[#141413]">30 minút</dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase text-[#585b4e]">Pilotný projekt</dt>
                <dd className="mt-1 text-base font-medium text-[#141413]">14 dní</dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase text-[#585b4e]">Región</dt>
                <dd className="mt-1 text-base font-medium text-[#141413]">KE · PO · Východ</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-12 bg-[#eaeae4]/55">
            <AuditForm />
          </div>
        </div>
      </section>

      {/* Open FAQ Section */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
              ČASTÉ OTÁZKY RIADITEĽOV A IT MANAŽÉROV
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
              Odpovede na kľúčové technické otázky
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <article
                key={item.q}
                className="rounded-md border border-[#d4d4cc] bg-white p-6 sm:p-8 space-y-3"
              >
                <h3 className="text-lg sm:text-xl font-medium text-[#141413] leading-snug">
                  {item.q}
                </h3>
                <p className="text-sm sm:text-base text-[#5c5d56] leading-relaxed">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
