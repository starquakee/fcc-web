import type { TimelineEntry } from "../../types/content";
import { getResponsiveImageProps, imageSizes } from "../../lib/responsiveImages";

type TimelineSectionProps = {
  entries: TimelineEntry[];
  headingLevel?: "h2" | "h3";
};

export function TimelineSection({ entries, headingLevel: Heading = "h3" }: TimelineSectionProps) {
  return (
    <div className="timeline">
      {entries.map((entry) => (
        <article key={`${entry.period}-${entry.title}`} className="timeline-row">
          <div className="timeline-row__period">{entry.period}</div>
          <div className="timeline-row__media">
            {entry.logoSrc ? (
              <img
                {...getResponsiveImageProps(entry.logoSrc, imageSizes.timelineLogo)}
                alt={entry.logoAlt ?? entry.subtitle}
                className="timeline-row__logo"
                loading="lazy"
                decoding="async"
              />
            ) : null}
          </div>
          <div className="timeline-row__body">
            <Heading>{entry.title}</Heading>
            <p className="timeline-row__subtitle">{entry.subtitle}</p>
            {entry.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
