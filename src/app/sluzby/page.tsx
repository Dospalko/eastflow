import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Služby a AI moduly pre firmy | EastFlow AI',
  description:
    'Inžinierske služby EastFlow AI pre firmy v Košiciach a Prešove: audit procesov, vyťažovanie dokladov do ERP a On-Premise nasadenie.',
  alternates: {
    canonical: '/sluzby/',
  },
  openGraph: {
    title: 'Služby a AI moduly pre firmy | EastFlow AI',
    description:
      'Od 5-dňového auditu v prevádzke po 14-dňový pilotný projekt napojený na Pohodu, Kros, SAP alebo CRM.',
    url: '/sluzby/',
    type: 'website',
    images: [
      {
        url: '/share.jpg',
        width: 1440,
        height: 900,
        alt: 'EastFlow AI: Služby a AI moduly pre firmy',
      },
    ],
  },
};

const SERVICE_MODULES = [
  {
    code: 'MODUL 01',
    title: 'Inžiniersky audit procesov priamo v prevádzke',
    timeline: '3 až 5 pracovných dní',
    target: 'Sklad, odbyt, nákup, fakturácia, kontrola kvality',
    summary:
      'Namiesto všeobecných prezentácií prídeme osobne do vašej firmy v Košiciach, Prešove alebo okolí. Sedíme priamo so skladníkmi, referentmi a účtovníkmi, sledujeme reálne obrazovky a meriame, koľko minút denne trvá ručný prepis každého dokladu.',
    deliverables: [
      'Presná mapa dátových tokov medzi e-mailom, PDF prílohami, tabuľkami a ERP systémom',
      'Výpočet návratnosti (ROI) v hodinách ušetrených za mesiac pre tri najväčšie úzke miesta',
      'Technický návrh architektúry s jasnou pevnou cenou za 14-dňovú pilotnú implementáciu',
    ],
  },
  {
    code: 'MODUL 02',
    title: 'Automatické vyťažovanie dokladov a zákazníckych dopytov do ERP',
    timeline: '10 až 14 pracovných dní',
    target: 'Pohoda, Kros Omega, SAP Business One, Helios, Money S4/S5',
    summary:
      'Nasadzujeme špecializované jazykové a vizuálne modely, ktoré čítajú prichádzajúce dodacie listy, faktúry, cenové dopyty a technické špecifikácie. Každý vyťažený doklad prechádza deterministickou kontrolou IČO, DIČ, katalógových čísel a medzisúčtov.',
    deliverables: [
      'Automatické párovanie položiek z PDF dodacích listov na vaše interné skladové karty',
      'Prehľadné schvaľovacie rozhranie (Human-in-the-Loop), kde pracovník potvrdí doklad jedným klikom',
      'Priamy obojsmerný konektor do vášho ERP alebo CRM cez oficiálne XML/REST API rozhranie',
    ],
  },
  {
    code: 'MODUL 03',
    title: 'Interný technický asistent nad firemnými smernicami a výkresmi',
    timeline: '14 pracovných dní',
    target: 'Výroba, technológia, servis, ISO a 8D reklamácie',
    summary:
      'Vytvoríme privátny vyhľadávací a odpovedací systém nad vašimi internými PDF normami, technologickými postupmi, zmluvami a historickými reklamáciami. Systém odpovedá výlučne na základe vašich dokumentov a ku každej vete pripája presný odkaz na stranu a súbor.',
    deliverables: [
      'Indexácia tisícok interných PDF dokumentov, tabuliek a pracovných návodov bez úniku dát mimo firmu',
      'Okamžité dohľadanie parametrov pre cenotvorbu, kontrolu kvality alebo zaškolenie nového zamestnanca',
      'Prístupové práva rozdelené podľa oddelení, aby citlivé obchodné dokumenty videli len oprávnené roly',
    ],
  },
  {
    code: 'MODUL 04',
    title: 'On-Premise nasadenie, kybernetická bezpečnosť a školenie tímu',
    timeline: 'Súčasť každého nasadenia + dlhodobé SLA',
    target: 'Vlastný firemný server alebo izolovaný EÚ cloud (Frankfurt / Viedeň)',
    summary:
      'Pre výrobné a subdodávateľské firmy podliehajúce prísnym odberateľským auditom a smernici NIS2 nasadzujeme celú AI infraštruktúru priamo na váš lokálny server alebo do vyhradeného európskeho cloudu so šifrovaním a kompletným auditným záznamom.',
    deliverables: [
      'Inštalácia bez odosielania citlivých výrobných či obchodných dát na trénovanie verejných modelov',
      'Praktický workshop priamo vo vašej firme, kde váš tím naučíme systém denne používať a kontrolovať',
      'Garantovaná technická podpora a priebežné doladenie pri zmene formátov dokladov vašich dodávateľov',
    ],
  },
];

