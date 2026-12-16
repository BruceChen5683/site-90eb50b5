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
      <Section key={s.id} id={s.id} title={s.title} lead={inline(s.body)} band={i === 1}>
        {s.items && <Points items={s.items.map(x => ({ title: x.title, text: x.body }))} />}
        {s.id === "scope" && <a href="/china-factory-visit-quote/">Visit quote checklist</a>}
        {s.steps && (
          <div className="desk-table ss-scroll">
            <table aria-label={s.title}>
              <thead><tr><th scope="col">Visit task</th><th scope="col">Example evidence and follow-up</th></tr></thead>
              <tbody>{s.steps.map(step => (
                <tr key={step.title}>
                  <th scope="row">{step.title}</th>
                  <td>{inline(step.body)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {s.id === "visit-outcomes" && <a href="#visit-brief">{t.runBrief}</a>}
      </Section>
    );
  });
  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main-content">
        <HeroTool title={content.h1}><VisitBrief t={t} /></HeroTool>
        {sections}
        <p><small>Last updated: <time dateTime="2026-12-13">December 13, 2026</time></small></p>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
