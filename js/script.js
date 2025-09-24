
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(btn){
    btn.addEventListener('click', ()=>{
      if(nav.style.display === 'flex') nav.style.display = 'none';
      else nav.style.display = 'flex';
    });
  }

  const links = document.querySelectorAll('.lightbox');
  const modal = document.getElementById('lightbox');
  const modalImg = document.getElementById('lightbox-img');
  const close = document.querySelector('#lightbox .close');
  links.forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      modalImg.src = a.href;
      modal.classList.add('show');
      modal.setAttribute('aria-hidden','false');
    });
  });
  if(close){
    close.addEventListener('click', ()=>{
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden','true');
    });
  }
  if(modal){
    modal.addEventListener('click', (e)=>{
      if(e.target === modal) { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }
    });
  }
});
