import { BrandLogo, LOGOS } from './BrandLogo';

export { BrandLogo, LOGOS };

/** Systems iDokon works with: a caption cell, then one cell per company. */
export const Partners = ({ t }) => (
  <section aria-label={t.partners.title}>
    <ul className="partners">
      <li className="partners-title"><p className="max-w-[22ch] text-[15px] font-semibold leading-snug">{t.partners.title}</p></li>
      {Object.keys(LOGOS).map((id, k) => (
        <li key={id} data-brand={id} className={k === 4 ? 'col-span-2 sm:col-span-1' : ''}>
          <span className="sr-only">{LOGOS[id][0]}</span>
          <BrandLogo id={id} className="h-7 w-auto max-w-[120px]" />
        </li>
      ))}
    </ul>
  </section>
);
