// Team: Ishan Pahari, Sabin Adhikari, Samyog Tulachan
// schedule.js — filter schedule items by track
document.addEventListener('DOMContentLoaded',()=>{
  const filters = document.querySelectorAll('.filter');
  const items = document.querySelectorAll('.schedule-item');
  if(!filters.length) return;
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const f = btn.dataset.filter;
    filters.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    items.forEach(it=>{
      if(f==='all' || it.dataset.track===f) it.style.display='flex'; else it.style.display='none';
    });
  }));
});
