/** Features (hallmark pass): one idea per row, its name set big, the detail and its tags beside it. */
export const ValueGrid = ({ t }) => {
  const f = t.features;
  return (
    <section id="features" className="section">
      <div className="wrap">
        <header className="head">
          <h2 className="t-h2">{f.title}</h2>
          <p className="t-lead">{f.lead}</p>
        </header>
        <ul className="mt-14">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="feature">
              <h3 className="text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] font-extrabold leading-tight tracking-[-0.025em]">{f[`f${n}_title`]}</h3>
              <div>
                <p className="t-lead max-w-[48ch]">{f[`f${n}_desc`]}</p>
                <p className="mt-4 flex flex-wrap gap-2">{f[`f${n}_tag`].split(' · ').map((tag) => <span key={tag} className="tag">{tag}</span>)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
