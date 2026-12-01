import { SITE } from '../data/site';
import { Img } from './Img';

const Tags = ({ s }) => <p className="mt-5 flex flex-wrap gap-2">{s.split(' · ').map((tag) => <span key={tag} className="pill">{tag}</span>)}</p>;

/**
 * Features as a bento: the till speed gets the big tile with the real till screen bleeding off its corner;
 * setup carries its verified minute count; the proverb sits on the stage; the shop formats close the grid.
 */
export const ValueGrid = ({ t }) => {
  const f = t.features;
  const h = t.hero;
  const setup = SITE.claims.setupMinutes;
  return (
    <section id="features" className="panel">
      <div className="wrap">
        <header className="panel-head">
          <h2 className="t-h2">{f.title}</h2>
          <p className="t-lead">{f.lead}</p>
        </header>

        <div className="bento mt-12">
          <article data-feature className="tile b-wide flex flex-col">
            <h3 className="t-big">{f.f1_title}</h3>
            <p className="t-lead mt-3 max-w-[42ch]">{f.f1_desc}</p>
            <Tags s={f.f1_tag} />
            <div className="b-img shot mt-auto">
              <Img name="kassa" alt={t.hero.imageAlt} sizes="(min-width: 1024px) 720px, 90vw" className="object-cover object-left-top" />
            </div>
          </article>

          <article data-feature className="tile b-third">
            {setup.verified && (
              <p className="big-num num mb-6" aria-hidden="true">{setup.value}</p>
            )}
            <h3 className="t-h3">{f.f4_title}</h3>
            <p className="mt-2 fg-2">{f.f4_desc}</p>
          </article>

          <article data-feature className="tile b-third">
            <h3 className="t-h3">{f.f2_title}</h3>
            <p className="mt-2 fg-2">{f.f2_desc}</p>
            <Tags s={f.f2_tag} />
          </article>

          <article data-feature className="tile b-half">
            <h3 className="t-h3">{f.f3_title}</h3>
            <p className="mt-2 fg-2">{f.f3_desc}</p>
            <Tags s={f.f3_tag} />
          </article>

          <figure className="tile b-half stage-card flex flex-col justify-between gap-6">
            <blockquote className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">“{h.quote.replace(/\.$/, '')}”</blockquote>
            <figcaption>
              <p className="fg-2">{h.quoteNote}</p>
              <p className="mt-2 text-[13px] font-semibold" style={{ color: 'var(--accent)' }}>{h.quoteBy}</p>
            </figcaption>
          </figure>

          <div className="tile b-full">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
              <div>
                <h3 className="t-h3">{t.sectors.title}</h3>
                <p className="mt-2 fg-2">{t.sectors.lead}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="rounded-2xl p-5" style={{ background: 'var(--card)' }}>
                    <p className="text-[19px] font-bold leading-tight">{t.sectors[`s${n}`]}</p>
                    <p className="mt-1 text-[14px] fg-2">{t.sectors[`s${n}_desc`]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
