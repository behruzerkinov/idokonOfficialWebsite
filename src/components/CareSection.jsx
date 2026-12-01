import { GraduationCap, Headset } from './icons';
import { SITE, formatPhone } from '../data/site';

/**
 * How it starts and who stays with you, in one panel: the three real steps as numbered tiles,
 * then training and the call centre (with its numbers) side by side.
 */
export const CareSection = ({ t, lang }) => {
  const c = t.care;
  const hours = SITE.supportHours?.[lang];
  return (
    <section id="support" className="panel">
      <div className="wrap">
        <header className="panel-head">
          <h2 className="t-h2">{c.title}</h2>
          <p className="t-lead">{c.lead}</p>
        </header>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="t-h3">{t.how.title}</h3>
          <p className="fg-2">{t.how.lead}</p>
        </div>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="tile flex flex-col gap-8 p-6 sm:p-7">
              <span className="step-num num" aria-hidden="true">{n}</span>
              <div>
                <h4 className="text-[19px] font-bold leading-snug">{t.how[`s${n}_title`]}</h4>
                <p className="mt-2 fg-2">{t.how[`s${n}_desc`]}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="tile p-6 sm:p-7">
            <GraduationCap size={24} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
            <h3 className="t-h3 mt-5">{c.training.title}</h3>
            <p className="mt-2 max-w-[48ch] fg-2">{c.training.desc}</p>
          </div>
          <div className="tile stage-card p-6 sm:p-7">
            <Headset size={24} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
            <h3 className="t-h3 mt-5">{c.support.title}</h3>
            <p className="mt-2 max-w-[48ch] fg-2">{c.support.desc}</p>
            {hours && <p className="t-small mt-3">{c.support.hours}: {hours}</p>}
            <p className="mt-4 flex flex-wrap gap-2">
              {SITE.phones.map((p) => <a key={p} href={`tel:${p}`} className="btn-secondary btn-sm num">{formatPhone(p)}</a>)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
