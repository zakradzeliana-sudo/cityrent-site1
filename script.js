function wireBurger(){
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mobileNav');
  const close = () => {
    nav.style.display = 'none';
    nav.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
  };
  burger.addEventListener('click', () => {
    const open = nav.style.display === 'block';
    if(open){ close(); return; }
    nav.style.display = 'block';
    nav.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('scroll', close, {passive:true});
  window.addEventListener('resize', close);
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('y').textContent = new Date().getFullYear();
  wireBurger();
  document.documentElement.style.scrollBehavior = 'smooth';
});
