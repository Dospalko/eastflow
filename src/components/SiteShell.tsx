import type { ReactNode } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Domov' },
  { href: '/sluzby/', label: 'Služby' },
  { href: '/postup/', label: 'Postup & Animácia' },
  { href: '/pripady/', label: 'Prípadové štúdie' },
  { href: '/audit/', label: 'Audit' },
];

export function SiteShell({
  children,
  activePath = '/',
}: {
  children: ReactNode;
  activePath?: string;
}) {
  return (
    <>
      <a className="skip-link" href="#top">
        Preskočiť na obsah
      </a>

      {/* Top Black Announcement Ribbon */}
      <div className="bg-[#0d0d0d] text-white text-xs py-2.5 px-4 text-center border-b border-white/10">
        <span className="text-white/85">
          Košice · Prešov · Východné Slovensko: 14-dňový pilotný projekt priamo vo vašej prevádzke.
        </span>{' '}
        <Link href="/audit/" className="text-[#87f700] font-medium hover:underline ml-1.5">
          Objednať audit →
        </Link>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#d4d4cc] bg-[#f4f4f0]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#141413]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="11" height="11" rx="2.5" fill="none" stroke="#141413" strokeWidth="2.2" />
                <rect x="10" y="10" width="11" height="11" rx="2.5" fill="none" stroke="#141413" strokeWidth="2.2" />
              </svg>
              <span>eastflow</span>
            </Link>

            <nav
              className="hidden md:flex items-center gap-6 text-sm text-[#141413]/80"
              aria-label="Hlavná navigácia"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activePath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`transition-colors py-1 ${
                      isActive
                        ? 'text-[#141413] font-medium underline decoration-[#87f700] decoration-2 underline-offset-8'
                        : 'hover:text-[#141413]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/postup/"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#eaeae4] px-3.5 py-2 text-xs font-medium text-[#141413] hover:bg-[#dfdfd8] transition-colors"
            >
              Príbeh nasadenia
            </Link>
            <Link
              href="/audit/"
              className="inline-flex items-center justify-center rounded-md bg-[#87f700] px-4 py-2 text-xs font-medium text-[#141413] hover:bg-[#7ae000] transition-colors"
            >
              Objednať audit
            </Link>
          </div>
        </div>

        {/* Mobile Secondary Sub-nav */}
        <nav
          className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-[#d4d4cc] px-5 py-2 text-xs text-[#141413]/80"
          aria-label="Mobilná navigácia"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap py-0.5 ${
                  isActive ? 'text-[#141413] font-medium underline decoration-[#87f700] decoration-2' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main id="top">{children}</main>

      {/* Matte Charcoal Footer (like momentic.ai) */}
      <footer id="contact" className="bg-[#161615] text-white">
        <div className="mx-auto max-w-[1440px] grid md:grid-cols-12 border-b border-white/10">
          <div className="md:col-span-4 p-6 sm:p-10 md:border-r border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#87f700]">
                KOŠICE · PREŠOV · SPIŠ · ZEMPLÍN
              </span>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                Inžiniersky tím pre nasadenie AI automatizácie do výrobných, logistických a obchodných firiem.
              </p>
            </div>
          </div>
          <div className="md:col-span-8 p-6 sm:p-10 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <div className="font-mono-code text-xs uppercase tracking-wider text-white/50">
                Stránky
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li>
                  <Link href="/" className="hover:text-[#87f700]">
                    Domov &amp; 3D model
                  </Link>
                </li>
                <li>
                  <Link href="/sluzby/" className="hover:text-[#87f700]">
                    Služby a moduly
                  </Link>
                </li>
                <li>
                  <Link href="/postup/" className="hover:text-[#87f700]">
                    Postup &amp; 2D animácia
                  </Link>
                </li>
                <li>
                  <Link href="/pripady/" className="hover:text-[#87f700]">
                    Prípadové štúdie
                  </Link>
                </li>
                <li>
                  <Link href="/audit/" className="hover:text-[#87f700]">
                    Objednať audit
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <div className="font-mono-code text-xs uppercase tracking-wider text-white/50">
                Právne
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li>
                  <Link href="/privacy/" className="hover:text-[#87f700]">
                    Ochrana údajov
                  </Link>
                </li>
                <li>
                  <Link href="/terms/" className="hover:text-[#87f700]">
                    Podmienky spolupráce
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <div className="font-mono-code text-xs uppercase tracking-wider text-white/50">
                Kontakt
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li>Hlavná 104, Košice</li>
                <li>Prešov · Poprad · Michalovce</li>
                <li>
                  <a href="mailto:ahoj@eastflow.example" className="hover:text-[#87f700]">
                    ahoj@eastflow.sk
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] grid md:grid-cols-12">
          <div className="md:col-span-4 p-6 sm:p-10 md:border-r border-white/10 flex items-end">
            <span className="font-mono-code text-xs uppercase tracking-wider text-white/50">
              &copy; 2026 EASTFLOW AI S.R.O.
            </span>
          </div>
          <div className="md:col-span-8 p-6 sm:p-10 space-y-6">
            <p className="text-sm text-white/55">
              Implementácia AI pre firmy na východnom Slovensku
            </p>
            <div className="flex items-center gap-4 text-white">
              <svg width="56" height="56" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
                <rect x="3" y="3" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="10" y="10" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-5xl sm:text-7xl lg:text-[84px] font-medium tracking-[-0.04em] leading-none">
                eastflow
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
