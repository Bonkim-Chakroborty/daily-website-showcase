
let lang=localStorage.getItem('gn-lang')||'en';
function setLang(l){lang=l;localStorage.setItem('gn-lang',l);document.documentElement.lang=(l==='bn'?'bn':'en');
document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[l];});
document.querySelectorAll('[data-ph-en]').forEach(el=>{el.placeholder=el.dataset['ph'+(l==='bn'?'Bn':'En')];});
document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
setLang(lang);
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
burger.addEventListener('click',()=>links.classList.toggle('open'));
const modal=document.querySelector('.modal');
document.querySelectorAll('[data-modal-en]').forEach(c=>c.addEventListener('click',()=>{
document.getElementById('m-title').textContent=c.dataset['modalTitle'+(lang==='bn'?'Bn':'En')];
document.getElementById('m-body').textContent=c.dataset['modal'+(lang==='bn'?'Bn':'En')];
modal.classList.add('open');}));
document.querySelector('.modal-x').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open');});
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
document.querySelectorAll('[data-cat]').forEach(c=>c.style.display=(b.dataset.filter==='all'||c.dataset.cat===b.dataset.filter)?'':'none');}));
const form=document.querySelector('form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();document.querySelector('.success').style.display='block';form.reset();});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
