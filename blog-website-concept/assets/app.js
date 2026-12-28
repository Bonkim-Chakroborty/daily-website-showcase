let lang=localStorage.getItem('qi-lang')||'en';
function setLang(l){lang=l;localStorage.setItem('qi-lang',l);document.documentElement.lang=(l==='bn'?'bn':'en');
document.querySelectorAll('[data-en]').forEach(el=>{if(el.dataset[l])el.textContent=el.dataset[l];});
document.querySelectorAll('[data-ph-en]').forEach(el=>{el.placeholder=l==='bn'?el.dataset.phBn:el.dataset.phEn;});
document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
setLang(lang);
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
if(burger)burger.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
document.querySelectorAll('.save').forEach(b=>b.addEventListener('click',()=>{
 const on=b.classList.toggle('saved');b.setAttribute('aria-pressed',on);
 b.dataset.en=on?'Saved':'Save';b.dataset.bn=on?'সেভ হয়েছে':'সেভ করুন';b.textContent=on?(lang==='bn'?'সেভ হয়েছে':'Saved'):(lang==='bn'?'সেভ করুন':'Save');}));
let activeFilter='all';
function applyFilters(){const q=(document.getElementById('search')?.value||'').trim().toLowerCase();let visible=0;
 document.querySelectorAll('#article-grid [data-cat]').forEach(c=>{
  const ok=(activeFilter==='all'||c.dataset.cat===activeFilter)&&(!q||c.dataset.search.includes(q));
  c.style.display=ok?'':'none';if(ok)visible++;});
 const empty=document.getElementById('empty');if(empty)empty.style.display=visible?'none':'block';}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 activeFilter=b.dataset.filter;applyFilters();}));
const search=document.getElementById('search');if(search)search.addEventListener('input',applyFilters);
document.querySelectorAll('form.demo-form').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault();const s=form.parentElement.querySelector('.success')||form.querySelector('.success');
 if(s)s.style.display='block';form.reset();}));
const bar=document.getElementById('progress-bar');
if(bar)addEventListener('scroll',()=>{const h=document.documentElement;
 bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
