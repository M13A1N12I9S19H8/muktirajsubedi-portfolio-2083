(()=>{
const root=document.documentElement,tb=document.getElementById('themeToggle'),mb=document.getElementById('menuToggle'),nav=document.getElementById('primaryNav'),meta=document.querySelector('meta[name="theme-color"]');
const apply=t=>{root.dataset.theme=t;tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');meta&&meta.setAttribute('content',t==='dark'?'#171e1b':'#f4f1ea')};
const saved=()=>{try{return!!localStorage.getItem('mrs-theme')}catch(_){return false}};
apply(root.dataset.theme||'light');
tb.addEventListener('click',()=>{const n=root.dataset.theme==='dark'?'light':'dark';apply(n);try{localStorage.setItem('mrs-theme',n)}catch(_){}});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',e=>{if(!saved())apply(e.matches?'dark':'light')});
const menu=(o,f)=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close navigation':'Open navigation');if(!o&&f)mb.focus()};
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))menu(false,true)});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!mb.contains(e.target))menu(false)});
matchMedia('(max-width: 850px)').addEventListener?.('change',e=>{if(!e.matches)menu(false)});
document.getElementById('year').textContent=new Date().getFullYear();
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.05});
 items.forEach(i=>io.observe(i));
}else items.forEach(i=>i.classList.add('in'));
})();
