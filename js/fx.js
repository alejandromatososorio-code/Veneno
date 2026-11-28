/* js/fx.js · efectos de std y full (se carga solo si el nivel no es lite) */
(function(){"use strict";const E=window.Estudio;if(!E)return;const {$,$$,safe,loop,reduced,fineHover,nivel}=E;

/* E14 titular por palabras (std) */
function initSplit(){const hs=$$("[data-split]").filter(h=>h.getBoundingClientRect().top>innerHeight*.9);if(!hs.length)return;let k=0;
function dividir(n){[...n.childNodes].forEach(c=>{
if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;
if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(" "));return}
const w=document.createElement("span"),i=document.createElement("span");w.className="w";i.textContent=p;i.style.setProperty("--i",k++%12);w.appendChild(i);f.appendChild(w)});
n.replaceChild(f,c)}else if(c.nodeType===1&&c.tagName!=="BR")dividir(c)})}
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.2}):null;
hs.forEach(h=>{k=0;dividir(h);h.classList.add("split");io?io.observe(h):h.classList.add("on")});
setTimeout(()=>hs.forEach(h=>{if(h.getBoundingClientRect().top<innerHeight)h.classList.add("on")}),4000)}

/* E17 parallax suave (std) */
function initParallax(){if(reduced)return;const it=$$("[data-parallax]").map(el=>({el,v:parseFloat(el.dataset.parallax)||.08,on:false}));if(!it.length)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{const o=it.find(i=>i.el===e.target);if(o)o.on=e.isIntersecting}),{rootMargin:"100px"});it.forEach(o=>io.observe(o.el));
let y=-1;loop.add(()=>{if(scrollY===y)return;y=scrollY;it.forEach(o=>{if(!o.on)return;const r=o.el.getBoundingClientRect(),d=(r.top+r.height/2-innerHeight/2)*o.v;
o.el.style.transform="translate3d(0,"+Math.max(-40,Math.min(40,-d)).toFixed(1)+"px,0)"})})}

/* E21 fondo shader WebGL sin librerías (full): líquido burdeos en la portada */
function initShader(){const cv=$("canvas[data-shader]");if(!cv||reduced)return;
const gl=cv.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!gl)return;
const vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
fs="precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a;uniform vec3 b;uniform vec3 g;"+
"void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u*vec2(r.x/r.y,1.)*3.;"+
"float v=.5+.25*sin(q.x*1.3+t*.25)+.25*sin(q.y*1.7-t*.2+sin(q.x*.9+t*.15)*1.6);"+
"vec3 c=mix(g,mix(a,b,u.x),smoothstep(.2,1.,v));gl_FragColor=vec4(c,1.);}";
const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),hex=h=>{h=h.replace("#","");return[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)};
gl.uniform3fv(U("a"),hex(cv.dataset.a||"#6F293F"));gl.uniform3fv(U("b"),hex(cv.dataset.b||"#9A3753"));gl.uniform3fv(U("g"),hex(cv.dataset.bg||"#090909"));
const dpr=Math.min(devicePixelRatio||1,1.25),t0=performance.now();let vis=true;
function size(){const w=Math.max(2,Math.round(cv.clientWidth*dpr*.6)),h=Math.max(2,Math.round(cv.clientHeight*dpr*.6));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(cv);
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();cv.classList.remove("on")});
loop.add(ts=>{if(!vis||document.hidden)return;size();gl.uniform2f(U("r"),cv.width,cv.height);gl.uniform1f(U("t"),(ts-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3)});
cv.classList.add("on")}

/* E23 partículas de canvas (full): aquí caen como gotas en el frasco VIP */
function initParticulas(){const cv=$("canvas[data-particulas]");if(!cv||reduced)return;const x=cv.getContext("2d");if(!x)return;
const N=Math.min(60,+cv.dataset.n||40),col=cv.dataset.color||"#9A3753",col2=cv.dataset.color2||"#C6A77B",P=[],dpr=Math.min(devicePixelRatio||1,1.5);let w=0,h=0,vis=true;
function size(){w=cv.clientWidth;h=cv.clientHeight;cv.width=Math.max(1,w*dpr);cv.height=Math.max(1,h*dpr);x.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener("resize",size);
for(let i=0;i<N;i++)P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.6,v:Math.random()*.5+.15,a:Math.random()*.5+.25,g:i%5===0});
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(cv);
loop.add(()=>{if(!vis||document.hidden)return;x.clearRect(0,0,w,h);
for(const p of P){p.y+=p.v;if(p.y>h+6){p.y=-6;p.x=Math.random()*w}
x.fillStyle=p.g?col2:col;x.globalAlpha=p.a;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
x.globalAlpha=p.a*.35;x.fillRect(p.x-.4,p.y-p.r*5,.8,p.r*5)}
x.globalAlpha=1});
cv.classList.add("on")}

/* un solo bucle por pantalla: la cinta se pausa mientras el líquido de la portada se ve */
function initPausaCinta(){const hero=$(".hero");if(!hero||!$("canvas[data-shader]")||reduced||!("IntersectionObserver" in window))return;
new IntersectionObserver(es=>document.documentElement.classList.toggle("hero-on",es[0].isIntersecting)).observe(hero)}

safe(initSplit,"split");safe(initParallax,"parallax");
if(nivel==="full"){safe(initShader,"shader");safe(initParticulas,"particulas");safe(initPausaCinta,"pausa-cinta")}
})();
