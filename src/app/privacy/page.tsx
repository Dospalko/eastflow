import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Ochrana údajov | EastFlow AI',
  description: 'Zásady ochrany osobných a firemných údajov pri audite procesov a implementácii AI.',
  alternates: {
    canonical: '/privacy/',
  },
  openGraph: {
    title: 'Ochrana údajov | EastFlow AI',
    description: 'Zásady ochrany osobných a firemných údajov pri audite procesov a implementácii AI.',
    url: '/privacy/',
    images: [{ url: '/share.jpg', width: 1440, height: 900, alt: 'EastFlow AI' }],
  },
};

export default function PrivacyPage() {
  return (
    <SiteShell activePath="/privacy/">
      <div className="mx-auto max-w-3xl px-6 py-20 space-y-8">
        <div className="space-y-2">
          <p className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
            PRÁVNE INFORMÁCIE · EASTFLOW AI
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#141413]">
            Ochrana osobných a firemných údajov
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">1. Rozsah spracúvaných údajov</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Údaje odoslané cez kontaktný formulár na audit procesov (meno, pracovný e-mail, názov spoločnosti a stručný popis procesu) používame výhradne na účel spätného kontaktovania, dohodnutia úvodného 30-minútového stretnutia a prípravy technického návrhu automatizácie. Údaje neposkytujeme žiadnym tretím stranám na marketingové účely.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">2. Spracovanie firemných dokladov a NDA</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Pred každým 5-dňovým auditom v prevádzke a 14-dňovým pilotným nasadením uzatvárame štandardnú dohodu o mlčanlivosti (NDA). Vzorky dodacích listov, faktúr, interných smerníc a ERP záznamov ostávajú počas celého nasadenia výhradne na vašom internom serveri (On-Premise) alebo vo vyhradenom európskom prostredí a nikdy sa nepoužívajú na trénovanie verejných jazykových modelov.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium text-[#141413]">3. Práva dotknutých osôb a výmaz</h2>
          <p className="text-[#5c5d56] leading-relaxed">
            Kedykoľvek môžete požiadať o prístup k údajom, opravu alebo okamžité vymazanie vašej komunikácie a testovacích dát e-mailom na adrese ahoj@eastflow.sk. Na požiadavky odpovedáme najneskôr do dvoch pracovných dní.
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
