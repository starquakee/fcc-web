import { WorkCard } from "../components/cards/WorkCard";
import { Reveal } from "../components/ui/Reveal";
import { profilesByLocale } from "../content/profile";
import { publicationsByLocale } from "../content/publications";
import { siteText } from "../content/siteText";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n";

export function PublicationsPage() {
  const { locale } = useLanguage();
  const text = siteText[locale];
  const profile = profilesByLocale[locale];
  const publications = publicationsByLocale[locale];

  useDocumentMeta({ route: "publications" });

  return (
    <div className="page-stack">
      <Reveal as="header" className="page-header">
        <h1>{text.publications.title}</h1>
        <p className="page-header__lede">{text.publications.body}</p>
      </Reveal>

      <Reveal stagger={90} className="work-index">
        {publications.map((publication) => (
          <WorkCard
            headingLevel="h2"
            key={publication.slug}
            title={publication.title}
            subtitle={publication.venue}
            summary={publication.abstract}
            meta={publication.year}
            links={[
              { label: text.common.readPaper, href: publication.pdfUrl },
              ...(publication.codeUrl ? [{ label: text.common.viewCode, href: publication.codeUrl }] : []),
            ]}
          />
        ))}
      </Reveal>

      <Reveal className="note-duo">
        <article>
          <h2>{profile.shortRole}</h2>
          <p>{profile.extendedBio}</p>
        </article>
        <article>
          <h2>{text.publications.noteTitle}</h2>
          <p>{text.publications.noteHeading}</p>
        </article>
      </Reveal>
    </div>
  );
}
