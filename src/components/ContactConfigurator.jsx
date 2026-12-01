import { Phone, Send, Instagram } from './icons';
import { SITE, formatPhone } from '../data/site';
import { LeadForm } from './LeadForm';

const Row = ({ icon: Icon, href, children, external }) => (
  <li>
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex min-h-[44px] items-center gap-3">
      <Icon size={18} strokeWidth={1.5} className="fg-3" aria-hidden="true" />{children}
    </a>
  </li>
);

/** Contact on the stage: who to reach, then the form (or call buttons while offline). Sits beside the FAQ on wide screens. */
export const ContactConfigurator = ({ t, lang, prefill }) => {
  const c = t.contact;
  const handle = (u) => '@' + u.replace(/\/$/, '').split('/').pop();
  return (
    <section id="contact" className="panel stage-card">
      <div className="px-6 sm:px-10">
        <h2 className="t-h2 !text-[clamp(1.875rem,1.3rem+1.8vw,2.75rem)]">{c.title}</h2>
        <p className="t-lead mt-4">{c.lead}</p>
        <ul className="mt-6">
          {/* While the form is off, the phones and Telegram are already the buttons below */}
          {SITE.leadsEnabled && SITE.phones.map((p) => <Row key={p} icon={Phone} href={`tel:${p}`}><span className="num">{formatPhone(p)}</span></Row>)}
          {SITE.leadsEnabled && <Row icon={Send} href={SITE.telegram} external>{handle(SITE.telegram)}</Row>}
          <Row icon={Instagram} href={SITE.instagram} external>{handle(SITE.instagram)}</Row>
        </ul>
        <div className="rule mt-6 pt-6">
          <h3 className="t-h3 mb-4">{c.formTitle}</h3>
          <LeadForm t={t} lang={lang} type="contact" store plan message defaults={prefill} />
        </div>
      </div>
    </section>
  );
};
