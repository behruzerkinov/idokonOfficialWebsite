import { Phone, Plus } from './icons';
import { SITE, formatPhone } from '../data/site';

/** Native exclusive accordion (<details name>); questions the page can't answer go to the call centre. */
export const FaqAccordion = ({ t }) => (
  <section id="faq" className="panel">
    <div className="wrap">
      <h2 className="t-h2">{t.faq.title}</h2>
      <p className="t-lead mt-4 max-w-[52ch]">{t.faq.lead}</p>
      <a href={`tel:${SITE.phones[0]}`} className="btn-secondary mt-7 whitespace-normal">
        <Phone size={16} strokeWidth={1.5} aria-hidden="true" />{t.faq.ask} <span className="num fg-2 whitespace-nowrap">{formatPhone(SITE.phones[0])}</span>
      </a>
      <div className="faq mt-10 space-y-2">
        {t.faq.items.map((it, n) => (
          <details key={it.q} name="faq" open={n === 0} className="tile !overflow-visible">
            <summary className="flex min-h-[64px] items-center justify-between gap-6 px-5 py-4 text-[17px] font-semibold leading-snug sm:px-6">
              {it.q}
              <Plus size={20} strokeWidth={1.75} className="shrink-0 fg-3" />
            </summary>
            <p className="fg-2 max-w-[62ch] px-5 pb-6 pr-10 sm:px-6">{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
