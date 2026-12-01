import { useEffect } from 'react';
import { Partners } from './Partners';
import { ValueGrid } from './ValueGrid';
import { PosInteractiveShowcase } from './PosInteractiveShowcase';
import { HardwareMarketplace } from './HardwareMarketplace';
import { IntegrationMigration } from './IntegrationMigration';
import { MobileAppSection } from './MobileAppSection';
import { CareSection } from './CareSection';
import { PricingCalculator } from './PricingCalculator';
import { CourseAcademy } from './CourseAcademy';
import { FaqAccordion } from './FaqAccordion';
import { ContactConfigurator } from './ContactConfigurator';
import { Statement } from './Statement';

/**
 * Everything under the hero, one lazy chunk: keeps the first load small so the hero paints sooner.
 * Order: what it does (bento, screens, phone), what it connects to and costs (integrations, plans, devices),
 * who helps (start, course), then questions beside contact, and the closing line.
 */
export default function BelowFold({ t, lang, picked, onTogglePick, onClearPicked, onOpenSpecs, onContact, onOpenLightbox, onOpenDemo, prefill }) {
  // Sections arrive after first paint, so honour a #hash deep link once they exist
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Partners t={t} />
      <ValueGrid t={t} />
      <PosInteractiveShowcase t={t} onOpenLightbox={onOpenLightbox} />
      <MobileAppSection t={t} />
      <IntegrationMigration t={t} onOpenContact={() => onContact({})} />
      <PricingCalculator t={t} lang={lang} onSelectPlan={(id) => onContact({ plan: t.pricing[id].name })} />
      <HardwareMarketplace lang={lang} t={t} picked={picked} onTogglePick={onTogglePick} onClearPicked={onClearPicked} onOpenSpecs={onOpenSpecs} onContact={onContact} />
      <CareSection t={t} lang={lang} />
      <CourseAcademy t={t} onOpenLightbox={onOpenLightbox} />
      <div className="grid gap-[var(--gap)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
        <FaqAccordion t={t} />
        <ContactConfigurator t={t} lang={lang} prefill={prefill} />
      </div>
      <Statement t={t} onOpenDemo={onOpenDemo} />
    </>
  );
}
