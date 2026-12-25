async function api(name,body={}){
  const r=await fetch('/api/'+name,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await r.json();if(!r.ok)throw Object.assign(new Error(d.error),{status:r.status});return d;
}
const newOp=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
const $=id=>document.getElementById(id);
const row=(a,b)=>{const li=document.createElement('li');for(const t of[a,b]){const s=document.createElement('span');s.textContent=t;li.append(s)}return li};
const when=s=>new Date(s).toLocaleString('ar',{dateStyle:'short',timeStyle:'short'});
const label=l=>l.type==='redeem'?'صرف قهوة مجانية':`فاتورة ${l.invoice}: +${l.points} نقطة${l.stamp?' وختم':''}`;
