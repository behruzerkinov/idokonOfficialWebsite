import { Check } from './icons';
import { SITE } from '../data/site';
import { scrollToId } from '../lib/scroll';
import { Img } from './Img';

// Must match the <link rel="preload"> in index.html so the LCP image is fetched once, early.
export const HERO_SIZES = '(min-width: 1200px) 956px, (min-width: 640px) 80vw, 90vw';
export const PHONE_SIZES = '(min-width: 1200px) 205px, (min-width: 640px) 17vw, 32vw';

/**
 * A deep-green panel: the statement centred, the two actions, then the product rising out of the panel's lower edge
 * (the till on the desktop, the payment step of the same sale on a phone beside it).
 */
export const Hero = ({ t, onOpenDemo, onOpenLightbox }) => {
  const h = t.hero;
  const { setupMinutes, support } = SITE.claims;
  const meta = [h.meta1, setupMinutes.verified && h.meta2, support.verified && h.meta3].filter(Boolean);
  return (
    <section id="home" className="panel hero stage-card">
      <div className="wrap text-center">
        <h1 className="t-display mx-auto max-w-[14ch]">{h.titleStart} <em>{h.titleHighlight}</em> {h.titleEnd}</h1>
        <p className="t-lead mx-auto mt-6 max-w-[50ch]">{h.subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onOpenDemo} className="btn-primary">{h.ctaPrimary}</button>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }} className="btn-secondary">{h.ctaSecondary}</a>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {meta.map((m) => (
            <li key={m} className="pill fg-2"><Check size={14} strokeWidth={2} style={{ color: 'var(--accent)' }} />{m}</li>
          ))}
        </ul>

        <div className="hero-stage">
          <button type="button" onClick={() => onOpenLightbox('showcase_kassirlar', h.imageAlt)} aria-label={`${h.imageAlt}. ${h.zoom}`} className="hero-desk shot cursor-zoom-in !rounded-b-none">
            <Img name="showcase_kassirlar" alt={h.imageAlt} sizes={HERO_SIZES} priority />
          </button>
          <div className="hero-phone">
            <Img name="ios-payment" kind="ios" alt={h.phoneAlt} sizes={PHONE_SIZES} priority />
          </div>
        </div>
      </div>
    </section>
  );
};
