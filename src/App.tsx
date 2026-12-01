import { useState } from 'react';
import { products } from './data';
import type { Product } from './types';
import { ProductModal } from './components/ProductModal';
import brandLogo from './assets/images/team-zono-brand.webp';
import ringPhoto from './assets/images/team-zono-ring.webp';

const series = ['TEAM ZONO', 'GOAT apparel', 'notorious qupid'] as const;
const instagram = 'https://www.instagram.com/mma_zono/';

export default function App() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="storefront min-h-screen text-zinc-100">
      <header className="store-header border-b border-blue-300/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-display text-lg font-bold tracking-wider text-stone-200">TEAM ZONO</a>
          <a className="rounded-full border border-blue-300/25 bg-blue-300/5 px-4 py-2 text-sm font-semibold transition-colors hover:border-blue-200 hover:bg-blue-300/10" href={instagram}>@mma_zono</a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5">
        <section id="top" className="brand-hero border-b border-blue-300/15 py-10 text-center sm:py-14">
          <h1 className="mx-auto max-w-4xl">
            <img src={brandLogo} alt="TEAM ZONO APPAREL" width="1774" height="887" fetchPriority="high" className="brand-logo block h-auto w-full" />
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-base">応援TシャツやGOATのオリジナルウェア。商品詳細の購入ボタンから、Squareでお支払いいただけます。サイズ・カラーと最新の在庫は、決済画面でご確認ください。</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">送料は全国一律330円（1注文あたり）。近隣での手渡しも可能です。ご希望の方は、購入前にInstagramのDMで場所・日時をご相談ください。</p>
          <nav aria-label="コレクション" className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3">
            {series.map((name, index) => <a key={name} className="rounded-full border border-blue-200/20 bg-slate-900/60 px-4 py-2.5 text-sm transition-colors hover:border-purple-300/60 hover:bg-purple-300/10" href={`#collection-${index}`}>{name}</a>)}
          </nav>
        </section>
        {series.map((name, index) => (
          <section key={name} id={`collection-${index}`} className="scroll-mt-4 border-b border-blue-300/15 py-9 sm:py-14">
            <h2 className="mb-5 font-display text-3xl font-bold uppercase tracking-tight text-stone-200">{name}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {products.filter(product => product.series === name).map(product => {
                const sizes = product.isSoldOut ? [] : product.sizes.filter(size => !product.soldOutSizes?.includes(size));
                return (
                  <button key={product.id} type="button" onClick={() => setSelected(product)} className="product-tile group flex h-full flex-col overflow-hidden rounded-xl border border-blue-200/15 bg-slate-950/85 text-left transition-colors hover:border-purple-300/60 focus-visible:outline-2 focus-visible:outline-blue-300">
                    <img src={product.imageUrl} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true; }} className="aspect-square w-full bg-zinc-950 object-cover" />
                    <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
                      <span className="text-sm font-bold leading-snug sm:text-base">{product.name}</span>
                      <span className="mt-auto font-semibold">¥{product.price.toLocaleString('ja-JP')}</span>
                      {product.madeToOrder && <span className="w-fit rounded-full border border-blue-300/30 bg-blue-300/10 px-2.5 py-1 text-sm text-blue-100">受注生産</span>}
                      {product.colors && product.colors.length > 0 && <span className="text-sm text-zinc-300">全{product.colors.length}色</span>}
                      <span className="text-sm text-zinc-300">{sizes.length ? sizes.join(' / ') : '売り切れ'}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
        <section id="about-team-zono" aria-labelledby="brand-story-title" className="scroll-mt-6 border-b border-blue-300/15 py-12 sm:py-16">
          <div className="mx-auto grid max-w-5xl items-center gap-7 sm:gap-10 md:grid-cols-2 lg:gap-14">
            <img
              src={ringPhoto}
              alt="リングでグローブを着けた拳を掲げる前薗 渓"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-lg border border-white/10"
            />
            <div className="max-w-md">
              <p className="mb-3 font-display text-xs font-medium tracking-[0.22em] text-slate-400">ABOUT</p>
              <h2 id="brand-story-title" className="text-xl font-semibold tracking-wide text-stone-200 sm:text-2xl">TEAM ZONOについて</h2>
              <p className="mt-5 text-base leading-loose text-slate-300">プロ総合格闘家・前薗 渓のオリジナルアパレル。リングで着用した応援Tシャツや、日常に取り入れやすいウェアを展開しています。</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-slate-300">
        <span>TEAM ZONO APPAREL</span>
        <a className="underline underline-offset-4" href={instagram}>Instagramで問い合わせる</a>
      </footer>
      <ProductModal product={selected} isOpen={selected !== null} onClose={() => setSelected(null)} />
    </div>
  );
}
