import { ArrowRight } from './icons';
import { BrandLogo, LOGOS } from './BrandLogo';

const COMPANIES = [['click', 'click', 'payments'], ['payme', 'payme', 'payments'], ['uzum', 'uzum', 'payments'], ['multikassa', 'mk', 'fiscal'], ['arca', 'ar', 'fiscal']];

/** Every company in its own cell (logo, kind, what it does); under them the three terms of moving over, and the way to ask about others. */
export const IntegrationMigration = ({ t, onOpenContact }) => {
  const i = t.integrations;
  return (
    <section id="integrations" className="panel">
      <div className="wrap">
        <header className="panel-head">
          <h2 className="t-h2">{i.title}</h2>
          <p className="t-lead">{i.lead}</p>
        </header>

        <ul className="logo-cells mt-12">
          {COMPANIES.map(([logo, desc, kind]) => (
            <li key={logo} data-brand={logo} className="tile flex flex-col p-5 sm:p-6">
              <span className="sr-only">{LOGOS[logo][0]}</span>
              <div className="flex h-12 items-center"><BrandLogo id={logo} className="h-7 w-auto max-w-[130px]" /></div>
              <p className="mt-6 text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>{i[kind]}</p>
              <p className="t-small mt-1">{i[desc]}</p>
            </li>
          ))}
        </ul>

        <div className="mt-3 grid gap-3 lg:grid-cols-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="tile p-6">
              <h3 className="text-[17px] font-bold">{i[`c${n}_title`]}</h3>
              <p className="t-small mt-1.5">{i[`c${n}_desc`]}</p>
            </div>
          ))}
          <button type="button" onClick={onOpenContact} className="tile stage-card group flex items-center justify-between gap-4 p-6 text-left">
            <span>
              <span className="block text-[17px] font-bold">{i.otherTitle}</span>
              <span className="t-small mt-1.5 block">{i.otherDesc}</span>
            </span>
            <ArrowRight size={20} strokeWidth={1.75} className="shrink-0 transition-transform duration-150 group-hover:translate-x-1" style={{ color: 'var(--accent)' }} />
          </button>
        </div>
      </div>
    </section>
  );
};
