/** Who it is for (hallmark pass): three shop formats set as large lines, no cards. */
export const SectorSolutions = ({ t }) => (
  <section id="users" className="section !pt-0">
    <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <header className="head">
        <h2 className="t-h2">{t.sectors.title}</h2>
        <p className="t-lead">{t.sectors.lead}</p>
      </header>
      <ul>
        {[1, 2, 3].map((n) => (
          <li key={n} className="sector">
            <h3 className="text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">{t.sectors[`s${n}`]}</h3>
            <p className="mt-1 fg-2">{t.sectors[`s${n}_desc`]}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
