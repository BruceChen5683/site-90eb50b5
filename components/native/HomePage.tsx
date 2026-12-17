import type { NativeRouteProps } from './registry';
import { HeroTool, Section, Closing, Faq, Points, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import { VisitBrief } from './VisitBrief';
import { uiStringsFor } from '../../lib/ui-strings';

export default function HomePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections.map((s, i) => {
    if (i === content.sections.length - 1) {
      const back = <a href="#visit-brief">{t.runBrief}</a>;
      return (
        <div key={s.id}>
          {content.faq?.length ? <Section title={t.faq}><Faq items={content.faq} /></Section> : null}
          <Closing id={s.id} title={s.title} line={inline(s.body)} action={back} />
        </div>
      );
    }
    return (
      <Section key={s.id} id={s.id} title={s.title} lead={inline(s.body)} band={s.id === "visit-outcomes"}>
        {s.items && <Points items={s.items.map(x => ({ title: x.title, text: x.body }))} />}
        {s.id === "scope" && <a href="/china-factory-visit-quote/">Visit quote checklist</a>}
        {s.steps && <Points items={s.steps.map(x => ({ title: x.title, text: inline(x.body) }))} />}
        {s.id === 'visit-outcomes' && <figure>
          <img src="/images/handoff-gap.png" alt="Two aligned bands separated by an open gap between observation and conclusion" loading="lazy" />
          <figcaption>Seeing a coating line in use leaves one question open: will this workshop coat your brackets?</figcaption>
        </figure>}
        {s.id === "visit-outcomes" && <a href="#visit-brief">{t.runBrief}</a>}
      </Section>
    );
  });
  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main-content">
        <HeroTool className="text-display" title={content.h1}><VisitBrief t={t} /></HeroTool>
        {sections}
        <p><small>Last updated: <time dateTime="2026-12-17">December 17, 2026</time></small></p>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
