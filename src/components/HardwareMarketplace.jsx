import { useState } from 'react';
import { Check, Plus } from './icons';
import { hardwareProducts } from '../data/mockData';
import { currencyLabel, formatNum, formatPrice } from '../data/site';
import { NumberRoll } from './NumberRoll';
import { Img } from './Img';

const CATS = [...new Set(hardwareProducts.map((p) => p.category))];

/**
 * Device catalogue as an estimator: filter by kind, pick devices, and the total prints on a till receipt beside the grid.
 * No cart, no checkout: the receipt's action asks the team to put a kit together.
 */
export const HardwareMarketplace = ({ lang, t, picked, onTogglePick, onClearPicked, onOpenSpecs, onContact }) => {
  const e = t.equipment;
  const [cat, setCat] = useState(null);
  const chosen = hardwareProducts.filter((p) => picked.has(p.id));
  const shown = cat ? hardwareProducts.filter((p) => p.category === cat) : hardwareProducts;
  const sum = chosen.reduce((s, p) => s + p.price, 0);
  const name = (p) => p.title[lang] || p.title.uz;
  const askKit = () => onContact({ message: chosen.length ? e.kitMessageList.replace('{list}', chosen.map(name).join(', ')).replace('{sum}', formatPrice(sum, lang)) : e.kitMessage });

  return (
    <section id="equipment" className="panel">
      <div className="wrap">
        <header className="panel-head">
          <h2 className="t-h2">{e.title}</h2>
          <p className="t-lead">{e.lead}</p>
        </header>

        <div role="group" aria-label={e.title} className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {[null, ...CATS].map((c) => (
            <button key={c ?? 'all'} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="filter">{c ? e.cat[c] : e.all}</button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <ul className="cells">
            {shown.map((p) => {
              const on = picked.has(p.id);
              const title = name(p);
              return (
                <li key={p.id} className="cell" data-on={on || undefined}>
                  <button type="button" onClick={() => onOpenSpecs(p)} className="block text-left" title={e.details}>
                    <div className="m-2 overflow-hidden rounded-[14px] bg-white">
                      <Img name={p.image} kind="hardware" alt={title} sizes="(min-width: 1024px) 250px, (min-width: 640px) 30vw, 45vw" />
                    </div>
                    <div className="px-3 pt-1 sm:px-4">
                      <h3 className="line-clamp-2 min-h-[2.8em] text-[14px] font-semibold leading-snug">{title}</h3>
                      <p className="mt-0.5 text-[12px] leading-snug fg-2">{e.cat[p.category]}</p>
                    </div>
                  </button>
                  <div className="mt-auto flex flex-col items-start gap-3 px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
                    <p className="text-[16px] font-semibold"><span className="num whitespace-nowrap">{formatNum(p.price)}</span> <span className="text-[13px] font-normal fg-2">{currencyLabel(lang)}</span></p>
                    <button type="button" onClick={() => onTogglePick(p.id)} aria-pressed={on} className={`${on ? 'btn-primary' : 'btn-secondary'} btn-sm w-full !gap-1.5 !px-2`}>
                      {on ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Plus size={16} strokeWidth={2} aria-hidden="true" />}{on ? e.picked : e.pick}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* The running total, printed as a receipt: picked lines, a dashed rule, the sum */}
          <div className="lg:sticky lg:top-[92px]">
            <div className="receipt" aria-live="polite">
              <p className="text-center text-[17px] font-extrabold tracking-[-0.01em]">iDokon</p>
              <p className="t-small mt-1 text-center">{chosen.length ? `${e.estimate} · ${chosen.length} ${e.items}` : e.estimateNone}</p>
              {chosen.length > 0 && (
                <ul className="receipt-rule mt-4 pt-2">
                  {chosen.map((p) => (
                    <li key={p.id} className="receipt-row">
                      <span className="min-w-0 truncate">{name(p)}</span>
                      <span className="num shrink-0">{formatNum(p.price)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="receipt-rule mt-4 flex flex-wrap items-baseline justify-between gap-x-3 pt-4">
                <span className="font-semibold">{t.pricing.total}</span>
                <span className="flex items-baseline gap-1.5">
                  <NumberRoll value={sum} className="text-[30px] font-extrabold leading-tight tracking-[-0.02em]" />
                  <span className="text-[14px] fg-2">{currencyLabel(lang)}</span>
                </span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <button type="button" onClick={askKit} className="btn-primary w-full whitespace-normal text-center">{e.kitBtn}</button>
              {chosen.length > 0 && <button type="button" onClick={onClearPicked} className="btn-secondary w-full">{e.clear}</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
