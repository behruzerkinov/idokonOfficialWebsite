import { useState } from 'react';
import { SITE } from '../data/site';
import { Img } from './Img';

const STEPS = ['catalog', 'cart', 'payment'];
const PLATFORMS = [['ios', 'iOS'], ['android', 'Android']];
const SIZES = '(min-width: 1200px) 260px, (min-width: 900px) 22vw, 56vw';

/**
 * The phone app: one sale in three real screens, side by side (a swipeable row on phones).
 * Both platforms are mounted in the same cell and load lazily together, so switching iOS / Android is an instant cross-fade.
 */
export const MobileAppSection = ({ t }) => {
  const m = t.mobileApp;
  const [os, setOs] = useState('ios');
  const stores = [[SITE.appStore, m.appStore], [SITE.googlePlay, m.googlePlay]].filter(([url]) => url);

  return (
    <section id="mobile-app" className="panel film stage-card" aria-labelledby="mobile-app-title">
      <div className="wrap">
        <header className="panel-head">
          <h2 id="mobile-app-title" className="t-h2">{m.title}</h2>
          <div>
            <p className="t-lead">{m.lead}</p>
            {stores.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {stores.map(([url, name]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="btn-secondary">{name}</a>)}
              </div>
            )}
          </div>
        </header>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
          <p className="text-[15px] font-semibold">{m.stepsLabel}</p>
          <div role="group" aria-label={m.platform} className="segmented">
            {PLATFORMS.map(([id, name]) => (
              <button key={id} type="button" aria-pressed={os === id} onClick={() => setOs(id)} className="seg min-w-[88px]">{name}</button>
            ))}
          </div>
        </div>

        <ol className="sale mt-6">
          {STEPS.map((s, n) => (
            <li key={s} style={{ '--i': n }}>
              <div className="sale-shot">
                {PLATFORMS.map(([id, name]) => (
                  <div key={id} data-os={id} data-off={os === id ? undefined : ''} aria-hidden={os !== id}>
                    <Img name={`${id}-${s}`} kind={id} alt={os === id ? `${name}: ${m.steps[s].title}` : ''} sizes={SIZES} />
                  </div>
                ))}
              </div>
              <h3 className="mt-5 flex items-center gap-3 text-[19px] font-bold"><span className="sale-num" aria-hidden="true">{n + 1}</span>{m.steps[s].title}</h3>
              <p className="mt-2 text-[15px] leading-normal fg-2">{m.steps[s].desc}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-12 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="tile p-6">
              <h3 className="font-bold">{m[`f${n}_title`]}</h3>
              <p className="mt-1.5 text-[15px] fg-2">{m[`f${n}_desc`]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] fg-2">{m.compatible}</p>
      </div>
    </section>
  );
};
