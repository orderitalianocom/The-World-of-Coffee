// Fresh visit or reload: always start at the top. Links from chapter pages (#roadmap) still work.
(()=>{
 const nav=performance.getEntriesByType("navigation")[0],type=nav?nav.type:"navigate";
 const inside=document.referrer.startsWith(new URL(".",location.href).href);
 if(type==="reload"||(type==="navigate"&&!inside)){
  history.scrollRestoration="manual";
  if(location.hash)history.replaceState(null,"",location.pathname+location.search);
  window.scrollTo({top:0,behavior:"instant"});
 }
})();
const grid=document.getElementById("roadmapGrid");
let chapterNumber=0;
curriculum.forEach((section,index)=>{
 const card=document.createElement("article");card.className="module fade";
 const head=document.createElement("div");head.className="module-head";
 head.innerHTML=`<div class="module-num">${String(index+1).padStart(2,"0")}</div><div class="module-title"><div class="eyebrow">SECTION ${String(index+1).padStart(2,"0")}</div><h3></h3><div class="module-bn"></div></div><div class="module-count">${section.chapters.length} ${section.chapters.length===1?"CHAPTER":"CHAPTERS"}</div>`;
 head.querySelector("h3").textContent=section.title;head.querySelector(".module-bn").textContent=section.bn;
 const list=document.createElement("div");list.className="chapter-list";
 section.chapters.forEach(ch=>{
  if(!ch.guide)chapterNumber++;
  const item=document.createElement("div");item.className="chapter-item";
  const row=document.createElement("button");row.type="button";row.className="chapter";row.setAttribute("aria-expanded","false");
  const no=document.createElement("span");no.className="chapter-no";no.textContent=ch.guide?"★":String(chapterNumber).padStart(2,"0");
  const title=document.createElement("span");title.className="chapter-name";title.textContent=ch.name;
  const arrow=document.createElement("i");arrow.className="fa-solid fa-chevron-right chapter-arrow";
  row.append(no,title,arrow);
  const topics=document.createElement("ul");topics.className="topics";
  ch.topics.forEach((t,k)=>{const li=document.createElement("li"),el=document.createElement(ch.page?"a":"span");el.textContent=t;if(ch.page)el.href=ch.page+"#t"+(k+1);li.appendChild(el);topics.appendChild(li)});
  row.addEventListener("click",()=>{const open=item.classList.toggle("open");row.setAttribute("aria-expanded",String(open))});
  item.append(row,topics);
  list.appendChild(item);
 });
 card.append(head,list);grid.appendChild(card);
});
document.getElementById("year").textContent=new Date().getFullYear();
const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
menuBtn.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));menuBtn.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>'}));
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.07});document.querySelectorAll(".fade").forEach(el=>observer.observe(el))}else{document.querySelectorAll(".fade").forEach(el=>el.classList.add("visible"))}
