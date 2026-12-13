'use client';
import {useState,useRef} from 'react';
import {ToolFrame,Field,Fields,PrimaryAction} from '../Layout';
import {assembleBrief,firstInvalid,questionLines,type Draft,type Evidence} from '../../lib/visit-brief';
import type {UiStrings} from '../../lib/ui-strings';
function exampleDraft(t: UiStrings): Draft {
 return {address:t.exampleAddress, questions:t.exampleQuestions, deadline:'2027-03-15T15:00', offset:'+08:00', entity:'', uscc:'', website:'', material:''};
}
export function VisitBrief({t}:{t:UiStrings}){
 const [d,set]=useState(()=>exampleDraft(t)),[choices,choose]=useState<Evidence[]>([]),[invalid,mark]=useState(''),[busy,work]=useState(false),[result,show]=useState(''),[exportBad,exportFail]=useState(false);const paper=useRef<HTMLElement>(null);const resultRef=useRef<HTMLElement>(null); const need=firstInvalid(d);const errors={address:t.issueAddress,questions:t.issueQuestions,deadline:t.issueDeadline,offset:t.issueOffset};const hints={address:t.addAddress,questions:t.addQuestions,deadline:t.addDeadline,offset:t.addOffset};
 function field(k:keyof Draft){const multiline=['address','questions','material'].includes(k);const attrs={id:k,name:k,required:k in errors,'data-tool-input':k,value:d[k],disabled:busy,'aria-invalid':invalid===k,'aria-describedby':invalid===k?k+'-error':undefined,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{const value=e.target.value;set(prev=>({...prev,[k]:value}));mark('');show('')}};return <Field key={k} htmlFor={k} label={t[k]}>{multiline?<textarea {...attrs} rows={2} placeholder={k==='questions'?t.questionHint:k==='address'?t.addressHint:undefined}/>:<input {...attrs} type={k==='deadline'?'datetime-local':'text'}/ >}{invalid===k&&<small id={k+'-error'} role="alert">{errors[k as keyof typeof errors]}</small>}</Field>}
 async function run(event: React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(busy)return;
  const values=new FormData(event.currentTarget);
  const draft={...d};
  for(const key of Object.keys(d) as (keyof Draft)[]){
   const value=values.get(key);
   if(typeof value==='string')draft[key]=value;
  }
  set(draft);
  const issue=firstInvalid(draft);
  mark(issue || '');
  if(issue){document.getElementById(issue)?.focus();return}
  work(true);
  await new Promise<void>(resolve=>setTimeout(resolve,0));
  if(paper.current)paper.current.textContent=assembleBrief(draft,choices,t).text;
  show(assembleBrief(draft,choices,t).text);work(false);exportFail(false);requestAnimationFrame(()=>{if(window.matchMedia("(min-width: 900px)").matches)document.getElementById("visit-brief")?.scrollIntoView({block:"nearest"});else resultRef.current?.scrollIntoView({block:"start"})})}
 function download(){try{const href=URL.createObjectURL(new Blob([paper.current?.innerText ?? result],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=href;a.dataset.shipsiteExport='txt';a.download='factory-visit-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);exportFail(false)}catch{exportFail(true)}}
 return <form noValidate method="post" onSubmit={run} data-tool-id="visit-brief" data-capability="visit-brief" data-operation="tool-spec" data-state={result?'result':busy?'working':invalid?'error':'idle'}><ToolFrame id="visit-brief" label={t.briefTitle} state={result?'result':busy?'working':invalid?'error':'idle'}><Fields>{field('address')}{field('questions')}<div className="time-fields">{field('deadline')}{field('offset')}</div></Fields><details className="brief-options"><summary>{t.options}</summary><Fields>{questionLines(d.questions).map((q,i)=><Field key={i} htmlFor={'evidence-'+i} label={`${t.evidence}: ${q}`}><select id={'evidence-'+i} data-tool-input={i===0?'evidence':'evidence-'+i} value={choices[i]||'pending'} onChange={e=>{const a=choices.slice();a[i]=e.target.value as Evidence;choose(a);show('')}}>{(['pending','onsite','statement','document'] as const).map(k=><option key={k} value={k}>{t[k]}</option>)}</select></Field>)}{field('entity')}{field('uscc')}{field('website')}{field('material')}</Fields></details><PrimaryAction data-tool-action="run" data-jtbd-action="run" type="submit" disabled={busy} aria-busy={busy}>{busy?t.workingBrief:need?hints[need as keyof typeof hints]:t.runBrief}</PrimaryAction><p className="brief-hint">{t.localHint} <button type="button" className="example-link" data-shipsite-example onClick={()=>{set(exampleDraft(t));choose(["onsite","document"]);mark('');show('')}}>{t.example}</button><small data-shipsite-example-credit>{t.exampleCredit}</small></p><div aria-live="polite">{busy&&t.workingBrief}{result&&<section ref={resultRef} className="brief-paper" data-state="result"><h2>{t.preview}</h2><button type="button" onClick={download}>{t.downloadBrief}</button>{exportBad&&<p role="alert">{t.exportError}</p>}<button type="button" className="example-link" onClick={()=>{show('');requestAnimationFrame(()=>document.getElementById('address')?.focus())}}>{t.editInputs}</button><article ref={paper} contentEditable suppressContentEditableWarning role="textbox" aria-label={t.preview} aria-multiline="true" data-tool-output="brief">{result}</article><a href="/contact/#quote" onClick={()=>{try{sessionStorage.setItem("quote-draft",[`${t.address}: ${d.address}`,`${t.questions}: ${d.questions}`,`${t.deadline}: ${d.deadline} UTC${d.offset}`].join("\n\n"))}catch{}}}>{t.quote}</a></section>}</div></ToolFrame></form>
}
