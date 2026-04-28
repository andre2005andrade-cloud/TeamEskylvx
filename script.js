/* PARTICLES */
const canvas = document.getElementById("particles");
if(canvas){
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  let particles = Array.from({length:80},()=>({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2+1,
    dx:Math.random()*0.5,
    dy:Math.random()*0.5
  }));

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.x+=p.dx;
      p.y+=p.dy;
      if(p.x>canvas.width)p.x=0;
      if(p.y>canvas.height)p.y=0;
      ctx.fillStyle="red";
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* COUNTERS */
document.querySelectorAll("[data-count]").forEach(el=>{
  let target=+el.dataset.count;
  let current=0;
  let interval=setInterval(()=>{
    current++;
    el.textContent=current;
    if(current>=target) clearInterval(interval);
  },25);
});

/* REVEAL */
window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100){
      el.classList.add("active");
    }
  });
});

/* HAMBURGER MENU */
function toggleMenu(){
  document.getElementById("nav").classList.toggle("active");
}

/* ================= DROPDOWN JOGOS ================= */
function toggleDropdown(e) {
  e.preventDefault();
  e.stopPropagation();

  const menu = e.target.nextElementSibling; // .dropdown-content
  if (!menu) return;

  // fecha línguas se estiver aberto
  const langMenu = document.querySelector(".lang-menu");
  if (langMenu) langMenu.classList.remove("show");

  menu.classList.toggle("show");
}

/* ================= DROPDOWN LÍNGUAS ================= */
function toggleLangDropdown(e) {
  e.preventDefault();
  e.stopPropagation();

  const menu = document.querySelector(".lang-menu");
  if (!menu) return;

  // fecha jogos se estiver aberto
  document.querySelectorAll(".dropdown-content.show")
    .forEach(d => d.classList.remove("show"));

  menu.classList.toggle("show");
}

/* ================= FECHAR AO CLICAR FORA ================= */
document.addEventListener("click", (e) => {
  const gameDropdown = document.querySelector(".dropdown");
  const gameMenu = document.querySelector(".dropdown-content");

  const langDropdown = document.querySelector(".lang-dropdown");
  const langMenu = document.querySelector(".lang-menu");

  // fechar jogos se clicar fora
  if (gameDropdown && gameMenu && !gameDropdown.contains(e.target)) {
    gameMenu.classList.remove("show");
  }

  // fechar línguas se clicar fora
  if (langDropdown && langMenu && !langDropdown.contains(e.target)) {
    langMenu.classList.remove("show");
  }
});
