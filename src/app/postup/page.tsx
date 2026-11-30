import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';
import { AnimateStoryCanvas } from '@/components/AnimateStoryCanvas';
import { Process3DScene } from '@/components/Process3DScene';

export const metadata: Metadata = {
  title: 'Postup implementácie a 2D/3D animácia | EastFlow AI',
  description:
    'Pozrite si krok za krokom, ako EastFlow AI za 14 dní premení ručné prepisovanie dokladov na automatizovanú linku v 2D a 3D animácii.',
  alternates: {
    canonical: '/postup/',
  },
  openGraph: {
    title: 'Postup implementácie a 2D/3D animácia | EastFlow AI',
    description:
      'Interaktívny 4-krokový príbeh nasadenia AI automatizácie do výrobných a obchodných firiem na východnom Slovensku.',
    url: '/postup/',
    type: 'website',
    images: [
      {
        url: '/share.jpg',
        width: 1440,
        height: 900,
        alt: 'EastFlow AI: Postup implementácie a 2D/3D animácia',
      },
    ],
  },
};

const DAY_SCHEDULE = [
  {
    days: 'DNI 01 - 03',
    title: 'Príchod do prevádzky a zber reálnych dokladov',
    description:
      'Náš vývojár príde priamo do vašej firmy v Košiciach alebo Prešove. Sadne si k pracovníkom skladu, nákupu či odbytu, zaznamená presný sled kliknutí a vyberie 50 až 100 reálnych historických PDF dokladov a e-mailov, na ktorých budeme merať presnosť.',
    artifact: 'Výstup: Mapa úzkych miest + testovacia sada dokladov',
  },
  {
    days: 'DNI 04 - 07',
    title: 'Tréning extrakčnej linky a kontrolných pravidiel',
    description:
      'Zostavíme AI pipeline, ktorá z neštruktúrovaných PDF dodacích listov, faktúr a dopytov vyťahuje tabuľkové položky, šarže, ceny a kódy produktov. Pridáme deterministické kontroly proti vášmu číselníku skladových kariet a registru IČO.',
    artifact: 'Výstup: Meraná presnosť > 99 % na vašich historických dátach',
  },
  {
    days: 'DNI 08 - 11',
    title: 'Napojenie na Pohodu, Kros, SAP alebo firemné CRM',
    description:
      'Prepojíme extrakčnú linku s vaším ERP systémom cez zabezpečené API alebo XML rozhranie. Pred samotným zápisom do databázy vytvoríme čistú schvaľovaciu obrazovku, kde zodpovedný pracovník vidí pôvodné PDF vedľa pripravených polí.',
    artifact: 'Výstup: Funkčný ERP konektor v testovacom prostredí',
  },
  {
    days: 'DNI 12 - 14',
    title: 'Spustenie na vašom serveri a praktický workshop',
    description:
      'Riešenie prepneme do ostrej prevádzky na vašom vlastnom serveri (On-Premise) alebo v izolovanom EÚ cloude. Zaškolíme váš tím priamo pri ich počítačoch a odovzdáme kompletnú technickú dokumentáciu aj auditný log.',
    artifact: 'Výstup: Ostrá prevádzka · Úspora 6 hodín denne na 25 minút kontroly',
  },
];

export default function PostupPage() {
  return (
    <SiteShell activePath="/postup/">
      {/* Hero */}
      <section className="border-b border-[#d4d4cc]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-14 sm:pt-20 pb-10">
          <p className="font-mono-code text-xs uppercase tracking-wider text-[#7a7d6e] mb-4">
            HARMONOGRAM 14 DNÍ · PROCEDURÁLNA 2D &amp; 3D VIZUALIZÁCIA
          </p>
          <h1 className="max-w-4xl text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.04] text-[#141413]">
            Od kopy papierov po <span className="text-[#7a7d6e]">schválený zápis v ERP</span> za 14 dní.
          </h1>
        </div>

        <div className="border-t border-[#d4d4cc]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p className="max-w-2xl text-base sm:text-lg text-[#5c5d56] leading-relaxed">
              Pozrite si v našej procedurálnej izometrickej animácii (postavenej na deterministickom 2D canvas engine <code className="font-mono-code text-xs bg-[#eaeae4] px-1.5 py-0.5 rounded">cth9191/animate</code>), ako krok za krokom meníme 6 hodín ručného prepisovania na 25 minút kontroly.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/audit/" className="btn-lime">
                Rezervovať termín auditu
              </Link>
              <Link href="/pripady/" className="btn-stone">
                Prípadové štúdie z praxe →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Procedural 2D Story Animation (cth9191/animate) */}
      <section className="border-b border-[#d4d4cc] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#7a7d6e]">
                INTERAKTÍVNY PRÍBEH · 4 SCÉNY (0.0S - 16.0S)
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
                Procedurálna 2D animácia transformácie procesu
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5c5d56]">
              Kliknite na jednotlivé fázy vpravo (Beat 01 až 04) alebo zapnite syntetizovaný zvukový sprievod.
            </p>
          </div>

          <AnimateStoryCanvas />
        </div>
      </section>

      {/* Day-by-Day Engineering Breakdown */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20 bg-[#eaeae4]/40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#7a7d6e]">
              INŽINIERSKY PLÁN
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
              Presný harmonogram 14-dňového pilota
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {DAY_SCHEDULE.map((item) => (
              <article
                key={item.days}
                className="rounded-md border border-[#d4d4cc] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded bg-[#141413] px-2.5 py-1 font-mono-code text-xs font-medium text-[#87f700]">
                    {item.days}
                  </span>
                  <h3 className="text-xl font-medium text-[#141413]">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#5c5d56] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="border-t border-[#d4d4cc] pt-4 font-mono-code text-xs text-[#141413]">
                  {item.artifact}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Architectural Blueprint Workbench (Nyxera0x/blueprint) */}
      <section className="border-b border-[#d4d4cc] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#7a7d6e]">
                3D ARCHITEKTONICKÝ MODEL · 184 KONŠTRUKČNÝCH DIELOV
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141413]">
                3D simulácia dátového toku vo výrobnej hale
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5c5d56]">
              Prepínajte medzi 4 prevádzkovými scenármi v ľavom stĺpci a sledujte živú 3D stavbu prevádzky.
            </p>
          </div>

          <Process3DScene />
        </div>
      </section>
    </SiteShell>
  );
}
