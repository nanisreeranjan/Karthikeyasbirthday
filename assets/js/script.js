const pages=[...document.querySelectorAll('.screen')], bars=[...document.querySelectorAll('#progress span')];
let index=0;
function seedCosmos(){
  pages.forEach(page=>{
    for(let i=0;i<22;i++){
      const star=document.createElement('i');star.className='cosmic-star';
      star.style.setProperty('--x',(Math.random()*96+2)+'%');
      star.style.setProperty('--y',(Math.random()*100)+'%');
      star.style.setProperty('--dur',(5+Math.random()*9)+'s');
      star.style.setProperty('--drift',(Math.random()*50-25)+'px');
      star.style.animationDelay=(-Math.random()*12)+'s';page.appendChild(star);
    }
    for(let i=0;i<5;i++){
      const orb=document.createElement('i');orb.className='cosmic-orb';
      orb.style.setProperty('--x',(Math.random()*90+5)+'%');
      orb.style.setProperty('--y',(Math.random()*90+5)+'%');
      orb.style.setProperty('--dur',(7+Math.random()*8)+'s');
      orb.style.animationDelay=(-Math.random()*8)+'s';page.appendChild(orb);
    }
  });
  document.querySelectorAll('.photo-card').forEach((card,i)=>card.style.setProperty('--card-i',i));
}
function show(n){
 index=Math.max(0,Math.min(pages.length-1,n));
 pages.forEach((p,i)=>p.classList.toggle('active',i===index));
 bars.forEach((b,i)=>b.classList.toggle('on',i===index));
 document.getElementById('controls').classList.toggle('show',index!==0);
 document.getElementById('progress').classList.toggle('show',index!==0);
 document.getElementById('back').style.visibility=index===1?'hidden':'visible';
 document.getElementById('next').textContent=index===pages.length-1?'Replay magic ↻':'Next →';
 window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('back').addEventListener('click',()=>show(index-1));
document.getElementById('next').addEventListener('click',()=>show(index===pages.length-1?0:index+1));
const env=document.getElementById('envelope');
function openEnvelope(){
 if(env.classList.contains('open'))return;
 env.classList.add('open');
 setTimeout(()=>show(1),1050);
}
env.addEventListener('click',openEnvelope);
env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnvelope()}});
seedCosmos();
