const pages=[...document.querySelectorAll('.screen')];
const bars=[...document.querySelectorAll('#progress span')];
const env=document.getElementById('envelope');
let index=0;
function prepareGallery(){
  document.querySelectorAll('.photo-card').forEach((card,i)=>card.style.setProperty('--card-i',i));
}
function show(n){
  index=Math.max(0,Math.min(pages.length-1,n));
  // Returning to the opening page must restore the sealed envelope.
  if(index===0) env.classList.remove('open');
  pages.forEach((page,i)=>page.classList.toggle('active',i===index));
  bars.forEach((bar,i)=>bar.classList.toggle('on',i===index));
  document.getElementById('controls').classList.toggle('show',index!==0);
  document.getElementById('progress').classList.toggle('show',index!==0);
  document.getElementById('back').style.visibility=index===1?'hidden':'visible';
  document.getElementById('next').textContent=index===pages.length-1?'Replay magic ↻':'Next →';
  window.scrollTo(0,0);
}
document.getElementById('back').addEventListener('click',()=>show(index-1));
document.getElementById('next').addEventListener('click',()=>show(index===pages.length-1?0:index+1));
function openEnvelope(){
  if(env.classList.contains('open'))return;
  env.classList.add('open');
  window.setTimeout(()=>show(1),650);
}
env.addEventListener('click',openEnvelope);
env.addEventListener('keydown',event=>{
  if(event.key==='Enter'||event.key===' '){event.preventDefault();openEnvelope();}
});
prepareGallery();
