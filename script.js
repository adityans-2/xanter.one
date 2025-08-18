
document.addEventListener('DOMContentLoaded', function(){
  // Intro auto-hide
  const introOv = document.querySelector('.intro-overlay');
  if(introOv){
    setTimeout(()=> {
      introOv.style.display='none';
    }, 3200);
  }

  // Hero slides on pages that have them
  const slides = document.querySelectorAll('.hero-slide');
  let slideIndex = 0;
  if(slides.length){
    slides[slideIndex].classList.add('active');
    setInterval(()=> {
      slides[slideIndex].classList.remove('active');
      slideIndex = (slideIndex+1) % slides.length;
      slides[slideIndex].classList.add('active');
    }, 6000);
  }

  // Auto-scroll through .section elements on the page.
  let sections = Array.from(document.querySelectorAll('.section'));
  let current = 0;
  let auto = true;
  const autoToggle = document.getElementById('autoToggle');
  function goTo(i){
    current = (i+sections.length)%sections.length;
    sections[current].scrollIntoView({behavior:'smooth'});
  }
  // auto-advance every 8s
  let autoTimer = setInterval(()=> { if(auto && sections.length>1) goTo(current+1); }, 8000);

  // pause auto on user scroll / interaction
  let userInteracted = false;
  ['wheel','touchstart','keydown','mousedown'].forEach(ev=>{
    window.addEventListener(ev, ()=> { userInteracted = true; auto = false; if(autoToggle) autoToggle.classList.remove('on'); });
  });

  if(autoToggle){
    autoToggle.addEventListener('click', ()=> {
      auto = !auto;
      autoToggle.classList.toggle('on', auto);
    });
  }

  // keyboard navigation
  window.addEventListener('keydown', function(e){
    if(e.key === 'ArrowDown') goTo(current+1);
    if(e.key === 'ArrowUp') goTo(current-1);
  });

  // make sections list responsive after images load
  window.addEventListener('load', ()=> { sections = Array.from(document.querySelectorAll('.section')); });

});
