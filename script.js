const SUBJECTS = ["Physics","Chemistry","Biology","Mathematics","Earth Science"];
const COLORS = {Physics:"#1B4FD6",Chemistry:"#0E7C66",Biology:"#7A3E9D",Mathematics:"#B5392E","Earth Science":"#6B5B1E"};
const BOOKS = [
  {title:"Quantum Fields, Gently",author:"A. Rao",subject:"Physics",price:48},
  {title:"Thermodynamics Worked Out",author:"L. Fischer",subject:"Physics",price:39},
  {title:"Organic Mechanisms",author:"M. Okafor",subject:"Chemistry",price:52},
  {title:"The Atom Bonded",author:"S. Iyer",subject:"Chemistry",price:34},
  {title:"Cells and Signals",author:"J. Moreau",subject:"Biology",price:45},
  {title:"Evolution by Numbers",author:"T. Nakamura",subject:"Biology",price:41},
  {title:"Linear Algebra Intuition",author:"P. Sharma",subject:"Mathematics",price:36},
  {title:"Proofs That Explain",author:"E. Lindqvist",subject:"Mathematics",price:29},
  {title:"Deep Time",author:"R. Alvarez",subject:"Earth Science",price:44},
  {title:"Climate Data Handbook",author:"N. Osei",subject:"Earth Science",price:50}
];
const $ = id => document.getElementById(id);
let subject = "All";

// Hero tiles
const tiles = [["H","Hydrogen"],["He","Helium"],["C","Carbon"],["N","Nitrogen"],["O","Oxygen"],["Na","Sodium"],["Fe","Iron"],["Au","Gold"]];
$("elements").innerHTML = tiles.map(([s,n],i)=>`<div class="el ${i===2?"hl":""}" style="animation-delay:${i*70}ms"><span>${i+1}</span><b>${s}</b><span>${n}</span></div>`).join("");

// Filters
const filters = $("filters");
["All",...SUBJECTS].forEach(s=>{
  const b = document.createElement("button");
  b.className="chip"; b.textContent=s; b.setAttribute("aria-pressed", s==="All");
  b.onclick=()=>{subject=s;[...filters.children].forEach(c=>c.setAttribute("aria-pressed",c===b));render()};
  filters.appendChild(b);
});

function render(){
  const q = $("search").value.trim().toLowerCase();
  const list = BOOKS.filter(b=>(subject==="All"||b.subject===subject)&&(b.title+b.author).toLowerCase().includes(q));
  $("grid").innerHTML = list.map(b=>`
    <article class="book">
      <div class="cover" style="background:${COLORS[b.subject]}"><span>${b.subject}</span><strong>${b.title}</strong></div>
      <h3>${b.title}</h3><p>${b.author}</p><p class="price">₹${b.price}</p>
    </article>`).join("");
  $("empty").hidden = list.length>0;
}
$("search").addEventListener("input",render);
render();

// Form
SUBJECTS.forEach(s=>$("form").subject.add(new Option(s,s)));
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const f = e.target, msg = $("msg");
  let ok = true;
  [...f.elements].forEach(el=>{
    if(el.tagName==="BUTTON") return;
    const bad = !el.checkValidity();
    el.classList.toggle("bad",bad); if(bad) ok=false;
  });
  msg.className = "msg "+(ok?"ok":"err");
  msg.textContent = ok ? `Thanks ${f.name.value}, your proposal is sent. We will reply by email.` : "Fill every field. The summary needs at least 40 characters.";
  if(ok) f.reset();
});

// Mobile menu
const btn = document.querySelector(".menu-btn"), nav = $("nav");
btn.onclick=()=>btn.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick=()=>{nav.classList.remove("open");btn.setAttribute("aria-expanded","false")};
$("year").textContent = new Date().getFullYear();
