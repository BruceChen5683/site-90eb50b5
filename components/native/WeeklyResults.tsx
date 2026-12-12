'use client';
import { useEffect, useState } from 'react';
export function WeeklyResults(){
 const [count,setCount]=useState<number|null>(null);
 useEffect(()=>{const controller=new AbortController();fetch('/api/conversion-proof',{signal:controller.signal,cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{if(data?.usage==='live'&&Number.isSafeInteger(data.results)&&data.results>0)setCount(data.results)}).catch(()=>{});return ()=>controller.abort()},[]);
 return count===null?null:<p><strong>{count}</strong> {count===1?'visit brief':'visit briefs'} created in the past 7 days.</p>;
}
