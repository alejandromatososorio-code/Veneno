/* js/main.js · carga inicial: nivel de efectos, puerta +18, nav, menú, reveal */
(function(){"use strict";
const $=(s,c)=>(c||document).querySelector(s),$$=(s,c)=>[...(c||document).querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fineHover=matchMedia("(hover:hover) and (pointer:fine)").matches;
const safe=(fn,n)=>{try{fn()}catch(e){console.warn("["+n+"]",e)}};
const MARCA={nombre:"Veneno",whatsapp:"5359491233",telegram:"tveneno"}; // datos del negocio, un solo sitio
// Bucle compartido (G12): todos los efectos animados se cuelgan de aquí
const loop=(()=>{const fs=[];let on=0;function t(ts){fs.slice().forEach(f=>f(ts));if(fs.length)requestAnimationFrame(t);else on=0}
return{add(f){if(fs.indexOf(f)<0)fs.push(f);if(!on){on=1;requestAnimationFrame(t)}},del(f){const i=fs.indexOf(f);if(i>=0)fs.splice(i,1)}}})();
const cargar=(src,ok)=>{const s=document.createElement("script");s.src=src;s.async=true;s.onload=ok||null;s.onerror=()=>console.warn("[cargar]",src);document.head.appendChild(s)};
// Nivel de efectos: lite (solo CSS) · std (+JS ligero) · full (+canvas/WebGL). Prueba en tu móvil con ?fx=lite|std|full
function elegirNivel(){const f=new URLSearchParams(location.search).get("fx");if(/^(lite|std|full)$/.test(f))return{n:f,forzado:true};
const nv=navigator,c=nv.connection||{},m=nv.deviceMemory||4,k=nv.hardwareConcurrency||4;
if(c.saveData||/2g/.test(c.effectiveType||"")||m<=2)return{n:"lite"};
return{n:(m>=6&&k>=6&&fineHover)?"full":"std"}}
function sondeo(cb){let n=0,last=0,sum=0;(function f(t){if(last){sum+=t-last;n++}last=t;n<20?requestAnimationFrame(f):cb(sum/n)})(performance.now())}
function arrancarFx(n){document.documentElement.dataset.fx=n;window.Estudio={$,$$,safe,loop,reduced,fineHover,nivel:n,cargar,MARCA};if(n!=="lite")cargar("js/fx.js")}
function decidirNivel(){const e=elegirNivel();if(e.forzado||e.n==="lite")return arrancarFx(e.n);
const run=()=>setTimeout(()=>sondeo(ms=>arrancarFx(ms>34?"lite":(ms>22&&e.n==="full")?"std":e.n)),400);
document.readyState==="complete"?run():addEventListener("load",run,{once:true})}
/* ===== E1 reveal · E8 imagen que se destapa ===== */
function initReveal(){const els=$$("[data-reveal],[data-mask]"),T=new Map();
if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("on"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){T.get(e.target).classList.add("on");io.unobserve(e.target)}}),{threshold:.01,rootMargin:"0px 0px -2% 0px"});
els.forEach(e=>{const o=e.hasAttribute("data-mask")?e.parentElement:e;T.set(o,e);io.observe(o)});
setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add("on")}),3000)}
/* ===== E2 menú sólido + botón flotante del móvil ===== */
function initNav(){const n=$(".nav");if(!n)return;
const f=()=>{n.classList.toggle("is-scrolled",scrollY>80);document.body.classList.toggle("pasa",scrollY>600)};f();addEventListener("scroll",f,{passive:true})}
/* ===== E3 menú móvil a pantalla completa ===== */
function initMenu(){const b=$("[data-menu]"),m=$(".nav-mobile");if(!b||!m)return;
const t=o=>{m.setAttribute("aria-hidden",!o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Cerrar menú":"Abrir menú")};
b.addEventListener("click",()=>t(m.getAttribute("aria-hidden")!=="false"));
m.addEventListener("click",e=>{if(e.target.closest("a"))t(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&m.getAttribute("aria-hidden")==="false"){t(false);b.focus()}});
matchMedia("(min-width:720px)").addEventListener("change",e=>{if(e.matches)t(false)})}
/* ===== Puerta +18 (G13: dialog.showModal) ===== */
function initEdad(){const d=$("#gate");if(!d)return;let ok=false;
try{ok=sessionStorage.getItem("v18")==="1"}catch(e){}
if(ok)return;
if(d.showModal)d.showModal();else d.setAttribute("open","");
d.addEventListener("cancel",e=>e.preventDefault());
$("#yes").addEventListener("click",()=>{try{sessionStorage.setItem("v18","1")}catch(e){}
if(d.close)d.close();else d.removeAttribute("open")})}
function boot(){safe(initEdad,"edad");safe(initNav,"nav");safe(initMenu,"menu");safe(initReveal,"reveal");safe(decidirNivel,"nivel")}
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
