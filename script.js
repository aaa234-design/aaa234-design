const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.navigation');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const expanded=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!expanded));
    toggle.setAttribute('aria-label',expanded?'Open navigation':'Close navigation');
    nav.classList.toggle('open',!expanded);
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  }));
  document.addEventListener('pointerdown',event=>{
    if(!nav.contains(event.target)&&!toggle.contains(event.target)){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
    }
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
      toggle.focus();
    }
  });
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

const contactForm=document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(contactForm);
    const name=String(data.get('name')||'').trim();
    const email=String(data.get('email')||'').trim();
    const message=String(data.get('message')||'').trim();
    const subject=encodeURIComponent('Portfolio enquiry from '+name);
    const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);
    window.location.href='mailto:031178com@gmail.com?subject='+subject+'&body='+body;
  });
}

const revealItems=document.querySelectorAll('.section,.expertise-card,.work-card,.fact-card,.timeline article,.creative-tools');
revealItems.forEach(item=>item.classList.add('reveal'));
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  revealItems.forEach(item=>observer.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-visible'));
}