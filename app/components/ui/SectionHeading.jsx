export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>
        <span className="prompt" aria-hidden="true">
          $
        </span>
        {title}
        <span className="cursor" aria-hidden="true" />
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
