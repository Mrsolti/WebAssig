// Team: Ishan Pahari, Sabin Adhikari, Samyog Tulachan
// main.js — handles nav, theme, accordion, gallery lightbox, active link
document.addEventListener('DOMContentLoaded',()=>{
  // Nav toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if(navToggle){
    navToggle.addEventListener('click',()=>{
      if(siteNav.style.display==='block'){siteNav.style.display=''}else{siteNav.style.display='block'}
    });
  }

  // Close mobile nav when a link is clicked
  document.querySelectorAll('.site-nav a').forEach(a=>{
    a.addEventListener('click',()=>{
      if(window.innerWidth < 700 && siteNav) siteNav.style.display='none';
    });
  });

  // Active link highlighting
  const links = document.querySelectorAll('.nav-link');
  links.forEach(a=>{
    try{
      const href = a.getAttribute('href');
      if(location.pathname.endsWith(href) || location.pathname.endsWith(href.replace('../',''))){
        a.classList.add('active');
      }
    }catch(e){}
  });

  // Theme toggle with localStorage
  const themeToggleBtns = document.querySelectorAll('#themeToggle');
  function applyTheme(){
    const t = localStorage.getItem('apu-theme');
    if(t==='dark') document.body.classList.add('dark'); else document.body.classList.remove('dark');
  }
  applyTheme();
  themeToggleBtns.forEach(btn=>btn.addEventListener('click',()=>{
    const cur = document.body.classList.contains('dark')?'light':'dark';
    localStorage.setItem('apu-theme',cur);
    applyTheme();
  }));

  // Accordion
  const accItems = document.querySelectorAll('.accordion-item');
  accItems.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const panel = btn.nextElementSibling;
      const open = panel.style.display==='block';
      document.querySelectorAll('.panel').forEach(p=>p.style.display='none');
      if(!open) panel.style.display='block';
    });
  });

  // Gallery lightbox
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbClose = document.getElementById('lbClose');
  galleryItems.forEach(img=>img.addEventListener('click',()=>{
    const src = img.dataset.full||img.src;
    if(lbImage) lbImage.src = src;
    if(lightbox) lightbox.classList.remove('hidden');
  }));
  if(lbClose) lbClose.addEventListener('click',()=>{if(lightbox) lightbox.classList.add('hidden')});

  // Make modals closable with Escape
  document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape') document.querySelectorAll('.modal').forEach(m=>m.classList.add('hidden'));
  });

  // Close modal on overlay click
  document.querySelectorAll('.modal').forEach(mod=>{
    mod.addEventListener('click',e=>{if(e.target===mod) mod.classList.add('hidden')});
  });
});
