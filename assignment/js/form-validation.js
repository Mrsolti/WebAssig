// Team: Ishan Pahari, Sabin Adhikari, Samyog Tulachan
// form-validation.js — client-side validation and localStorage handling
document.addEventListener('DOMContentLoaded',()=>{
  // Utilities
  const qs = s=>document.querySelector(s);
  const qsa = s=>document.querySelectorAll(s);

  // Registration form
  const regForm = qs('#registerForm');
  if(regForm){
    const name = qs('#name');
    const email = qs('#email');
    const phone = qs('#phone');
    const track = qs('#track');

    function showErr(el,msg){ const s = document.querySelector(`.error[data-for="${el.id}"]`); if(s) s.textContent = msg; }
    function clearErr(el){ showErr(el,''); }

    const emailRe = /^[a-zA-Z0-9._%+-]+@student\.apu\.edu\.my$/i;
    const phoneRe = /^[0-9+\-\s]{7,15}$/;

    name.addEventListener('input',()=>{ if(name.value.trim().length<3) showErr(name,'Please enter at least 3 characters'); else clearErr(name); });
    email.addEventListener('input',()=>{ if(!emailRe.test(email.value.trim())) showErr(email,'Use your student email (student.apu.edu.my)'); else clearErr(email); });
    phone.addEventListener('input',()=>{ if(!phoneRe.test(phone.value.trim())) showErr(phone,'Enter a valid phone number'); else clearErr(phone); });
    track.addEventListener('change',()=>{ if(!track.value) showErr(track,'Select a track'); else clearErr(track); });

    regForm.addEventListener('submit',e=>{
      e.preventDefault();
      let ok = true;
      if(name.value.trim().length<3){ showErr(name,'Please enter at least 3 characters'); ok=false; }
      if(!emailRe.test(email.value.trim())){ showErr(email,'Use your student email (student.apu.edu.my)'); ok=false; }
      if(!phoneRe.test(phone.value.trim())){ showErr(phone,'Enter a valid phone number'); ok=false; }
      if(!track.value){ showErr(track,'Select a track'); ok=false; }
      if(!ok) return;
      const payload = {name:name.value.trim(),email:email.value.trim(),phone:phone.value.trim(),track:track.value};
      localStorage.setItem('apu-registration',JSON.stringify(payload));
      const modal = document.getElementById('regSuccess');
      if(modal){ modal.classList.remove('hidden'); document.getElementById('closeSuccess').addEventListener('click',()=>modal.classList.add('hidden')) }
      regForm.reset();
    });
  }

  // Contact form
  const contactForm = qs('#contactForm');
  if(contactForm){
    const cname = qs('#cname');
    const cemail = qs('#cemail');
    const message = qs('#message');
    contactForm.addEventListener('submit',e=>{
      e.preventDefault();
      if(!cname.value.trim()||!cemail.value.trim()||!message.value.trim()){
        alert('Please fill all fields');
        return;
      }
      alert('Message saved locally (demo)');
      contactForm.reset();
    });
  }

  // Feedback form
  const feedbackForm = qs('#feedbackForm');
  if(feedbackForm){
    feedbackForm.addEventListener('submit',e=>{ e.preventDefault(); alert('Thanks for the feedback! (demo)'); feedbackForm.reset(); });
  }
});
