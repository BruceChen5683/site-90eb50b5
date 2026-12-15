import { WeeklyResults } from './WeeklyResults';
import type { NativeRouteProps } from './registry';
import { Section, Faq, inline } from '../Layout';
import { SiteHeader, SiteFooter } from '../site/SiteChrome';
import { uiStringsFor } from '../../lib/ui-strings';
export default function PricingPage({route,content,config}:NativeRouteProps){
 const t=uiStringsFor(config.language);
 return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="desk-reading text-display"><Section title={content.h1} level={1} lead={inline(content.heroText)}>
   <small>Last updated: <time dateTime="2026-12-12">December 12, 2026</time></small>
 </Section>{content.sections.map(s=><Section key={s.id} id={s.id} title={s.title} lead={inline(s.body)}>{s.items && s.id === 'quote-request' ? (
   <>
   <p><a href="/china-factory-visit-quote/">Visit quote checklist</a></p>
   <div className="desk-table ss-scroll">
     <table aria-label={s.title}>
       <tbody>{s.items.map(x => (
         <tr key={x.title}>
           <th scope="row">{x.title}</th>
           <td>{inline(x.body)}</td>
         </tr>
       ))}</tbody>
     </table>
   </div>
   </>
 ) : s.items&&<div className="desk-plans">{s.items.map((x,i)=>{const parts=x.body.match(/^(\$[\d.]+(?: once)?)\. (.*)$/);return <article key={x.title}><h3>{x.title}</h3>{parts&&<strong>{parts[1]}</strong>}<p>{inline(parts?parts[2]:x.body)}</p>{s.id!=='plans'?null:i===0?content.ctas?.map(a=><a href={a.href} key={a.href}>{a.label}</a>):<><small>{t.reviewPaused}</small><p>No subscription to cancel. For an unused review, request a refund within 14 days of the charge. See the <a href="/refund/">refund policy</a> for exceptions.</p></>}</article>})}</div>}{s.id==='plans'&&<WeeklyResults/>}{s.table&&<div className="desk-table"><table><caption>{s.table.caption}</caption><thead><tr>{s.table.columns.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{s.table.rows.map(r=><tr key={r.cells[0]}>{r.cells.map((c,i)=>i===0?<th scope="row" key={i}>{c}</th>:<td key={i}>{c}</td>)}</tr>)}</tbody></table>{s.table.lastCheckedAt&&<time dateTime={s.table.lastCheckedAt}>{s.table.lastCheckedAt}</time>}</div>}{s.id==='faq'&&content.faq&&<Faq items={content.faq}/>}</Section>)}</main><SiteFooter config={config}/></>;
}
