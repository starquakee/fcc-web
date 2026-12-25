import type { CSSProperties } from "react";
import { WorkCard } from "../components/cards/WorkCard";
import { Reveal } from "../components/ui/Reveal";
import { TimelineSection } from "../components/ui/TimelineSection";
import { socialLinksByLocale } from "../content/links";
import { profilesByLocale } from "../content/profile";
import { publicationsByLocale } from "../content/publications";
import { siteText } from "../content/siteText";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n";
import { getResponsiveImageProps, imageSizes } from "../lib/responsiveImages";
import { withoutSentenceStops } from "../lib/text";

export function HomePage() {
  const { locale } = useLanguage();
  const text = siteText[locale];
  const profile = profilesByLocale[locale];
  const socialLinks = socialLinksByLocale[locale];
  const publications = publicationsByLocale[locale];

  useDocumentMeta({
    route: "home",
  });

  const heroFacts = [
    {
      label: locale === "zh" ? "所属机构" : "Institution",
      value: profile.institution,
    },
    {
      label: text.home.latestInternshipLabel,
      value: (
        <span className="hero-internship">
          <span>{profile.latestInternship.team}</span>
          <span>{profile.latestInternship.period}</span>
        </span>
      ),
    },
    {
      label: locale === "zh" ? "联系方式" : "Contact",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
  ];

  return (
    <div className="page-stack">
      <header className="hero">
        <h1 className="hero__title">
          {withoutSentenceStops(profile.heroTitle).split("\n").map((line, i) => (
            <span key={i} className="line-mask">
              <span className="line" style={{ "--line-i": i } as CSSProperties}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <Reveal delay={220} className="hero__grid">
          <dl className="hero-facts">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="hero-facts__row">
                <dt className="mono-label">{fact.label}</dt>
                <dd className="hero-facts__value">
                  {fact.href ? (
                    <a href={fact.href} className="text-link">
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <figure className="hero__portrait">
            <div className="hero__portrait-frame">
              <img
                {...getResponsiveImageProps(profile.portrait, imageSizes.portrait)}
                alt={locale === "zh" ? "冯晨晨头像" : "Portrait of Chenchen Feng"}
                decoding="async"
              />
            </div>
            <figcaption className="hero__caption mono-label">{profile.location}</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={360} stagger={85} className="stats-strip">
          {profile.heroStats.map((item) => (
            <div key={item.label} className="stats-strip__cell">
              <span className="stats-strip__value">{item.value}</span>
              <span className="stats-strip__label">{item.label}</span>
            </div>
          ))}
        </Reveal>
      </header>

      <section>
        <Reveal className="section-header">
          <h2 className="section-header__title">{text.home.selectedWorkTitle}</h2>
        </Reveal>
        <Reveal stagger={90} className="work-index">
          {publications.map((publication) => (
            <WorkCard
              key={publication.slug}
              title={publication.title}
              subtitle={publication.venue}
              summary={withoutSentenceStops(publication.summary)}
              meta={publication.year}
              links={[
                { label: text.common.readPaper, href: publication.pdfUrl },
                ...(publication.codeUrl ? [{ label: text.common.code, href: publication.codeUrl }] : []),
              ]}
            />
          ))}
        </Reveal>
      </section>

      <section>
        <Reveal className="section-header">
          <h2 className="section-header__title">{text.home.focusTitle}</h2>
        </Reveal>
        <Reveal stagger={110} className="focus-grid">
          {profile.focusAreas.map((area) => (
            <article key={area.title} className="focus-col">
              <h3>{area.title}</h3>
              <p>{withoutSentenceStops(area.description)}</p>
              <ul>
                {area.bullets.map((bullet) => (
                  <li key={bullet}>{withoutSentenceStops(bullet)}</li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </section>

      <section>
        <Reveal className="section-header">
          <h2 className="section-header__title">{text.home.timelineTitle}</h2>
        </Reveal>
        <Reveal>
          <TimelineSection
            headingLevel="h3"
            entries={profile.timeline.map((entry) => ({
              ...entry,
              body: entry.body.map(withoutSentenceStops),
            }))}
          />
        </Reveal>
      </section>

      <section>
        <Reveal className="section-header">
          <h2 className="section-header__title">{text.home.contactTitle}</h2>
        </Reveal>
        <Reveal stagger={75} className="contact-list">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} className="contact-row" target="_blank" rel="noreferrer">
              <div className="contact-row__text">
                <strong>{link.label}</strong>
                <span className="contact-row__note">{withoutSentenceStops(link.note)}</span>
              </div>
              <span className="contact-row__arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
