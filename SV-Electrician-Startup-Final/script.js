const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("nav");
if(menuBtn&&nav){
  menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
}
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("show");revealObserver.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll("nav a[href^='#']")];
const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-30% 0px -60% 0px"});
sections.forEach(s=>sectionObserver.observe(s));

const form=document.getElementById("contactForm");
if(form){
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const name=document.getElementById("name").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const service=document.getElementById("service").value;
    const message=document.getElementById("message").value.trim();
    const text=`Hello SV Electrician, I need a service.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ARequirement: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/917989244812?text=${text}`,"_blank","noopener");
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  const slides=[...document.querySelectorAll('.about-slide')];
  const dots=[...document.querySelectorAll('#aboutDots button')];
  const prev=document.getElementById('aboutPrev');
  const next=document.getElementById('aboutNext');
  let current=0, timer;
  function show(i){
    current=(i+slides.length)%slides.length;
    slides.forEach((s,n)=>s.classList.toggle('active',n===current));
    dots.forEach((d,n)=>d.classList.toggle('active',n===current));
  }
  function auto(){ clearInterval(timer); timer=null; }
  if(slides.length){
    prev?.addEventListener('click',()=>{show(current-1);auto()});
    next?.addEventListener('click',()=>{show(current+1);auto()});
    dots.forEach((d,n)=>d.addEventListener('click',()=>{show(n);auto()}));
    auto();
  }
});

// Home hero background slideshow is handled by CSS for smooth, lightweight animation.
