"use client";
import {Header,Footer,Brand} from '../Layout';
import {usePathname} from 'next/navigation';
import type {SiteConfig} from '../../lib/site-config';
import {uiStringsFor} from '../../lib/ui-strings';
export function SiteHeader({config,currentPath}:{config:SiteConfig;currentPath:string}){const path=usePathname() || currentPath;const t=uiStringsFor(config.language);return <><a className="skip-link" href="#main-content">{t.skip}</a><Header brand={<Brand name={config.brandName} logo={config.brandLogo&&<img src={config.brandLogo} width="32" height="32" alt=""/>}/>} links={config.nav.map(l=><a key={l.href} href={l.href} aria-current={l.href.replace(/\/$/,'')===path.replace(/\/$/,'')?'page':undefined}>{l.label}</a>)} menuLabel={t.menu}/></>}
export function SiteFooter({config}:{config:SiteConfig}){return <Footer smallprint={<>{config.footerNote} {config.contactEmail && <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>} <a href="https://shipsite.ai">{uiStringsFor(config.language).credit}</a></>}>{(config.footerGroups || []).map(g=><div key={g.title}><strong>{g.title}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>}
