'use client';
import {useState,useEffect,useRef, type FormEvent} from 'react';
import type {NativeRouteProps} from './registry';
import {uiStringsFor} from '../../lib/ui-strings';
import {Section,Points,inline} from '../Layout';
import {SiteHeader, SiteFooter} from '../site/SiteChrome';
export default function ContactPage({route,content,config}:NativeRouteProps){
 const t=uiStringsFor(config.language), [busy,setBusy]=useState(false),[status,setStatus]=useState('');
 const message=useRef<HTMLTextAreaElement>(null); useEffect(()=>{if(location.hash!=="#quote")return;try{const draft=sessionStorage.getItem("quote-draft");if(draft&&message.current&&!message.current.value)message.current.value=draft;sessionStorage.removeItem("quote-draft")}catch{}},[]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;const form=e.currentTarget;setBusy(true);setStatus(t.sending);try{const res=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(form)),path:location.pathname})});if(!res.ok||!(await res.json()).ok)throw new Error();setStatus(t.sentMessage);form.reset()}catch{setStatus(t.sendFailed)}finally{setBusy(false)}}
 return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content"><Section title={content.h1} level={1} lead={inline(content.heroText)}><form id="quote" className="desk-contact" data-shipsite-contact onSubmit={submit}><label>{t.replyEmail}<input type="email" name="email" autoComplete="email" maxLength={254} required/></label><label>{t.messageLabel}<textarea ref={message} name="message" maxLength={8000} rows={5} required/></label><button type="submit" aria-busy={busy} disabled={busy}>{busy?t.sending:t.sendMessage}</button><p data-shipsite-status role="status" aria-live="polite">{status}</p></form><p>{config.contactEmail && <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>}</p></Section>{content.sections.map(s=><Section id={s.id} key={s.id} title={s.title} lead={inline(s.body)}>{s.items&&<Points items={s.items.map(x=>({title:x.title,text:x.body}))}/>}</Section>)}<div className="desk-tool-link"><a href="/#visit-brief">{t.briefTitle}</a></div></main><SiteFooter config={config}/></>;
}
