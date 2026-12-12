import type { NativeRouteProps } from './registry';
import { Section, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import { uiStringsFor } from '../../lib/ui-strings';
export default function PrivacyPage({route,content,config}:NativeRouteProps){
 const t=uiStringsFor(config.language);
 return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="desk-reading policy-document"><Section title={content.h1} level={1} lead={inline(content.heroText)} /><nav className="policy-index" aria-label={content.h1}>{content.sections.map(s=><a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>{content.sections.map((s,i)=><Section key={s.id} id={s.id} title={s.title} band={i===0} lead={inline(s.body)}>{s.items?.map(x=><article key={x.title}><h3>{x.title}</h3><p>{inline(x.body)}</p></article>)}</Section>)}<div className="desk-tool-link"><a href="/#visit-brief">{t.briefTitle}</a></div></main><SiteFooter config={config}/></>;
}
