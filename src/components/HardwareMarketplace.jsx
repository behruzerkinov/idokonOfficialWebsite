import { Check, Plus } from './icons';
import { hardwareProducts } from '../data/mockData';
import { currencyLabel, formatNum, formatPrice } from '../data/site';
import { NumberRoll } from './NumberRoll';
import { Img } from './Img';

/** Device catalogue as an estimator: pick devices and the total rolls to the new sum. No cart, no checkout. */
export const HardwareMarketplace = ({ lang, t, picked, onTogglePick, onClearPicked, onOpenSpecs, onContact }) => {
  const e = t.equipment;
  const chosen = hardwareProducts.filter((p) => picked.has(p.id));
  const sum = chosen.reduce((s, p) => s + p.price, 0);
  const name = (p) => p.title[lang] || p.title.uz;
  const askKit = () => onContact({ message: chosen.length ? e.kitMessageList.replace('{list}', chosen.map(name).join(', ')).replace('{sum}', formatPrice(sum, lang)) : e.kitMessage });

  return (
    <section id="equipment" className="section">
      <div className="wrap">
        <header className="head">
          <h2 className="t-h2">{e.title}</h2>
          <p className="t-lead">{e.lead}</p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <ul className="cells">
            {hardwareProducts.map((p) => {
              const on = picked.has(p.id);
              const title = name(p);
              return (
                <li key={p.id} className="cell" data-on={on || undefined}>
                  <button type="button" onClick={() => onOpenSpecs(p)} className="block text-left" title={e.details}>
                    <div className="m-2 overflow-hidden rounded-2xl bg-white">
                      <Img name={p.image} kind="hardware" alt={title} sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw" />
                    </div>
                    <div className="px-3 pt-1 sm:px-4">
                      <h3 className="line-clamp-2 min-h-[2.8em] text-[14px] font-semibold leading-snug">{title}</h3>
                      <p className="mt-0.5 text-[12px] leading-snug fg-2">{e.cat[p.category]}</p>
                    </div>
                  </button>
                  <div className="mt-auto flex flex-col items-start gap-3 px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
                    <p className="text-[16px]"><span className="num whitespace-nowrap">{formatNum(p.price)}</span> <span className="text-[13px] fg-2">{currencyLabel(lang)}</span></p>
                    <button type="button" onClick={() => onTogglePick(p.id)} aria-pressed={on} className={`${on ? 'btn-primary' : 'btn-secondary'} btn-sm w-full !gap-1.5 !px-2`}>
                      {on ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Plus size={16} strokeWidth={2} aria-hidden="true" />}{on ? e.picked : e.pick}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* The running total: a side panel that stays in view beside the grid on wide screens */}
          <div className="card flex flex-col gap-5 p-5 lg:sticky lg:top-[84px] lg:p-6" aria-live="polite">
            <div className="min-w-0">
              <p className="t-small">{chosen.length ? `${e.estimate} · ${chosen.length} ${e.items}` : e.estimateNone}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                <NumberRoll value={sum} className="text-[32px] font-semibold leading-tight tracking-[-0.02em]" />
                <span className="fg-2">{currencyLabel(lang)}</span>
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" onClick={askKit} className="btn-primary w-full whitespace-normal text-center">{e.kitBtn}</button>
              {chosen.length > 0 && <button type="button" onClick={onClearPicked} className="btn-secondary w-full">{e.clear}</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
