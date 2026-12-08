(function () {
  "use strict";
  let templates = Array.isArray(window.SLIDEVERSE_TEMPLATES) ? window.SLIDEVERSE_TEMPLATES : [];
  const grid = document.getElementById("templateGrid");
  const empty = document.getElementById("catalogEmpty");
  const search = document.getElementById("templateSearch");
  const category = document.getElementById("categoryFilter");
  const count = document.getElementById("catalogCount");
  const filters = Array.from(document.querySelectorAll("[data-access]"));
  let selectedAccess = "all";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function card(item, index) {
    const paid = item.access === "paid";
    const preview = item.preview ? '<button class="button button-secondary template-action preview-trigger" type="button" data-preview="'+esc(item.id)+'">Preview slides <span aria-hidden="true">↗</span></button>' : "";
    const action = paid ? '<span class="template-unavailable" aria-disabled="true">Premium access coming soon</span>' :
      '<a class="button button-primary template-action" href="'+esc(item.file)+'" download>Download PowerPoint <span aria-hidden="true">↓</span></a>';
    const price = paid && item.priceLabel ? '<span class="template-price">'+esc(item.priceLabel)+'</span>' : "";
    const art = item.preview ? '<img class="template-cover" src="'+esc(item.preview)+'" alt="First slide preview of '+esc(item.title)+'" loading="lazy">' :
      '<div class="template-art template-art-'+((index%3)+1)+'" aria-hidden="true"><span class="art-orbit art-orbit-one"></span><span class="art-orbit art-orbit-two"></span><span class="art-monogram">'+esc((item.category||"S").slice(0,1).toUpperCase())+'</span><span class="art-mark">SLIDEVERSE<br>DESIGNS</span></div>';
    return '<article class="template-card" data-template-id="'+esc(item.id)+'">'+art+'<div class="template-card-body"><div class="template-meta"><span class="category-tag">'+esc(item.category)+'</span><span class="access-tag access-'+(paid?'paid':'free')+'">'+(paid?'Premium':'Free')+'</span></div><h3>'+esc(item.title)+'</h3><p class="template-format">'+esc(item.format||"Presentation template")+(item.slides?' · '+esc(item.slides)+' slides':'')+price+'</p>'+preview+action+'</div></article>';
  }
  function render() {
    const q=search.value.trim().toLowerCase(), c=category.value;
    const shown=templates.filter(t=>(selectedAccess==="all"||t.access===selectedAccess)&&(c==="all"||t.category===c)&&((t.title+" "+t.category+" "+(t.format||"")).toLowerCase().includes(q)));
    grid.innerHTML=shown.map((t)=>card(t,templates.indexOf(t))).join("");
    empty.hidden=shown.length>0; count.textContent=shown.length+(shown.length===1?" template":" templates");
    grid.querySelectorAll(".preview-trigger").forEach(b=>b.addEventListener("click",()=>openPreview(b.dataset.preview)));
  }
  function refreshCategories() {
    category.innerHTML='<option value="all">All categories</option>';
    [...new Set(templates.map(t=>t.category))].sort().forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;category.appendChild(o);});
  }
  const modal=document.createElement("div");
  modal.className="slide-preview-modal"; modal.hidden=true;
  modal.innerHTML='<div class="slide-preview-backdrop" data-close></div><section class="slide-preview-dialog" role="dialog" aria-modal="true" aria-label="Template slide preview"><header><div><p class="eyebrow">SLIDEVERSE PREVIEW</p><h2 class="preview-title"></h2><p class="preview-counter"></p></div><button class="preview-close" type="button" aria-label="Close preview">×</button></header><div class="preview-stage"><button class="preview-prev" type="button" aria-label="Previous slide">‹</button><img class="preview-image" alt="Slide preview"><button class="preview-next" type="button" aria-label="Next slide">›</button></div><div class="preview-thumbnails"></div></section>';
  document.body.appendChild(modal);
  let current=null, slide=1;
  function openPreview(id){current=templates.find(t=>t.id===id);if(!current)return;slide=1;modal.hidden=false;document.body.classList.add("preview-open");modal.querySelector(".preview-title").textContent=current.title;drawSlide();}
  function drawSlide(){
    const total=Number(current.slides||1), base=current.slidesPath||"";
    modal.querySelector(".preview-image").src=base+"slide-"+slide+".webp";
    modal.querySelector(".preview-image").alt=current.title+", slide "+slide;
    modal.querySelector(".preview-counter").textContent="Slide "+slide+" of "+total;
    modal.querySelector(".preview-prev").disabled=slide<=1;modal.querySelector(".preview-next").disabled=slide>=total;
    const thumbs=modal.querySelector(".preview-thumbnails");thumbs.innerHTML="";
    for(let i=1;i<=total;i++){const b=document.createElement("button");b.type="button";b.className="preview-thumb"+(i===slide?" active":"");b.setAttribute("aria-label","Show slide "+i);const im=document.createElement("img");im.src=base+"slide-"+i+".webp";im.alt="";b.appendChild(im);b.addEventListener("click",()=>{slide=i;drawSlide();});thumbs.appendChild(b);}
  }
  function closePreview(){modal.hidden=true;document.body.classList.remove("preview-open");}
  modal.querySelector(".preview-close").addEventListener("click",closePreview);
  modal.querySelector("[data-close]").addEventListener("click",closePreview);
  modal.querySelector(".preview-prev").addEventListener("click",()=>{if(slide>1){slide--;drawSlide();}});
  modal.querySelector(".preview-next").addEventListener("click",()=>{if(slide<Number(current.slides)){slide++;drawSlide();}});
  document.addEventListener("keydown",e=>{if(modal.hidden)return;if(e.key==="Escape")closePreview();if(e.key==="ArrowLeft"&&slide>1){slide--;drawSlide();}if(e.key==="ArrowRight"&&slide<Number(current.slides)){slide++;drawSlide();}});
  filters.forEach(b=>b.addEventListener("click",()=>{selectedAccess=b.dataset.access;filters.forEach(x=>{const a=x===b;x.classList.toggle("is-active",a);x.setAttribute("aria-pressed",String(a));});render();}));
  search.addEventListener("input",render);category.addEventListener("change",render);
  const toggle=document.getElementById("menuToggle"),links=document.getElementById("navLinks");
  function setMenu(open){links.classList.toggle("open",open);document.body.classList.toggle("menu-open",open);toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");}
  toggle.addEventListener("click",()=>setMenu(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
  window.addEventListener("resize",()=>{if(innerWidth>900)setMenu(false);});
  window.addEventListener("scroll",()=>document.getElementById("siteHeader").classList.toggle("scrolled",scrollY>20),{passive:true});
  document.getElementById("year").textContent=String(new Date().getFullYear());
  refreshCategories();render();
}());