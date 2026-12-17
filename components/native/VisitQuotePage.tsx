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
        <div className="ss-cards" data-columns="1">
          {example.items?.map((item, index) => (
            <div key={item.title}>
              <div className={index === 0 || item.trace ? "ss-flow" : "ss-sidebar"}>
                <div className="ss-flow"><h3>{item.title}</h3></div>
                <div className="ss-flow">
                  {item.body.split('\n\n').map(line => <p key={line}>{line}</p>)}
                  {item.trace && <>
                    <div className="ss-scroll">
                      <table>
                        <thead><tr><th scope="col">Evidence</th><th scope="col">What to check</th></tr></thead>
                        <tbody>{item.trace.map(([source, check]) => (
                          <tr key={source}><th scope="row">{source}</th><td>{check}</td></tr>
                        ))}</tbody>
                      </table>
                    </div>
                    <p>{item.outcome}</p>
                    <p>{inline(item.handoff)}</p>
                  </>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id={idle.id} title={idle.title}>
        {idle.body.split('\n\n').map(line => <p key={line}>{line}</p>)}
      </Section>
      <Section id={update.id} title={update.title}>
        <p>{update.body}</p>
        <ul className="ss-flow">
          {update.items?.map(item => (
            <li key={item.title} className="ss-flow">
              <strong>{item.title}</strong>
              {item.body.split('\n\n').map(line => <p key={line}>{line}</p>)}
            </li>
          ))}
        </ul>
      </Section>
      <Section id={next.id} title={next.title}>
        <p>{inline(next.body)} · <a href="/pricing/">Visit quotes</a> · <a href="/sample-report/">Sample factory visit report</a></p>
      </Section>
    </main>
    <SiteFooter config={config} />
  </>;
}
