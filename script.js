const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('show');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'✕':'☰';});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks?.classList.remove('show');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰';}));
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealItems.forEach(el=>observer.observe(el));}else revealItems.forEach(el=>el.classList.add('visible'));
const progress=document.querySelector('.progress');
function updateQuest(){const max=document.documentElement.scrollHeight-window.innerHeight;const pct=max>0?Math.min(100,Math.round(window.scrollY/max*100)):100;if(progress)progress.style.width=pct+'%';const fill=document.querySelector('.xp-fill');if(fill)fill.style.width=pct+'%';const score=document.querySelector('.xp-score');if(score)score.textContent=pct+' XP';}
window.addEventListener('scroll',updateQuest,{passive:true});
if(!document.body.classList.contains('team-page')){const hud=document.createElement('aside');hud.className='game-hud';hud.innerHTML='<div class="hud-top"><span>PLAYER 01</span><span class="xp-score">0 XP</span></div><div class="xp-track"><div class="xp-fill"></div></div><div class="hud-caption">شريط التقدم في الرحلة</div>';document.body.appendChild(hud);}
const pal=document.createElement('div');pal.className='pixel-pal';pal.setAttribute('aria-hidden','true');pal.innerHTML='<div class="p-head"></div><div class="p-body"></div><i class="p-arm left"></i><i class="p-arm right"></i>';document.body.appendChild(pal);updateQuest();
