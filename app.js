const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',document.documentElement.lang==='en'?(open?'Close navigation':'Open navigation'):(open?'關閉導覽選單':'開啟導覽選單'));nav.classList.toggle('open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});
const filters=document.querySelectorAll('[data-filter]');
const english=document.documentElement.lang==='en';
const resultCount=n=>english?`${n} ${n===1?'result':'results'}`:`${n} 筆`;
filters.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filters.forEach(b=>{
    b.classList.toggle('active',b===button);
    b.setAttribute('aria-pressed',String(b===button));
  });
  let count=0;
  document.querySelectorAll('[data-filter-grid]').forEach(grid=>{
    let matches=0;
    grid.querySelectorAll(':scope > [data-category]').forEach(card=>{
      card.hidden=filter!=='all'&&card.dataset.category!==filter;
      if(card.hidden)return;
      matches++;
      count++;
      const number=card.querySelector('.award-index');
      if(number)number.textContent=String(count).padStart(2,'0');
    });
    const group=grid.closest('.award-group');
    if(!group)return;
    group.hidden=matches===0;
    document.querySelectorAll(`[data-count-for="${group.id}"]`).forEach(el=>{
      el.textContent=resultCount(matches);
    });
    const jump=document.querySelector(`[data-jump-to="${group.id}"]`);
    if(matches){
      jump.setAttribute('href','#'+group.id);
      jump.removeAttribute('aria-disabled');
    }else{
      jump.removeAttribute('href');
      jump.setAttribute('aria-disabled','true');
    }
  });
  const status=document.querySelector('.filter-count, .award-count');
  if(status)status.textContent=english?resultCount(count):
    status.classList.contains('award-count')?'共 '+resultCount(count):resultCount(count)+'結果';
}));
document.querySelector('.print-button')?.addEventListener('click',()=>window.print());
