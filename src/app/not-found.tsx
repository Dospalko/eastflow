import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-[#f4f4f0] text-[#141413]">
      <div className="border-b border-[#d4d4cc] px-6 py-5">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <span>eastflow</span>
          </Link>
          <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
            CHYBA 404 · STRÁNKA NENÁJDENÁ
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] w-full px-6 py-24 space-y-6">
        <p className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
          STAV · MIMO PÔDORYSU
        </p>
        <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.035em]">
          Táto cesta v procese <span className="text-[#585b4e]">neexistuje.</span>
        </h1>
        <p className="max-w-md text-[#5c5d56]">
          Skontrolujte adresu alebo sa vráťte na hlavný prehľad automatizácií EastFlow AI.
        </p>
        <div className="pt-2">
          <Link href="/" className="btn-lime">
            Späť na hlavnú stránku →
          </Link>
        </div>
      </div>

      <div className="border-t border-[#d4d4cc] px-6 py-5 font-mono-code text-xs text-[#585b4e]">
        <div className="mx-auto max-w-[1440px]">KOŠICE · PREŠOV · EASTFLOW AI</div>
      </div>
    </main>
  );
}
