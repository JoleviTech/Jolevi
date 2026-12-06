export const SectionHead = ({ eyebrow, title, text }) => (
  <div className="section-head">
    <span className="section-eyebrow">{eyebrow}</span>
    <h3>{title}</h3>
    {text && <p>{text}</p>}
  </div>
);