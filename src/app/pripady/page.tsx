import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Prípadové štúdie z východného Slovenska | EastFlow AI',
  description:
    'Reálne výsledky AI automatizácie vo výrobných a obchodných firmách v Košiciach, Prešove a Michalovciach: dodacie listy do Pohody a dopyty do CRM.',
  alternates: {
    canonical: '/pripady/',
  },
  openGraph: {
    title: 'Prípadové štúdie z východného Slovenska | EastFlow AI',
    description:
      'Ako firmy v Košiciach a Prešove skrátili ručné prepisovanie dokladov zo 6 hodín denne na 25 minút kontroly.',
    url: '/pripady/',
    type: 'website',
    images: [
      {
        url: '/share.jpg',
        width: 1440,
        height: 900,
        alt: 'EastFlow AI: Prípadové štúdie z východného Slovenska',
      },
    ],
  },
};

const CASE_STUDIES = [
  {
    id: 'CASE 01 · KOŠICE',
    sector: 'Strojárska výroba a subdodávky (115 zamestnancov)',
    title: 'Automatický príjem dodacích listov a atestov materiálu do ERP Pohoda',
    beforeMetric: '6.0 hod / deň',
    afterMetric: '25 min / deň',
    roi: 'Návratnosť za 5 týždňov',
    problem:
      'Skladníci a referentky nákupu každý deň ručne prepisovali viac než 45 papierových a PDF dodacích listov od hutníckych a spojovacích dodávateľov. Každá položka vyžadovala priradenie k internému kódu skladovej karty, zápis čísla tavby (šarže) a kontrolu ceny voči objednávke.',
    solution:
      'Nasadili sme lokálny vyťažovací pipeline priamo na firemný server v Košiciach. Dokumenty zo skenera a e-mailu sa automaticky rozparsujú, spárujú s číslami objednávok v Pohode a skontrolujú sa medzisúčty. Skladník na tablete len vizuálne potvrdí zhodu a jedným klikom vytvorí príjemku.',
    results: [
      'Zníženie chybovosti pri zápise šarží a atestov na 0,2 % vďaka krížovej kontrole',
      'Plná vysledovateľnosť materiálu pri odberateľských auditoch v automotive',
      'Uvoľnenie dvoch kľúčových pracovníkov z rutinného prepisu na aktívnu kontrolu skladu',
    ],
  },
  {
    id: 'CASE 02 · PREŠOV',
    sector: 'Technický veľkoobchod a distribúcia (70 zamestnancov)',
    title: 'Zrýchlenie spracovania e-mailových dopytov a prípravy cenových ponúk v CRM',
    beforeMetric: '4.5 hod odozva',
    afterMetric: '8 min návrh',
    roi: '3× viac spracovaných dopytov',
    problem:
      'Obchodné oddelenie v Prešove dostávalo denne desiatky neštruktúrovaných dopytov, od kusovníkov v Exceli až po odfotené ručné zoznamy zo stavieb. Obchodníci trávili hodiny dohľadávaním ekvivalentných položiek v sklade a ručným skladaním cenových ponúk.',
    solution:
      'Prepojili sme firemnú dopytovú schránku so sémantickým katalógom 18 000 skladových položiek a systémom Kros Omega. AI asistent do 90 sekúnd od prijatia e-mailu navrhne presné skladové karty, zohľadní odberateľskú zľavu klienta a pripraví hotový koncept ponuky na schválenie obchodníkom.',
    results: [
      'Skrátenie priemernej doby odpovede zákazníkovi zo 4,5 hodiny na menej ako 15 minút',
      'Zvýšenie úspešnosti uzavretia zákazky o 22 % vďaka rýchlejšej reakcii než konkurencia',
      'Zachovanie 100 % kontroly obchodníka nad finálnou maržou pred odoslaním ponuky',
    ],
  },
  {
    id: 'CASE 03 · MICHALOVCE & SPIŠ',
    sector: 'Elektrotechnická a plastová výroba (190 zamestnancov)',
    title: 'Interný AI asistent pre kvalitu, ISO normy a tvorbu 8D reklamačných protokolov',
    beforeMetric: '55 min / reklamácia',
    afterMetric: '9 min / návrh 8D',
    roi: '100 % On-Premise bezpečnosť',
    problem:
      'Inžinieri kvality a majstri zmeny museli pri každej odchýlke vo výrobe prehľadávať stovky PDF pracovných návodov, FMEA tabuliek a starších 8D reportov v rôznych priečinkoch. Príprava podkladov pre zahraničného odberateľa trvala takmer hodinu na každý prípad.',
    solution:
      'Vytvorili sme izolovanú lokálnu znalostnú bázu nad celou technickou dokumentáciou závodu. Keď technik zadá kód chyby alebo názov dielu, systém okamžite vyhľadá príslušnú výrobnú smernicu, podobné historické reklamácie s overenou nápravou a predvyplní šablónu 8D reportu s presnými citáciami strán.',
    results: [
      'Okamžité odpovede s preklikom na presnú stranu PDF smernice priamo vo výrobnej hale',
      'Žiadne citlivé výkresy ani protokoly neopúšťajú internú sieť výrobného závodu',
      'Rýchlejšie zaškolenie nových operátorov a technikov kvality bez zaťažovania seniorov',
    ],
  },
];

