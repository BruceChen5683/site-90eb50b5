export async function contact(request, env) {
  const reply = (value, status) => Response.json(value, {status,headers:{'Cache-Control':'no-store'}});
  if(request.method !== 'POST') return reply({error:'method_not_allowed'},405);
  if(request.headers.get('Origin') && new URL(request.url).origin !== request.headers.get('Origin')) return reply({error:'origin_mismatch'},403);
  let data;
  try {const raw=await request.text(); if(raw.length>16000)return reply({error:'too_long'},413); data=JSON.parse(raw);}catch{return reply({error:'invalid_json'},400)}
  const email=String(data?.email??'').trim(), message=String(data?.message??'').trim();
  if(!/^\S+@\S+\.\S+$/.test(email)||email.length>254||!message||message.length>8000)return reply({error:'invalid_message'},400);
  const id='msg_'+crypto.randomUUID().replaceAll('-','').slice(-16);
  const path = typeof data.path === 'string' && /^\/(?!\/)[a-z0-9/_-]{0,180}$/i.test(data.path) ? data.path : '/contact/';
  try {
    const visit=(env.SHIPSITE_ENVIRONMENT==='preview' && request.headers.get('x-shipsite-qa-visit')) || request.headers.get('CF-Connecting-IP') || 'local';
    const now=Math.floor(Date.now()/1000), bucket=Math.floor(now/600);
    const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(bucket+':'+visit)))).map(n=>n.toString(16).padStart(2,'0')).join('');
    await env.DB.prepare('DELETE FROM contact_rate WHERE expires<=?').bind(now).run();
    const rate=await env.DB.prepare('INSERT INTO contact_rate(visitor,hits,expires) VALUES(?,1,?) ON CONFLICT(visitor) DO UPDATE SET hits=hits+1 WHERE hits<5 RETURNING hits').bind(key,(bucket+1)*600).first();
    if(!rate)return reply({error:'too_many_messages'},429);
    await env.DB.prepare('INSERT INTO shipsite_contact_messages(id,path,payload,created_at) VALUES(?,?,?,?)').bind(id,path,JSON.stringify({name:'',email,message}),new Date().toISOString()).run();return reply({ok:true,id},201);
  }catch{return reply({error:'unavailable'},503)}
}
