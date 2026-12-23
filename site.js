// Pictures and faces come in softly the first time they are seen. Without this file everything is simply there.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const eye = new IntersectionObserver(all => { for (const e of all) if (e.isIntersecting) { e.target.classList.add('on'); eye.unobserve(e.target); } }, { rootMargin: '200px 0px' });
  document.querySelectorAll('.see').forEach(e => eye.observe(e));
}
