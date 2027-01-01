/* Menu ba gạch */
{const t=document.querySelector('.menu-toggle'),n=document.getElementById('main-nav'),s=v=>{n.classList.toggle('open',v);t.setAttribute('aria-expanded',v);t.setAttribute('aria-label',v?'Đóng menu':'Mở menu')};
t.onclick=()=>s(!n.classList.contains('open'));
addEventListener('click',e=>{if(!t.contains(e.target)&&(!n.contains(e.target)||e.target.closest('a')))s(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){s(false);t.focus()}})}
/* Video phát ngay trong trang, bấm vào mới tải YouTube */
document.querySelectorAll('.yt-facade').forEach(b=>b.onclick=()=>{const f=document.createElement('iframe');
f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?rel=0&autoplay=1';f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;b.replaceWith(f)});
/* Trang Giáo viên: ảnh và thẻ hiện dần khi cuộn tới */
if('IntersectionObserver' in window){const o=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('reveal');o.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.mentor').forEach(m=>{m.classList.add('reveal');o.observe(m)})}
