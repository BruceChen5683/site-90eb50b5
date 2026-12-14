import type { NativeRouteProps } from './registry';
import { Section, Faq, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import { uiStringsFor } from '../../lib/ui-strings';
export default function AboutPage({route,content,config}:NativeRouteProps){
 const t=uiStringsFor(config.language);
 return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="desk-reading text-display"><Section title={content.h1} level={1} lead={inline(content.heroText)} />{content.sections.map((s,i)=><Section key={s.id} id={s.id} title={s.title} band={i===0} lead={inline(s.body)}>{s.items?.map(x=><article key={x.title}><h3>{x.title}</h3><p>{inline(x.body)}</p></article>)}</Section>)}<p><a href="/sample-report/">Read a sample factory visit report</a></p></main><SiteFooter config={config}/></>;
}
