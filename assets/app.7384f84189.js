const $=s=>document.querySelector(s);
const IM={"cafe": "/assets/img/bf5e36c4a8.webp", "bakery": "/assets/img/b97b26d5d4.webp", "cloud": "/assets/img/883f46f6c4.webp", "hotel": "/assets/img/71d1cb1776.webp", "corp": "/assets/img/e21e7172ea.webp"};
$("#mb").onclick=()=>{const o=$("#links").classList.toggle("open");$("#mb").setAttribute("aria-expanded",o)};
document.querySelectorAll("#links a").forEach(a=>a.addEventListener("click",()=>{$("#links").classList.remove("open");$("#mb").setAttribute("aria-expanded",false)}));
let pkgNote="";
document.addEventListener("click",e=>{const a=e.target.closest("[data-pkg],[data-quote]");if(a)pkgNote=a.dataset.pkg?"Interested in: "+a.dataset.pkg+" package":"Interested in: Custom quote"});
const f=$("#f"),st=$("#status");let last=0;const T0=Date.now(),clean=x=>x.replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,600);f.querySelectorAll("input,textarea").forEach(i=>{if(!(i.maxLength>0))i.maxLength=i.tagName==="TEXTAREA"?800:200});
f.addEventListener("submit",e=>{e.preventDefault();
if(f.hp.value||Date.now()-T0<3000)return;
if(Date.now()-last<20000)return;
let ok=true;const set=(n,m)=>{f[n].parentElement.querySelector(".err").textContent=m;if(m)ok=false};
set("name",f.name.value.trim().length<2?"Please enter your name.":"");
set("biz",f.biz.value.trim().length<2?"Please enter your business name or type.":"");
set("phone",/^[+()\d\s-]{8,16}$/.test(f.phone.value.trim())?"":"Enter a valid phone number.");
set("email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())?"":"Enter a valid email address.");
if(!ok){st.style.display="block";st.textContent="Please fix the highlighted fields.";return}
if(((f.goals.value+" "+f.notes.value+" "+f.feat.value).match(/https?:\/\/|www\./gi)||[]).length>2){st.style.display="block";st.textContent="Please remove extra links from your message.";return}
last=Date.now();
const v=n=>clean(f[n].value)||"-";
const msg=`Hello YourWeb Team,\n\nI would like to book a free consultation for a website project. Please find my details below:\n\nName: ${v("name")}\nBusiness: ${v("biz")}\nPhone: ${v("phone")}\nEmail: ${v("email")}\nExisting website: ${v("site")}\nProject goals: ${v("goals")}\nPages/features needed: ${v("feat")}\nBudget: ${f.budget.value}\nPreferred launch date: ${v("launch")}\nAdditional notes: ${v("notes")}${pkgNote?"\n"+pkgNote:""}\n\nKindly get back to me at your earliest convenience. Thank you.`;
const url="https://wa.me/919930090472?text="+encodeURIComponent(msg);
const mailUrl="https://mail.google.com/mail/?view=cm&fs=1&to=yourweb1@gmail.com&su="+encodeURIComponent("Website Consultation Request – "+v("biz"))+"&body="+encodeURIComponent(msg+"\n\nKind regards,\n"+v("name"));
st.style.display="block";st.innerHTML=`Your enquiry is ready, but <strong>not sent yet</strong>. <a href="${url}" target="_blank" rel="noopener noreferrer">Open WhatsApp to send it</a>, or <a href="${mailUrl}" target="_blank" rel="noopener noreferrer">send it by Gmail</a>.`;
window.open(url,"_blank","noopener");
});

;
/* hero headline: word-by-word reveal */
(function(){const c={i:0};(function s(n){[...n.childNodes].forEach(k=>{if(k.nodeType===3){const fr=document.createDocumentFragment();k.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.append(" ");return}const w=document.createElement("span");w.className="w";const x=document.createElement("span");x.style.setProperty("--i",c.i++);x.textContent=t;w.append(x);fr.append(w)});k.replaceWith(fr)}else if(k.nodeType===1)s(k)})})($(".hero h1"))})();
/* hero image strip (same images as the concept cards) */
{const t=[IM.hotel,IM.bakery,IM.cafe,IM.cloud,IM.corp].map(s=>`<img src="${s}" alt="" width="250" height="165" loading="lazy">`).join("");$("#mq").innerHTML=t+t}
/* scroll progress + header state */
const hd=$("header"),pb=$("#pb");
function onScroll(){const h=document.documentElement.scrollHeight-innerHeight;pb.style.transform=`scaleX(${h>0?scrollY/h:0})`;hd.classList.toggle("sc",scrollY>24)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
/* scroll reveal with stagger */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll("section:not(.hero) :is(.eyebrow,h2,.lead,.card,.steps>div,#fq details,.scroll)").forEach(el=>{el.classList.add("rv");el.style.transitionDelay=Math.min([...el.parentNode.children].indexOf(el),5)*70+"ms";io.observe(el)});
/* 3D tilt on concept images (mouse only) */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".cm").forEach(m=>{m.addEventListener("pointermove",e=>{const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;m.style.transform=`perspective(800px) rotateY(${x*9}deg) rotateX(${-y*9}deg) scale(1.03)`});m.addEventListener("pointerleave",()=>m.style.transform="")});
/* lightbox */
const lb=$("#lb");document.addEventListener("click",e=>{const b=e.target.closest(".cm");if(!b)return;const im=b.querySelector("img");$("#lb img").src=im.src;$("#lb img").alt=im.alt;$("#lb p").textContent=im.alt;lb.showModal()});
lb.addEventListener("click",()=>lb.close());

