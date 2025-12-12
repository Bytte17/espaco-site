//Utilidades rápidas
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

//Render cards
function cardHTML({img, name, title, meta=[], desc="", tags=[]}){
  const metaHTML = meta.length ? `<p class="meta">${meta.join(" • ")}</p>` : "";
  const tagsHTML = tags.length ? `<div class="actions">${tags.map(t=>`<span class="btn tiny secondary" data-tag="${t}">${t}</span>`).join("")}</div>` : "";
  return `<article class="card" data-name="${name}">
    ${img ? `<img alt="${name}" src="${img}"/>` : ""}
    <h4>${title || name}</h4>
    ${metaHTML}
    ${desc ? `<p>${desc}</p>` : ""}
    ${tagsHTML}
    <div class="actions">
      <button class="btn tiny" data-open="${name}">Saiba mais</button>
    </div>
  </article>`;
}

//Montar seções

function render(){

  //PLANETAS
  $("#planetas").innerHTML = PLANETAS.map(p => cardHTML({
    img:p.img, name:p.name, title:p.name,
    meta:[p.type, `Órbita: ${p.orbit}`, `Dia: ${p.day}`, `Áudio: ${p.audio}`],
    desc:""
  })).join("");

  //PLANETASANÕES
  $("#planetas-anões").innerHTML = PLANETASANÕES.map(p => cardHTML({
    img:p.img, name:p.name, title:p.name,
    meta:[p.type, `Órbita: ${p.orbit}`, `Dia: ${p.day}`, `Áudio: ${p.audio}`],
    desc:""
  })).join("");

  //LUAS
  $("#luas").innerHTML = LUAS.map(m => cardHTML({
    img:m.img, name:m.name, title:`${m.name}`,
    meta:[`Planeta: ${m.planet}`, `Áudio: ${m.audio}`],
    desc:m.destaque
  })).join("");

  //ESTRELAS
  $("#estrelas").innerHTML = ESTRELAS.map(e => cardHTML({
    img:e.img, name:e.name, title:e.name,
    meta:[e.tipo, `Distância: ${e.distancia}`, `Áudio: ${e.audio}`],
    desc:e.curiosidade
  })).join("");

  //GALÁXIAS
  $("#galaxias").innerHTML = GALÁXIAS.map(g => cardHTML({
    img:g.img, name:g.name, title:g.name,
    meta:[g.tipo, `Distância: ${g.distancia}`, `Áudio: ${g.audio}`],
    desc:g.curiosidade
  })).join("");

  //Botões "Saiba mais"
  $$(".card .actions [data-open]").forEach(btn=>{
    btn.addEventListener("click", (e)=>openModal(e.target.dataset.open));
  });
}

document.addEventListener("DOMContentLoaded", render);

//Modal simples
function openModal(name){
  const modal = $("#modal");
  const body = $("#modal-body");
  const dataset = [...PLANETAS, ...PLANETASANÕES, ...LUAS, ...ESTRELAS, ...GALÁXIAS]
  const item = dataset.find(x => x.name === name);
  body.innerHTML = `
    <h3 style="margin-bottom:8px">${item.name}</h3>
    <p style="color:#a6b3c5">Informações resumidas para estudo. Personalize em <code>js/data.js</code>.</p>
    <ul style="margin-top:8px; line-height:1.9">
      ${Object.entries(item).filter(([k])=>k!=="img" && k!=="name").map(([k,v])=>`<li><strong>${k}:</strong> ${v}</li>`).join("")}
    </ul>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  $(".modal-close").focus();
}

$(".modal-close").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e)=>{ if(e.target.id==="modal") closeModal(); });
function closeModal(){
  const modal = $("#modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
}

//Mobile nav
const menuBtn = $(".menu-toggle");
const nav = $("#nav");
menuBtn.addEventListener("click", ()=>{
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

//Voltar ao topo
$("#scrollTop").addEventListener("click", ()=>window.scrollTo({top:0, behavior:"smooth"}));

//Starfield animation
const canvas = $("#starfield");
const ctx = canvas.getContext("2d");
let w, h, stars=[], running = true;

function resize(){
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  stars = Array.from({length: Math.min(250, Math.floor(w*h/8000))}, ()=> ({
    x: Math.random()*w,
    y: Math.random()*h,
    z: Math.random()*1 + 0.2,
    r: Math.random()*1.2 + 0.2,
    vx: (Math.random()-.5)*0.1,
    vy: (Math.random()-.5)*0.1
  }));
}
addEventListener("resize", resize);
resize();

function tick(){
  if(!running) return;
  ctx.clearRect(0,0,w,h);
  for(const s of stars){
    s.x += s.vx; s.y += s.vy;
    if(s.x<0) s.x=w; if(s.x>w) s.x=0;
    if(s.y<0) s.y=h; if(s.y>h) s.y=0;
    ctx.globalAlpha = 0.7 * s.z;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = "#fff";
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

$("#toggle-animation").addEventListener("click", (e)=>{
  running = !running;
  if(running) requestAnimationFrame(tick);
  e.target.textContent = running ? "Pausar estrelas" : "Retomar estrelas";
});
