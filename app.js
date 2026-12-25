let me,all=false,op,qrDone=false;
function render(){
  $('points').textContent=me.points.toLocaleString('en');
  const items=me.history.slice(0,all?999:4).map(l=>row(label(l),when(l.at)));
  $('history').replaceChildren(...(items.length?items:[row('لا يوجد نشاط بعد. اعرض بطاقتك عند أول شراء.','')]));
  $('stamps').replaceChildren(...Array.from({length:me.goal},(_,i)=>{const d=document.createElement('div');d.className='stamp'+(i<me.stamps?' on':'');d.innerHTML='<i>☕</i>'+(i+1);return d}));
  $('progress').textContent=me.stamps>=me.goal?'قهوتك المجانية جاهزة':`${me.stamps} من ${me.goal} أختام`;
  $('redeem').disabled=me.stamps<me.goal;
  $('code').textContent=me.id;
  if(!qrDone&&window.QRCode){new QRCode($('qr'),{text:me.id,width:170,height:170});qrDone=true}
}
async function load(){
  try{
    const id=localStorage.getItem('card');
    try{me=id?await api('me',{id}):await api('join')}
    catch(e){if(e.status!==404)throw e;me=await api('join')}
    localStorage.setItem('card',me.id);render();
  }catch(e){$('note').textContent='تعذر الاتصال بالخادم. أعد تحميل الصفحة.'}
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{
  ['home','rewards','card'].forEach(s=>$('p-'+s).classList.toggle('active',s===b.dataset.go));
  document.querySelectorAll('nav button').forEach(n=>n.setAttribute('aria-current',n.dataset.go===b.dataset.go));
});
$('use').onclick=()=>$('note').textContent='المكافأة الوحيدة: قهوة مجانية عند إتمام 5 أختام. نقاطك سجل لمشترياتك.';
$('all').onclick=()=>{all=!all;render()};
$('search').oninput=e=>{const hit='قهوة مجانية'.includes(e.target.value.trim());$('reward').hidden=!hit;$('none').hidden=hit};
$('redeem').onclick=()=>{op=newOp();$('pin').value='';$('err').textContent='';$('dlg').showModal()};
$('form').onsubmit=async e=>{e.preventDefault();
  try{me=await api('redeem',{id:me.id,pin:$('pin').value,opId:op});render();$('dlg').close()}
  catch(x){$('err').textContent=x.message}
  $('pin').value='';
};
load();setInterval(()=>{if(me)load()},8000);
