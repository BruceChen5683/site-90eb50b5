import guide from '../../content/china-factory-visit-quote.json';
import { Section, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import type { NativeRouteProps } from './registry';

export default function VisitQuotePage({ route, config }: NativeRouteProps) {
  const [intro, ...checks] = guide.heroText.split(/\n+- /);
  const [example, next] = guide.sections;
  const [instruction, ...request] = example.body.split('\n\n');
  return <>
    <SiteHeader config={config} currentPath={route.path} />
    <main id="main-content" className="desk-reading text-display">
      <Section title={guide.h1} level={1} lead={intro}>
        <ul>{checks.map(check => <li key={check}>{check}</li>)}</ul>
      </Section>
      <Section id={example.id} title={example.title} lead={instruction}>
        {request.map(line => <p key={line}>{line}</p>)}
        <div className="desk-table ss-scroll">
          <table aria-label={example.title}>
            <tbody>{example.items?.map(item => (
              <tr key={item.title}>
                <th scope="row">{item.title}</th>
                <td><div className="ss-flow">{item.body.split('\n\n').map(line => <p key={line}>{line}</p>)}</div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Section>
      <Section id={next.id} title={next.title}>
        <p>{inline(next.body)} · <a href="/pricing/">Visit quotes</a> · <a href="/sample-report/">Sample factory visit report</a></p>
      </Section>
    </main>
    <SiteFooter config={config} />
  </>;
}
