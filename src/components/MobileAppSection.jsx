import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/site';

const STEPS = ['catalog', 'cart', 'payment'];
const PLATFORMS = [['ios', 'iOS'], ['android', 'Android']];
const stepAt = (p) => (p < 0.36 ? 0 : p < 0.68 ? 1 : 2);

/**
 * One sale, scrubbed by scrolling (oil-motion's frame-scrub controller around a film made by scripts/film.mjs):
 * scroll position maps to video time, in both directions, and stops where the visitor stops.
 * The video is fetched only when the section is near. Reduced motion or data saver: the still with all three steps.
 */
const SaleFilm = ({ os, alt, onStep }) => {
  const video = useRef(null);
  const [mode] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData ? 'still' : 'film'));
  const [near, setNear] = useState(false);
  const poster = `/film/${os}-poster.webp`;

  useEffect(() => {
    const el = video.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '100% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = video.current;
    const track = el?.closest('.film-track');
    if (!el || !track) return undefined;
    let frame = 0;
    let target = 0;
    // One seek at a time: while the video is seeking, later scroll positions are merged into the next one
    const seek = () => { if (el.readyState >= 1 && !el.seeking && Math.abs(el.currentTime - target) > 0.02) el.currentTime = target; };
    const update = () => {
      frame = 0;
      const r = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (76 - r.top) / Math.max(1, r.height - innerHeight + 76)));
      onStep(stepAt(p));
      target = p * Math.max(0, (el.duration || 0) - 0.05);
      seek();
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    el.addEventListener('loadedmetadata', update);
    el.addEventListener('seeked', seek);
    update();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
      el.removeEventListener('loadedmetadata', update);
      el.removeEventListener('seeked', seek);
    };
  }, [os, near, onStep]);

  if (mode === 'still') return <img src={poster} alt={alt} width="960" height="720" loading="lazy" decoding="async" />;
  const size = matchMedia('(max-width: 767px)').matches ? 640 : 960;
  return (
    <video
      ref={video} key={os} data-os={os} muted playsInline preload="auto" width="960" height="720" aria-label={alt}
      poster={near ? poster : undefined} src={near ? `/film/${os}-${size}.mp4` : undefined}
    />
  );
};

/** The phone app: the same sale in three steps, on the stage. */
export const MobileAppSection = ({ t }) => {
  const m = t.mobileApp;
  const [os, setOs] = useState('ios');
  const [step, setStep] = useState(0);
  const stores = [[SITE.appStore, m.appStore], [SITE.googlePlay, m.googlePlay]].filter(([url]) => url);
  const label = PLATFORMS.find(([id]) => id === os)[1];

  return (
    <section id="mobile-app" className="panel film stage-card !py-0" aria-labelledby="mobile-app-title">
      <div className="wrap pt-[clamp(3.5rem,7vw,6.5rem)]">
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
      </div>

      <div className="film-track">
        <div className="film-pin wrap">
          <div className="film-frame">
            <SaleFilm os={os} alt={`${label}: ${m.stepsLabel}. ${STEPS.map((s) => m.steps[s].title).join(', ')}`} onStep={setStep} />
          </div>
          <div>
            <div role="group" aria-label={m.platform} className="segmented">
              {PLATFORMS.map(([id, name]) => (
                <button key={id} type="button" aria-pressed={os === id} onClick={() => setOs(id)} className="seg min-w-[88px]">{name}</button>
              ))}
            </div>
            <p className="mt-6 text-[14px] fg-2">{m.stepsLabel}</p>
            <ol className="film-steps mt-3">
              {STEPS.map((s, n) => (
                <li key={s} className="film-step" aria-current={step === n ? 'step' : undefined}>
                  <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-extrabold tracking-[-0.02em]">{n + 1}. {m.steps[s].title}</h3>
                  <p className="mt-1 text-[15px] leading-normal fg-2">{m.steps[s].desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="wrap pb-[clamp(3.5rem,7vw,6.5rem)]">
        <ul className="grid gap-3 md:grid-cols-3">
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
