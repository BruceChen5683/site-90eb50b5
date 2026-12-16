import guide from '../../content/china-factory-visit-quote.json';
import { Section, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import type { NativeRouteProps } from './registry';

export default function VisitQuotePage({ route, config }: NativeRouteProps) {
  const [intro, ...checks] = guide.heroText.split(/\n+- /);
  const [example, idle, update, next] = guide.sections;
  const [instruction, ...request] = example.body.split('\n\n');
  return <>
    <SiteHeader config={config} currentPath={route.path} />
    <main id="main-content" className="desk-reading text-display">
      <Section title={guide.h1} level={1} lead={intro}>
        <p><small>{guide.updated}</small></p>
        <ul>{checks.map(check => <li key={check}>{check}</li>)}</ul>
      </Section>
      <Section id={example.id} title={example.title} lead={instruction}>
        {request.map(line => <p key={line}>{line}</p>)}
        <RequestList section={example} />
      </Section>
      <Section id={idle.id} title={idle.title}>
        {idle.body.split('\n\n').map(line => <p key={line}>{line}</p>)}
      </Section>
      <Section id={update.id} title={update.title}>
        <p>{update.body}</p>
        <RequestList section={update} />
      </Section>
      <Section id={next.id} title={next.title}>
        <p>{inline(next.body)} · <a href="/pricing/">Visit quotes</a> · <a href="/sample-report/">Sample factory visit report</a></p>
      </Section>
    </main>
    <SiteFooter config={config} />
  </>;
}

function RequestList({ section }: { section: (typeof guide.sections)[number] }) {
  return (
    <ul className="ss-flow">
      {section.items?.map(item => (
        <li key={item.title} className="ss-flow">
          <strong>{item.title}</strong>
          {item.body.split('\n\n').map(line => <p key={line}>{line}</p>)}
        </li>
      ))}
    </ul>
  );
}
