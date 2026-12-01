/** Words keep their spaces, so the line reads and wraps as ordinary text; each word carries its place for the reveal. */
const words = (line) => line.split(' ').flatMap((w, i) => [i ? ' ' : '', <span key={i} className="reveal-word" style={{ '--i': i }}>{w}</span>]);

/** Closing: the owner's two lines and the one action, on the stage. */
export const Statement = ({ t, onOpenDemo }) => (
  <section className="panel closing stage-card">
    <div className="wrap text-center">
      <h2 className="t-h2 mx-auto max-w-[18ch] !text-[clamp(2.25rem,1.2rem+4.4vw,5rem)]">
        <span className="reveal-line block">{words(t.closing.w1)}</span>
        <span className="reveal-line mt-3 block fg-2">{words(t.closing.w2)}</span>
      </h2>
      <button type="button" onClick={onOpenDemo} className="btn-primary mt-10">{t.hero.ctaPrimary}</button>
    </div>
  </section>
);
