/* задания на страницах тем: один ответ, верный подсвечивается, под ним – почему */
document.querySelectorAll('.zd li').forEach(l=>{const b=[...l.querySelectorAll('button')];
 b.forEach(e=>e.addEventListener('click',()=>{b.forEach(o=>{o.disabled=true;if('ok'in o.dataset)o.classList.add('da')});const ok='ok'in e.dataset;if(!ok)e.classList.add('net');
  const p=l.querySelector('.pch');p.hidden=false;p.textContent=l.closest('.zd').dataset[ok?'da':'net']+' '+p.textContent}));
});
