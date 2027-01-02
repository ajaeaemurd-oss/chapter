/* посещения: GoatCounter без cookie. Код – имя аккаунта, <код>.goatcounter.com; пока пусто, ничего не отправляется.
   Чужой скрипт не берём: он шлёт адрес целиком, а в /gift/?c=… лежит код подарка. Отсюда уходит только путь без «?…»,
   сайт-источник, ширина экрана и метка нажатой кнопки «скачать» */
(()=>{const код='chapterenglish';
 if(!код||location.hostname!=='chapterenglish.com'||navigator.webdriver||!navigator.sendBeacon)return;
 const send=o=>navigator.sendBeacon(`https://${код}.goatcounter.com/count?`+new URLSearchParams({...o,s:screen.width,rnd:Math.random().toString(36).slice(2,7)}));
 const page=()=>{let r='';try{const u=new URL(document.referrer);if(u.hostname!==location.hostname)r=u.origin+u.pathname}catch{}
  send({p:location.pathname.replace(/index\.html$/,''),t:document.title,r})};
 if(document.visibilityState==='visible')page();else document.addEventListener('visibilitychange',page,{once:true});
 const get=e=>{const a=e.target.closest?.('a[href*="apps.apple.com"],a[href*="play.google.com"]');if(!a||e.button>1)return;
  const u=new URL(a.href);send({p:'download '+(u.hostname.startsWith('play')?'android ':'ios ')+(u.searchParams.get('ct')||'site'),t:location.pathname,e:true})};
 document.addEventListener('click',get);document.addEventListener('auxclick',get);
})();
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* выбор языка закрывается нажатием мимо и клавишей Esc */
$$('.lng').forEach(l=>{document.addEventListener('click',e=>{if(!l.contains(e.target))l.open=false});l.addEventListener('keydown',e=>{if(e.key==='Escape'&&l.open){l.open=false;l.querySelector('summary').focus()}})});
/* шапка прилипла – под ней мягкая тень, чтобы белое не сливалось с белым */
$$('.stage .top').forEach(h=>{const go=()=>h.classList.toggle('up',scrollY>40);addEventListener('scroll',go,{passive:true});go()});
/* уровни: наведение мыши и клавиатура показывают уровень, нажатие ведёт на его страницу; тексты уже лежат в странице */
$$('.lv').forEach(s=>{
 const b=$$('[data-i]',s),t=$$('.tx article',s),a=$$('.arch img',s),f=$$('.arch .nf',s),c=s.dataset.c.split(' ');
 const go=i=>{b.forEach((e,k)=>{e.classList.toggle('on',k===i)});t.forEach((e,k)=>e.classList.toggle('on',k===i));a.forEach((e,k)=>e.classList.toggle('on',k===i));f.forEach((e,k)=>e.classList.toggle('on',k===i));s.style.setProperty('--p',c[i].slice(0,7));s.style.setProperty('--d',c[i].slice(7))};
 b.forEach((e,i)=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&go(i));e.addEventListener('focus',()=>go(i))});
});
/* карточки можно растащить мышью */
$$('.card').forEach(c=>{let x=0,y=0,p;
 c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;p=[e.clientX-x,e.clientY-y];c.setPointerCapture(e.pointerId);c.classList.add('drag');e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!p)return;x=e.clientX-p[0];y=e.clientY-p[1];c.style.setProperty('--dx',x+'px');c.style.setProperty('--dy',y+'px')});
 for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{p=null;c.classList.remove('drag')});
});
/* урок в телефоне: медленно листается сам; мышь над ним, палец или клавиатура – дальше листает человек.
   На телефоне до первого касания урок не перехватывает прокрутку страницы. */
$$('.les').forEach(l=>{let y=0,t=0,mine=false,see=false;
 const take=()=>{mine=true;l.classList.add('on')};
 l.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&take());l.addEventListener('click',take);l.addEventListener('wheel',take,{passive:true});l.addEventListener('focus',take);
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!l.contains(e.target))l.classList.remove('on')});
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const step=n=>{if(mine||!see)return;if(t)y+=Math.min(n-t,50)*.022;t=n;l.scrollTop=y;requestAnimationFrame(step)};
 setTimeout(()=>new IntersectionObserver(([e])=>{see=e.isIntersecting;t=0;if(see)requestAnimationFrame(step)}).observe(l),1500);
});
/* липкие экраны уровней: переход по уровню считаем сами, у прилипшего блока якорь не срабатывает */
$$('[data-pan]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const w=document.querySelector('.pans'),h=$$('.pan',w).slice(0,+a.dataset.pan).reduce((s,p)=>s+p.offsetHeight,0);scrollTo({top:w.getBoundingClientRect().top+scrollY+h})}));
$$('a[href^="#"]:not([data-pan])').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.hash);if(t){e.preventDefault();t.scrollIntoView()}}));
}