export default function PripadyPage() {
  return (
    <SiteShell activePath="/pripady/">
      {/* Hero */}
      <section className="border-b border-[#d4d4cc]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-14 sm:pt-20 pb-10">
          <p className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e] mb-4">
            OVERENÉ NASADENIA · KOŠICE · PREŠOV · MICHALOVCE
          </p>
          <h1 className="max-w-4xl text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.04] text-[#141413]">
            Merateľné výsledky v <span className="text-[#585b4e]">slovenských prevádzkach</span>.
          </h1>
        </div>

        <div className="border-t border-[#d4d4cc]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p className="max-w-2xl text-base sm:text-lg text-[#5c5d56] leading-relaxed">
              Každý projekt meriame na reálne ušetrených hodinách denne a zníženej chybovosti v ERP. Pozrite si tri konkrétne príklady nasadenia z výrobných a obchodných firiem na východnom Slovensku.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/audit/" className="btn-lime">
                Chcem podobný výsledok vo firme
              </Link>
              <Link href="/postup/" className="btn-stone">
                Pozrieť 2D/3D animáciu →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#d4d4cc] pb-4">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
              Tri hĺbkové štúdie z výroby a logistiky
            </h2>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
              03 OVERENÉ IMPLEMENTÁCIE
            </span>
          </div>

          <div className="space-y-8">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="rounded-md border border-[#d4d4cc] bg-white overflow-hidden"
              >
                {/* Header bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4d4cc] bg-[#eaeae4] px-6 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-[#141413] px-2.5 py-1 font-mono-code text-xs font-medium text-[#87f700]">
                      {cs.id}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#141413]">
                      {cs.sector}
                    </span>
                  </div>
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[#141413]">
                    {cs.roi}
                  </span>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-8 p-6 sm:p-8 lg:border-r border-[#d4d4cc] space-y-6">
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                      {cs.title}
                    </h3>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <div className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
                          PÔVODNÝ STAV V PREVÁDZKE
                        </div>
                        <p className="text-sm text-[#5c5d56] leading-relaxed">{cs.problem}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="font-mono-code text-xs uppercase tracking-wider text-[#141413]">
                          NASADENÉ RIEŠENIE EASTFLOW
                        </div>
                        <p className="text-sm text-[#141413] leading-relaxed">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Metrics sidebar */}
                  <div className="lg:col-span-4 p-6 sm:p-8 bg-[#f4f4f0] flex flex-col justify-between gap-6">
                    <div className="grid grid-cols-2 gap-4 border-b border-[#d4d4cc] pb-6">
                      <div>
                        <div className="font-mono-code text-[11px] uppercase text-[#585b4e]">
                          PRED NASADENÍM
                        </div>
                        <div className="mt-1 text-2xl font-medium text-[#5c5d56]">
                          {cs.beforeMetric}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono-code text-[11px] uppercase text-[#141413]">
                          PO 14 DŇOCH
                        </div>
                        <div className="mt-1 text-2xl font-semibold text-[#141413] underline decoration-[#87f700] decoration-4">
                          {cs.afterMetric}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#585b4e]">
                        ZMERANÝ PRÍNOS:
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#141413]">
                        {cs.results.map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