;
/* Email links: Gmail compose on desktop, Gmail app / default mail app on phones */
document.addEventListener("click",function(e){
const a=e.target.closest('a[href*="mail.google.com/mail/"]');if(!a)return;
let u;try{u=new URL(a.getAttribute("href").replace(/&amp;/g,"&"))}catch(x){return}
const to=u.searchParams.get("to")||"",su=u.searchParams.get("su")||"",body=u.searchParams.get("body")||"";
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),android=/Android/i.test(ua);
if(!ios&&!android)return;
e.preventDefault();
const q="subject="+encodeURIComponent(su)+"&body="+encodeURIComponent(body);
const mailto="mailto:"+to+"?"+q;
if(ios){
let left=false;const onHide=()=>{left=true};document.addEventListener("visibilitychange",onHide,{once:true});
location.href="googlegmail:///co?to="+encodeURIComponent(to)+"&"+q;
setTimeout(()=>{if(!left&&!document.hidden)location.href=mailto},1200);
}else{location.href=mailto}
});

;(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const V=["left","right","zoom","flip","blur"];
$$(".rv").forEach((e,i)=>{if(!e.dataset.a)e.dataset.a=e.matches("h2,.eyebrow,.lead")?"blur":V[i%5]});
$$("h2").forEach(h=>h.classList.add("rvh"));
const io2=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io2.unobserve(x.target)}}),{threshold:.15});$$(".rv,h2").forEach(e=>io2.observe(e));
const h1=$(".hero h1");if(h1&&!rm){let n=0;(function w(el){[...el.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const s=document.createElement("span");s.className="wd";s.style.setProperty("--i",n++);s.textContent=t;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1)w(c)})})(h1)}
const hp=$(".hero p");if(hp){const W=["restaurants","cafés","hotels","retailers","service providers","your business"],b=$("#rw");let i=0,j=0,d=0;
if(rm)b.textContent=W[0];else(function t(){const w=W[i];j+=d?-1:1;b.textContent=w.slice(0,j);let ms=d?40:85;if(!d&&j===w.length){d=1;ms=1400}else if(d&&j===0){d=0;i=(i+1)%W.length;ms=300}setTimeout(t,ms)})()}
const hero=$(".hero"),orbs=[];if(hero&&innerWidth>820)[[110,"8%","12%"],[170,"78%","58%"],[70,"60%","6%"]].forEach(([s,l,t],k)=>{const o=document.createElement("div");o.className="orb";o.style.cssText=`width:${s}px;height:${s}px;left:${l};top:${t}`;hero.prepend(o);orbs.push([o,.12+k*.07])});
if(!rm)addEventListener("scroll",()=>requestAnimationFrame(()=>orbs.forEach(([o,s])=>o.style.translate="0 "+scrollY*s*-1+"px")),{passive:true});
document.addEventListener("click",e=>{const b=e.target.closest(".btn");if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),p=document.createElement("span");p.className="rp";p.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(p);setTimeout(()=>p.remove(),650)});
if(fine&&!rm){const sp=document.createElement("div");sp.id="spot";document.body.append(sp);addEventListener("mousemove",e=>{sp.style.opacity=1;sp.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
document.addEventListener("mouseover",e=>{const c=e.target.closest(".card,.founder,.cm,.cfg-r");if(!c||c._t)return;c._t=1;const mv=ev=>{const r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;c.classList.add("tl-on");c.style.setProperty("--ry",(x-.5)*10+"deg");c.style.setProperty("--rx",(.5-y)*10+"deg");c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")};c.addEventListener("mousemove",mv);c.addEventListener("mouseleave",()=>{c.classList.remove("tl-on");c.style.cssText=c.style.cssText.replace(/--(rx|ry|mx|my):[^;]+;?/g,"")})});
$$(".btn").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.left-r.width/2)*.2+"px "+(e.clientY-r.top-r.height/2)*.28+"px"});b.addEventListener("mouseleave",()=>b.style.translate="")})}
const L=$$(".links a[href^='#']"),S=L.map(a=>$(a.getAttribute("href"))).filter(Boolean);
if(S.length){const sp2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;L.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id))}}),{rootMargin:"-40% 0px -55% 0px"});S.forEach(s=>sp2.observe(s))}
$$("img").forEach(i=>i.decoding="async");
const lk=$("#links"),mb=$("#mb");if(lk&&mb){const bk=document.createElement("div");bk.id="mbk";document.body.append(bk);let tm,was=false;
new MutationObserver(()=>{const o=lk.classList.contains("open");if(o===was)return;was=o;bk.classList.toggle("on",o);clearTimeout(tm);lk.classList.remove("settled");if(o)tm=setTimeout(()=>lk.classList.add("settled"),1000)}).observe(lk,{attributes:true,attributeFilter:["class"]});
const close=()=>{lk.classList.remove("open");mb.setAttribute("aria-expanded",false)};bk.addEventListener("click",close);addEventListener("keydown",e=>e.key==="Escape"&&close());addEventListener("resize",()=>innerWidth>820&&close())}

{const w=$("#wab");if(w){let tm;const hide=()=>{clearTimeout(tm);w.classList.remove("show");setTimeout(()=>w.hidden=true,450)};
setTimeout(()=>{w.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("show")));setTimeout(()=>w.classList.add("typed"),1800);tm=setTimeout(hide,16000)},7000);
w.querySelector(".wa-x").addEventListener("click",hide)}}
})();
