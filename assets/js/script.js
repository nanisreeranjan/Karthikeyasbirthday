const pages=[...document.querySelectorAll('.screen')], bars=[...document.querySelectorAll('#progress span')];
let index=0;
function show(n){
 index=Math.max(0,Math.min(pages.length-1,n));
 pages.forEach((p,i)=>p.classList.toggle('active',i===index));
 bars.forEach((b,i)=>b.classList.toggle('on',i===index));
 document.getElementById('controls').classList.toggle('show',index!==0);
 document.getElementById('progress').classList.toggle('show',index!==0);
 document.getElementById('back').style.visibility=index===1?'hidden':'visible';
 document.getElementById('next').textContent=index===pages.length-1?'Start again ↻':'Next →';
 window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('back').addEventListener('click',()=>show(index-1));
document.getElementById('next').addEventListener('click',()=>show(index===pages.length-1?0:index+1));
const env=document.getElementById('envelope');
function openEnvelope(){if(env.classList.contains('open'))return;env.classList.add('open');setTimeout(()=>show(1),1050)}
env.addEventListener('click',openEnvelope);
env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnvelope()}});