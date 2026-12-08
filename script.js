const $ = (s) => document.querySelector(s);
let selectedSystem = "all";
let selectedGender = "male";

function renderFilters(){
  $("#systemFilters").innerHTML = SYSTEMS.map(s => `
    <button class="filter-btn ${selectedSystem===s.id?"active":""}" data-system="${s.id}">
      <span>${s.icon}</span>${s.name}
    </button>`).join("");
  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click",()=>{
    selectedSystem=btn.dataset.system; renderFilters(); renderOrgans();
  }));
}
function renderOrgans(){
  const term=$("#organSearch").value.trim().toLocaleLowerCase("uz");
  const shown=ORGANS.filter(o=>(o.gender==="both"||o.gender===selectedGender)
    &&(selectedSystem==="all"||o.system===selectedSystem)
    &&(`${o.name} ${o.latin} ${SYSTEMS.find(s=>s.id===o.system)?.name||""}`).toLocaleLowerCase("uz").includes(term));
  $("#organGrid").innerHTML=shown.map(o=>`
    <button class="organ-card" data-organ="${o.id}" style="--glow:${o.system==="repro"?"#c58cff":o.system==="nervous"?"#7d9cff":"#48dfc1"}">
      <span class="card-arrow">↗</span><div class="organ-icon">${o.icon}</div>
      <h3>${o.name}</h3><p>${o.latin}</p>
    </button>`).join("");
  $("#emptyState").classList.toggle("hidden",shown.length!==0);
  document.querySelectorAll(".organ-card").forEach(card=>card.addEventListener("click",()=>openOrgan(card.dataset.organ)));
}
function openOrgan(id){
  const o=ORGANS.find(x=>x.id===id); if(!o)return;
  const system=SYSTEMS.find(s=>s.id===o.system);
  $("#modalSystem").textContent=system?system.name.toLocaleUpperCase("uz"):"ANATOMIYA";
  $("#modalTitle").textContent=o.name; $("#modalLatin").textContent=o.latin;
  $("#modalIntro").textContent=o.intro; $("#modalFunction").textContent=o.func;
  $("#modalStructure").textContent=o.structure; $("#modalFact").textContent=o.fact;
  $("#modalSymbol").textContent=o.icon;
  $("#organModal").classList.remove("hidden"); document.body.style.overflow="hidden";
  $("#modalClose").focus();
}
function closeModal(){ $("#organModal").classList.add("hidden"); document.body.style.overflow=""; }
function renderSystems(){
  $("#systemsGrid").innerHTML=SYSTEMS.filter(s=>s.id!=="all").map(s=>`
    <article class="system-card"><div class="sys-icon">${s.icon}</div><div><h3>${s.name}</h3><p>${s.desc}</p></div></article>`).join("");
}
document.querySelectorAll(".gender-btn").forEach(btn=>btn.addEventListener("click",()=>{
  selectedGender=btn.dataset.gender;
  document.querySelectorAll(".gender-btn").forEach(b=>b.classList.toggle("selected",b===btn));
  renderOrgans();
}));
$("#organSearch").addEventListener("input",renderOrgans);
$("#modalClose").addEventListener("click",closeModal);
$("#organModal").addEventListener("click",e=>{if(e.target===$("#organModal"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");$("#themeToggle").textContent=document.body.classList.contains("light")?"☾":"☼"});
renderFilters();renderOrgans();renderSystems();
