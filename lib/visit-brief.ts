export type Draft = {address:string; questions:string; deadline:string; offset:string; entity:string; uscc:string; website:string; material:string};
export type Evidence = 'pending'|'onsite'|'statement'|'document';
export function firstInvalid(d: Draft): keyof Draft | undefined {
 if(!d.address.trim()) return 'address'; if(!d.questions.trim()) return 'questions';
 const stamp=d.deadline.match(/^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):([0-5]\d)$/); const date=new Date(d.deadline+'Z'); if(!stamp || !Number.isFinite(+date) || date.toISOString().slice(0,16)!==d.deadline) return 'deadline';
 if(!/^[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00)$/.test(d.offset)) return 'offset';
}
export function questionLines(value:string){return value.split(/\r?\n/).filter(s=>s.trim().length>0)}
import type { UiStrings } from './ui-strings';
export function assembleBrief(d: Draft, choices: Evidence[], t: UiStrings) {
 const rows=questionLines(d.questions).map((question,i)=>{const type=choices[i]||'pending';return {question,type,request:t[`${type}Request`],follow:t[`${type}Follow`]}});
 const identifiers=(['entity','uscc','website','material'] as const).filter(k=>d[k].trim()).map(k=>`${t[k]} (${t.unverified}): ${d[k]}`);
 const text=[t.briefTitle,`${t.address}:\n${d.address}`,`${t.deadline}: ${d.deadline.replace('T',' ')} UTC${d.offset}`,...identifiers,...rows.map((r,i)=>`${i+1}. ${r.question}\n${t.evidence}: ${t[r.type]} — ${r.request}\n${t.follow}: ${r.follow}`),t.handoff].join('\n\n'); return {rows,text};
}
