
const links=[...document.querySelectorAll('nav a')],drop=document.getElementById('drop'),bar=document.getElementById('bar'),bg=document.querySelector('.bg');
function upd(){const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;bar.style.width=y/max*100+'%';
let a=links[0];links.forEach(l=>{if(document.querySelector(l.hash).getBoundingClientRect().top<innerHeight*.4)a=l});if(y>=max-4)a=links.at(-1);
drop.style.left=a.offsetLeft+'px';drop.style.width=a.offsetWidth+'px'}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();

addEventListener('contextmenu',e=>e.preventDefault());addEventListener('dragstart',e=>e.preventDefault());
document.getElementById('q').addEventListener('input',e=>{const v=e.target.value.toLowerCase();document.querySelectorAll('.m').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(v))});
document.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{document.getElementById('t'+b.dataset.t).checked=true;document.getElementById('shots').scrollIntoView()});
document.querySelectorAll('.sw').forEach(b=>b.onclick=()=>document.documentElement.style.setProperty('--pink',b.dataset.c));

document.querySelectorAll('.srv code').forEach(x=>x.onclick=()=>{const t=x.dataset.ip||x.textContent;x.dataset.ip=t;navigator.clipboard.writeText(t).then(()=>{x.textContent='Скопировано';setTimeout(()=>x.textContent=t,1200)})});
