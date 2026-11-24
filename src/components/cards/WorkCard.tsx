import styles from "./WorkCard.module.scss";

type WorkCardProps = {
  title: string;
  headingLevel?: "h2" | "h3";
  subtitle?: string;
  summary: string;
  meta?: string;
  links?: Array<{ label: string; href: string }>;
};

export function WorkCard({
  title,
  headingLevel: Heading = "h3",
  subtitle,
  summary,
  meta,
  links = [],
}: WorkCardProps) {
  const hasMarker = Boolean(meta);
  const hasLinks = links.length > 0;
  const rowClassName = [
    styles.row,
    !hasMarker && !hasLinks ? styles.rowEditorial : "",
    !hasMarker && hasLinks ? styles.rowNoMarker : "",
    hasMarker && !hasLinks ? styles.rowNoLinks : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={rowClassName}>
      {hasMarker ? (
        <div className={styles.marker}>
          <span className={styles.meta}>{meta}</span>
        </div>
      ) : null}
      <div className={styles.heading}>
        <Heading className={styles.title}>{title}</Heading>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      <div className={styles.detail}>
        <p className={styles.summary}>{summary}</p>
      </div>
      {hasLinks ? (
        <div className={styles.links}>
          {links.map((link) => (
            <a
              key={link.href}
              className="arrow-link"
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
