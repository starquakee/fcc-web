import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { profilesByLocale } from "../../content/profile";
import { siteText } from "../../content/siteText";
import { useVisitCounter } from "../../hooks/useVisitCounter";
import { useLanguage } from "../../i18n";
import { withoutSentenceStops } from "../../lib/text";
import { getRouteLabel, getRoutePath, primaryRouteIds, routeManifest } from "../../routeManifest";
import styles from "./SiteShell.module.scss";

export function SiteShell() {
  const location = useLocation();
  const { locale, setLocale } = useLanguage();
  const text = siteText[locale];
  const profile = profilesByLocale[locale];
  const { count, hasError, isLocalPreview } = useVisitCounter();
  const formatCounterMessage = location.pathname === getRoutePath("home")
    ? withoutSentenceStops
    : (message: string) => message;
  const primaryLinks = primaryRouteIds.map((routeId) => ({
    to: getRoutePath(routeId),
    label: getRouteLabel(routeId, locale),
    end: routeManifest[routeId].end,
  }));

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [location.pathname]);

  const visitCountText =
    count !== null
      ? `${text.footer.visits}: ${new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US").format(count)}`
      : isLocalPreview
        ? formatCounterMessage(text.footer.visitsPreview)
        : hasError
          ? null
          : `${text.footer.visits}: ...`;

  return (
    <div className={styles.shell}>
      <a href="#main-content" className={styles.skip}>
        {text.skipToContent}
      </a>
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <Link to={getRoutePath("home")} className={styles.brand} aria-label={`${profile.name}, ${getRouteLabel("home", locale)}`}>
            {profile.name}
          </Link>
          <div className={styles.headerActions}>
            <nav className={styles.nav} aria-label={text.primaryNavigationLabel}>
              {primaryLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={"end" in link ? link.end : undefined}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`.trim()
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className={styles.localeSwitch} role="group" aria-label={text.languageSwitchLabel}>
              <button
                type="button"
                className={`${styles.localeButton} ${locale === "en" ? styles.localeButtonActive : ""}`.trim()}
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
              >
                EN
              </button>
              <span className={styles.localeDivider} aria-hidden="true">
                /
              </span>
              <button
                type="button"
                className={`${styles.localeButton} ${locale === "zh" ? styles.localeButtonActive : ""}`.trim()}
                aria-pressed={locale === "zh"}
                onClick={() => setLocale("zh")}
              >
                中文
              </button>
            </div>
          </div>
        </header>
      </div>
      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <a href="mailto:chenchenfengcn@gmail.com" className={styles.footerEmail}>
            {text.footer.contactCta}
            <span className={styles.footerEmailArrow} aria-hidden="true">
              →
            </span>
          </a>
          <div className={styles.footerRow}>
            <div className={styles.footerLinks}>
              <a href="mailto:chenchenfengcn@gmail.com">{text.footer.email}</a>
              <a href="https://github.com/starquakee" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://orcid.org/0009-0000-1072-8183" target="_blank" rel="noreferrer">
                ORCID
              </a>
              <a href="https://bangumi.tv/user/846860" target="_blank" rel="noreferrer">
                Bangumi
              </a>
            </div>
            {visitCountText ? (
              <div className={styles.footerCounter} aria-live="polite">
                {visitCountText}
              </div>
            ) : null}
          </div>
        </div>
      </footer>
    </div>
  );
}
