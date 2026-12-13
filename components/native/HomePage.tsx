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
        {s.id === 'visit-outcomes' && <figure>
          <img src="/images/handoff-gap.png" width="480" height="54" alt="Two aligned bands separated by an open gap" />
          <figcaption>
            <strong>Simulated example: steel batch for mounting brackets</strong>
            <p>The stock tag shows heat number H742. The material certificate lists H742 too, but the production record for order MB-18 lists only the part number.</p>
            <p><strong>Missing link:</strong> We can’t confirm which steel went into these brackets. Ask for a material issue record linking H742 to MB-18. Flag any missing or conflicting heat number as unverified.</p>
            <a href="#visit-brief">Prepare questions for your visit</a> · <a href="/sample-report/">View the sample report</a>
          </figcaption>
        </figure>}
        {s.steps && <Points ordered items={s.steps.map(x => ({ title: x.title, text: x.body }))} />}
      </Section>
    );
  });
  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main-content">
        <HeroTool title={content.h1}><VisitBrief t={t} /></HeroTool>
        {sections}
      </main>
      <SiteFooter config={config} />
    </>
  );
}
