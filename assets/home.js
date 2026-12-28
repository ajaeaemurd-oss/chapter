{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* уровни: мышь открывает наведением, палец и клавиатура – нажатием; тексты уже лежат в странице */
$$('.lv').forEach(s=>{
 const b=$$('[data-i]',s),t=$$('.tx article',s),a=$$('.arch img',s),f=$$('.arch .nf',s),c=s.dataset.c.split(' ');
 const go=i=>{b.forEach((e,k)=>{e.classList.toggle('on',k===i);e.setAttribute('aria-pressed',k===i)});t.forEach((e,k)=>e.classList.toggle('on',k===i));a.forEach((e,k)=>e.classList.toggle('on',k===i));f.forEach((e,k)=>e.classList.toggle('on',k===i));s.style.setProperty('--p',c[i].slice(0,7));s.style.setProperty('--d',c[i].slice(7))};
 b.forEach((e,i)=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&go(i));e.addEventListener('click',()=>go(i))});
});
/* карточки можно растащить мышью */
$$('.card').forEach(c=>{let x=0,y=0,p;
 c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;p=[e.clientX-x,e.clientY-y];c.setPointerCapture(e.pointerId);c.classList.add('drag');e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!p)return;x=e.clientX-p[0];y=e.clientY-p[1];c.style.setProperty('--dx',x+'px');c.style.setProperty('--dy',y+'px')});
 for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{p=null;c.classList.remove('drag')});
});
/* живой телефон */
$$('.dev').forEach(d=>{const T=$$('.task',d),z=d.closest('.hero')||d;
T.forEach((t,i)=>$$('button',t).forEach(b=>b.addEventListener('click',()=>{
 const say=t.querySelector('.say');if(t.dataset.end)return;
 if(!b.hasAttribute('data-ok')){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');say.textContent='Не то. Попробуйте ещё раз';return}
 t.dataset.end=1;b.classList.add('yes');say.textContent='Верно!';d.querySelector('.prog s').style.setProperty('--pr',(i+1)/3*100+'%');
 setTimeout(()=>{t.hidden=true;T[i+1].hidden=false;if(i<2)d.querySelector('.cnt').textContent=(i+2)+'/3'},900)})));
});
/* липкие экраны уровней: переход по уровню считаем сами, у прилипшего блока якорь не срабатывает */
$$('[data-pan]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const w=document.querySelector('.pans'),h=$$('.pan',w).slice(0,+a.dataset.pan).reduce((s,p)=>s+p.offsetHeight,0);scrollTo({top:w.getBoundingClientRect().top+scrollY+h})}));
$$('a[href^="#"]:not([data-pan])').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.hash);if(t){e.preventDefault();t.scrollIntoView()}}));
}
