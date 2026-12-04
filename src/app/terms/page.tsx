import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Podmienky spolupráce | EastFlow AI',
  description: 'Zmluvné podmienky auditu firemných procesov a 14-dňového pilotného nasadenia AI.',
  alternates: {
    canonical: '/terms/',
  },
  openGraph: {
    title: 'Podmienky spolupráce | EastFlow AI',
    description: 'Zmluvné podmienky auditu firemných procesov a 14-dňového pilotného nasadenia AI.',
    url: '/terms/',
    images: [{ url: '/share.jpg', width: 1440, height: 900, alt: 'EastFlow AI' }],
  },
};

export default function TermsPage() {
  return (
    <SiteShell activePath="/terms/">
      <div className="mx-auto max-w-3xl px-6 py-20 space-y-8">
        <div className="space-y-2">
          <p className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
            PRÁVNE INFORMÁCIE · EASTFLOW AI
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#141413]">
            Podmienky spolupráce a implementácie
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">1. Úvodný audit procesov</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Každá spolupráca začína 30-minútovým úvodným hovorom a následným 5-dňovým auditom priamo vo vašej firme v Košiciach, Prešove alebo okolí. Výstupom auditu je písomná mapa procesov, vyčíslenie očakávanej úspory hodín a záväzná špecifikácia pilotného nasadenia.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">2. Pevný rozsah 14-dňového pilota</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Pilotný projekt má vopred dohodnutú pevnú cenu, termín dodania do 14 dní a merateľné akceptačné kritériá (napríklad presnosť párovania skladových kariet v systéme Pohoda alebo Kros nad 95 % s povinným schválením človekom pri odchýlke). Žiadne práce nad rámec sa neúčtujú bez predchádzajúceho písomného odsúhlasenia.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">3. Odovzdanie, vlastníctvo a podpora</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Po úspešnom nasadení a uhradení dohodnutej ceny získava zákazník plné práva na používanie nasadených konektorov, konfigurácií a dokumentácie vrátane praktického zaškolenia zamestnancov. Následnú údržbu a rozširovanie riešenia poskytujeme na základe voliteľnej servisnej zmluvy (SLA).
          </p>
        </section>

        <div className="pt-2">
          <Link href="/" className="btn-stone">
            ← Späť na EastFlow AI
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