export default function SluzbyPage() {
  return (
    <SiteShell activePath="/sluzby/">
      {/* Hero */}
      <section className="border-b border-[#d4d4cc]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-14 sm:pt-20 pb-10">
          <p className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e] mb-4">
            SLUŽBY A INŽINIERSKE MODULY · KOŠICE · PREŠOV
          </p>
          <h1 className="max-w-4xl text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.04] text-[#141413]">
            AI automatizácia navrhnutá pre <span className="text-[#585b4e]">reálnu prevádzku</span> a vaše ERP.
          </h1>
        </div>

        <div className="border-t border-[#d4d4cc]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p className="max-w-2xl text-base sm:text-lg text-[#5c5d56] leading-relaxed">
              Nepredávame krabicový softvér, ktorý ostane ležať nepoužitý. Každý modul prispôsobujeme vašim skladovým kartám, dodávateľským zostavám a schvaľovacím pravidlám s merateľnou úsporou času už po 14 dňoch.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/audit/" className="btn-lime">
                Objednať 30-minútový audit
              </Link>
              <Link href="/postup/" className="btn-stone">
                Pozrieť 14-dňový postup →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Detailed Service Modules */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#d4d4cc]">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
              Štyri moduly od mapovania po produkčnú linku
            </h2>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
              04 ŠPECIALIZOVANÉ CELKY
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {SERVICE_MODULES.map((mod) => (
              <article
                key={mod.code}
                className="rounded-md border border-[#d4d4cc] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4d4cc] pb-3">
                    <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#141413]">
                      {mod.code}
                    </span>
                    <span className="rounded bg-[#eaeae4] px-2.5 py-1 font-mono-code text-[11px] text-[#141413]">
                      Trvanie: {mod.timeline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#141413] leading-snug">
                    {mod.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5c5d56] leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#d4d4cc] pt-4">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#585b4e]">
                    KĽÚČOVÉ VÝSTUPY PRE VAŠU FIRMU:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#141413]">
                    {mod.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 font-mono-code text-[11px] text-[#5c5d56]">
                    Cieľové systémy: <strong className="text-[#141413] font-medium">{mod.target}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Packages Table */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20 bg-[#eaeae4]/45">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
              TRANSPARENTNÝ MODEL SPOLUPRÁCE
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
              Porovnanie fáz nasadenia
            </h2>
            <p className="text-sm sm:text-base text-[#5c5d56] leading-relaxed">
              Začíname malým a merateľným krokom. Až keď v praxi uvidíte fungujúci pilot na vašich reálnych dokladoch, rozhodnete sa pre rozšírenie na ďalšie oddelenia.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-md border border-[#d4d4cc] bg-[#f4f4f0] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
                  FÁZA 01 · VSTUP
                </span>
                <h3 className="text-xl font-medium text-[#141413]">Technický audit v prevádzke</h3>
                <p className="text-sm text-[#5c5d56] leading-relaxed">
                  Osobné zmapovanie procesov u vás vo firme, zber vzorových dokladov a presný výpočet úspory hodín.
                </p>
              </div>
              <div className="border-t border-[#d4d4cc] pt-4 space-y-2 text-xs font-mono-code text-[#141413]">
                <div>TRVANIE: 3 AŽ 5 DNÍ</div>
                <div>VÝSTUP: ARCHITEKTÚRA &amp; KALKULÁCIA ROI</div>
              </div>
            </div>

            <div className="rounded-md border-2 border-[#141413] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[#141413]">
                    FÁZA 02 · NAJČASTEJŠIA VOĽBA
                  </span>
                  <span className="rounded bg-[#87f700] px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase text-[#141413]">
                    14 DNÍ
                  </span>
                </div>
                <h3 className="text-xl font-medium text-[#141413]">Pilotný produkčný proces</h3>
                <p className="text-sm text-[#5c5d56] leading-relaxed">
                  Kompletné nasadenie jedného vybraného toku (napr. dodacie listy do Pohody alebo dopyty do CRM) vrátane zaškolenia ľudí.
                </p>
              </div>
              <div className="border-t border-[#d4d4cc] pt-4 space-y-2 text-xs font-mono-code text-[#141413]">
                <div>TRVANIE: 14 PRACOVNÝCH DNÍ</div>
                <div>VÝSTUP: FUNKČNÁ LINKA S KONTROLOU ČLOVEKOM</div>
              </div>
            </div>

            <div className="rounded-md border border-[#d4d4cc] bg-[#f4f4f0] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
                  FÁZA 03 · ROZŠÍRENIE
                </span>
                <h3 className="text-xl font-medium text-[#141413]">Plná prevádzka a SLA podpora</h3>
                <p className="text-sm text-[#5c5d56] leading-relaxed">
                  Rozšírenie automatizácie na ďalšie oddelenia, priebežný monitoring presnosti a garantovaná odozva vývojára.
                </p>
              </div>
              <div className="border-t border-[#d4d4cc] pt-4 space-y-2 text-xs font-mono-code text-[#141413]">
                <div>TRVANIE: DLHODOBÉ PARTNERSTVO</div>
                <div>VÝSTUP: ON-PREMISE SPRÁVA &amp; NOVÉ KONEKTORY</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
