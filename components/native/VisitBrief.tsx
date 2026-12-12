'use client';
import {useRef,useState} from 'react';
import Link from 'next/link';
import {Field, Fields, PrimaryAction, ToolFrame} from '../Layout';
import {assembleBrief,firstInvalid,questionLines} from '../../lib/visit-brief';
import {offerQuoteDraft} from '../../lib/quote-draft';
import type {UiStrings} from '../../lib/ui-strings';

export function VisitBrief({t}:{t:UiStrings}) {
 const [notes,setNotes]=useState(''),[deadline,setDeadline]=useState(''),[offset,setOffset]=useState('+08:00'),[source,setSource]=useState('');
 const [invalid,mark]=useState(''),[busy,work]=useState(false),[result,show]=useState(''),[exportBad,fail]=useState(false);
 const [usingExample,setUsingExample]=useState(false);
 function example(){setNotes(`${t.exampleAddress}\n${t.exampleQuestions}`);setDeadline(new Date(Date.now()+7*86400000).toISOString().slice(0,10)+'T16:00');setOffset('+08:00');setSource('');mark('');fail(false);setUsingExample(true);show('')}
 const resultRef=useRef<HTMLElement>(null);
 const [address='',...lines]=questionLines(notes);
 const draft={address,questions:lines.join('\n'),deadline,offset,entity:'',uscc:'',website:'',material:source};
 const need=firstInvalid(draft);
 const hints={address:t.addAddress,questions:t.addQuestions,deadline:t.addDeadline,offset:t.addOffset};
 const errors={address:t.issueAddress,questions:t.issueQuestions,deadline:t.issueDeadline,offset:t.issueOffset};
 function field(k:'notes'|'deadline'|'offset'|'source') {
  const issue=k==='notes'?['address','questions'].includes(invalid):k===invalid;
  const attrs={id:k,'data-tool-input':k,value:{notes,deadline,offset,source}[k],disabled:busy,'aria-invalid':issue,'aria-describedby':issue?k+'-error':undefined,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{({notes:setNotes,deadline:setDeadline,offset:setOffset,source:setSource}[k])(e.target.value);setUsingExample(false);mark('');show('')}};
  return <Field htmlFor={k} label={t[k]}>{k==='notes'?<textarea {...attrs} rows={4} placeholder={t.notesHint}/>:<input {...attrs} type={k==='deadline'?'datetime-local':'text'} placeholder={{deadline:t.deadlineHint,offset:'+08:00',source:t.sourceHint}[k]}/>}{issue&&<small id={k+'-error'} role="alert">{errors[invalid as keyof typeof errors]}</small>}</Field>
 }
 async function run(){if(busy)return;if(need){mark(need);document.getElementById(need==='address'||need==='questions'?'notes':need)?.focus();return}work(true);await new Promise<void>(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())));show(assembleBrief(draft,[],t).text);work(false);fail(false);requestAnimationFrame(()=>resultRef.current?.focus({preventScroll:true}))}
 function edit(){show('');requestAnimationFrame(()=>document.getElementById('notes')?.focus())}
 function download(){try{const url=URL.createObjectURL(new Blob([result],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='factory-visit-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);fail(false)}catch{fail(true)}}
 const state=result?'result':busy?'working':invalid?'error':'idle';
 return <div data-tool-id="visit-brief" data-capability="visit-brief" data-operation="tool-spec" data-state={state}><ToolFrame id="visit-brief" label={t.briefTitle} state={state}><div className="brief-inputs"><Fields>{field('notes')}<div className="time-fields">{field('deadline')}{field('offset')}</div></Fields><details className="brief-options"><summary>{t.options}</summary>{field('source')}</details><PrimaryAction data-tool-action="run" data-jtbd-action="run" aria-disabled={!!need||busy} aria-busy={busy} onClick={run}>{busy?t.workingBrief:need?hints[need as keyof typeof hints]:t.runBrief}</PrimaryAction><p className="brief-hint">{t.localHint} {!notes&&!deadline&&<button type="button" className="example-link" data-shipsite-example onClick={example}>{t.example}</button>}</p>{usingExample&&<small data-shipsite-example-credit>{t.exampleCredit}</small>}</div>{result&&<section ref={resultRef} tabIndex={-1} className="brief-paper" data-state="result"><h2>{t.preview}</h2><button type="button" onClick={download}>{t.downloadBrief}</button>{exportBad&&<p role="alert">{t.exportError}</p>}<article data-tool-output="brief">{result}</article><div className="brief-next"><button type="button" className="example-link" onClick={edit}>{t.editBrief}</button><Link prefetch={false} href="/contact/#quote" onClick={()=>offerQuoteDraft(`${t.address}: ${address}\n\n${t.questions}:\n${draft.questions}\n\n${t.deadline}: ${deadline} UTC${offset}`)}>{t.quote}</Link></div></section>}</ToolFrame></div>
}
