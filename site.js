{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noopener'});
// pictures in a row
const row=$('.strip'),step=[...document.querySelectorAll('.step button')];
const ends=()=>{step[0].disabled=row.scrollLeft<4;step[1].disabled=row.scrollLeft>row.scrollWidth-row.clientWidth-4};
step.forEach(b=>b.onclick=()=>row.scrollBy({left:b.dataset.d*(row.children[1].offsetLeft-row.children[0].offsetLeft),behavior:still?'auto':'smooth'}));
row.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);ends();
// the film: plays only while it's on screen, silent until asked
const v=$('.film video'),hear=$('#hear'),stop=$('#stop');let off=still,near=false;
const pick=()=>{const n=innerWidth/innerHeight>=1?'wide':'tall';if(v.dataset.n===n)return;
 const on=v.dataset.n&&!v.paused,t=v.currentTime;v.dataset.n=n;v.poster=`pictures/film-${n}.jpg`;if(near){v.src=`pictures/film-${n}.mp4`;if(t)v.currentTime=t;if(on)v.play().catch(label);label()}};
const label=()=>{hear.textContent=v.muted?'Hear it':'Mute';stop.textContent=v.paused?'Play':'Pause'};
hear.onclick=()=>{v.muted=!v.muted;if(!v.muted){off=false;v.currentTime=0;v.play().catch(label)}label()};
stop.onclick=()=>{off=!v.paused;v.paused?v.play().catch(label):v.pause()};
v.onplay=v.onpause=label;label();pick();addEventListener('resize',pick);
// nothing is downloaded until the film is nearly on screen
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){near=true;o.disconnect();v.src=`pictures/film-${v.dataset.n}.mp4`;if(!off)v.play().catch(label)}},{rootMargin:'300px'}).observe(v);
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(near&&!off)v.play().catch(label)}else v.pause()},{threshold:.25}).observe(v);
// her line down the hill, with a gate at each note
$('.tune g').innerHTML=[[96,40],[232,58],[372,106],[508,80],[640,34],[772,76],[908,112],[1036,92],[1150,56]].map(([x,y],i)=>`<g transform="translate(${x} ${y})" stroke="#2a1c45" stroke-width="2.6" stroke-linecap="round"><path style="stroke:#2a1c45" d="M-15 12V-22M15 12V-22"/><path style="stroke:none" fill="${i%2?'#e0663a':'#472247'}" d="M-15-22l15 5-15 6zM15-22l15 5-15 6z"/></g>`).join('');
// each painting: a little depth as you scroll, and a few flakes
document.querySelectorAll('.scene').forEach(s=>{
 const c=s.querySelector('canvas'),x=c.getContext('2d');let on=false,w,h,f=[];
 const size=()=>{w=c.width=s.clientWidth;h=c.height=s.clientHeight;f=Array.from({length:Math.min(70,w/9|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*1.9,v:9+Math.random()*20,p:Math.random()*6}))};
 size();addEventListener('resize',()=>{if(s.clientWidth!==w)size()});
 const draw=t=>{x.clearRect(0,0,w,h);x.fillStyle='#fff';for(const k of f){x.globalAlpha=.3+k.r*.25;x.beginPath();x.arc(k.x+Math.sin(t/1700+k.p)*9,(k.y+k.v*t/1000)%h,k.r,0,7);x.fill()}};
 const go=t=>{if(!on)return;if(s.clientWidth!==w||Math.abs(s.clientHeight-h)>2)size();draw(t);const d=Math.max(-1,Math.min(1,s.getBoundingClientRect().top/innerHeight));s.style.setProperty('--a',(-d*3.2).toFixed(2)+'%');s.style.setProperty('--b',(Math.max(0,d)*1.2).toFixed(2)+'%');requestAnimationFrame(go)};
 if(still)draw(0);else new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)requestAnimationFrame(go)}).observe(s);
});
}
