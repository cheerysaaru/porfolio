document.getElementById('year').textContent = new Date().getFullYear();

  // Typewriter effect
  const phrases = [
    "SOFTWARE_ENGINEER",
    "FULL_STACK_DEVELOPER",
    "UI_UX_DESIGNER",
    "CV_&_ML_ENTHUSIAST"
  ];
  const el = document.getElementById('typeText');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduceMotion){
    el.textContent = phrases.join("  //  ");
  } else {
    let pIndex = 0, cIndex = 0, deleting = false;
    function tick(){
      const current = phrases[pIndex];
      if(!deleting){
        cIndex++;
        el.textContent = current.slice(0, cIndex);
        if(cIndex === current.length){
          deleting = true;
          setTimeout(tick, 1200);
          return;
        }
      } else {
        cIndex--;
        el.textContent = current.slice(0, cIndex);
        if(cIndex === 0){
          deleting = false;
          pIndex = (pIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 55);
    }
    tick();
  }

// Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
