/* theme toggle */
(function(){
  var root=document.documentElement, btn=document.querySelector(".theme-toggle");
  if(btn) btn.addEventListener("click",function(){
    var next=root.dataset.theme==="dark"?"light":"dark";
    root.dataset.theme=next;
    try{localStorage.setItem("theme",next)}catch(e){}
  });
})();

/* click a project figure to view it large */
(function(){
  var imgs=document.querySelectorAll(".figure img");
  if(!imgs.length || typeof HTMLDialogElement!=="function") return;
  var box=document.createElement("dialog"), big=document.createElement("img");
  box.className="lightbox"; box.appendChild(big); document.body.appendChild(box);
  box.addEventListener("click",function(){box.close()});
  imgs.forEach(function(img){
    img.tabIndex=0; img.setAttribute("role","button");
    img.title="Click to enlarge";
    function open(){big.src=img.currentSrc||img.src; big.alt=img.alt; box.showModal()}
    img.addEventListener("click",open);
    img.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
  });
})();
