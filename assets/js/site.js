/* theme toggle */
(function(){
  var root=document.documentElement, btn=document.querySelector(".theme-toggle");
  if(btn) btn.addEventListener("click",function(){
    var next=root.dataset.theme==="dark"?"light":"dark";
    root.dataset.theme=next;
    try{localStorage.setItem("theme",next)}catch(e){}
  });
})();

/* email links are assembled here so the address isn't in the HTML for scrapers */
(function(){
  document.querySelectorAll("[data-mail]").forEach(function(a){
    var p=a.getAttribute("data-mail").split("|"), sub=a.getAttribute("data-subject");
    a.href="mailto:"+p[0]+"@"+p[1]+(sub?"?subject="+encodeURIComponent(sub):"");
  });
})();

/* viewer: project figures open large, Demo buttons play the video */
(function(){
  if(typeof HTMLDialogElement!=="function") return;
  var box=document.createElement("dialog"), close=document.createElement("button"), media=null;
  box.className="lightbox";
  close.className="lightbox__close"; close.type="button"; close.setAttribute("aria-label","Close");
  close.innerHTML='<i class="fa-solid fa-xmark"></i>';
  box.appendChild(close); document.body.appendChild(box);

  function show(el){
    if(media) media.remove();
    media=el; box.insertBefore(el,close); box.showModal();
  }
  box.addEventListener("close",function(){ if(media){ if(media.pause) media.pause(); media.remove(); media=null; } });
  close.addEventListener("click",function(){box.close()});
  box.addEventListener("click",function(e){ if(e.target===box || (media && media.tagName==="IMG")) box.close(); });

  document.querySelectorAll(".figure img").forEach(function(img){
    img.tabIndex=0; img.setAttribute("role","button"); img.title="Click to enlarge";
    function open(){ var big=new Image(); big.src=img.currentSrc||img.src; big.alt=img.alt; show(big); }
    img.addEventListener("click",open);
    img.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(); } });
  });

  document.querySelectorAll("a[data-video]").forEach(function(a){
    a.addEventListener("click",function(e){
      e.preventDefault();
      var v=document.createElement("video");
      v.src=a.getAttribute("href"); v.poster=a.getAttribute("data-poster")||"";
      v.controls=true; v.autoplay=true; v.muted=true; v.loop=true; v.playsInline=true;
      show(v);
    });
  });
})();

/* printing: expand every "Details" section, then restore */
(function(){
  var opened=[];
  addEventListener("beforeprint",function(){
    opened=[].filter.call(document.querySelectorAll("details.more"),function(d){return !d.open});
    opened.forEach(function(d){d.open=true});
  });
  addEventListener("afterprint",function(){ opened.forEach(function(d){d.open=false}); opened=[]; });
})();

/* easter egg: click the header avatar and it waves */
(function(){
  var av=document.querySelector(".brand__avatar"); if(!av) return;
  var brand=av.parentNode, timer;
  av.addEventListener("click",function(e){
    e.preventDefault(); e.stopPropagation();
    av.classList.remove("wave"); void av.offsetWidth; av.classList.add("wave");
    var old=brand.querySelector(".hi"); if(old) old.remove();
    var hi=document.createElement("span"); hi.className="hi"; hi.textContent="Hi! 👋";
    hi.setAttribute("aria-hidden","true"); brand.appendChild(hi);
    clearTimeout(timer); timer=setTimeout(function(){ hi.remove(); av.classList.remove("wave"); },1800);
  });
})();

/* a note for anyone who opens the developer console */
(function(){
  if(!window.console || !console.log) return;
  var m=document.querySelector("[data-mail]"), mail=m ? m.getAttribute("data-mail").replace("|","@") : "";
  console.log("%cHi, I'm Yeonjae 👋","font:700 18px Inter,system-ui,sans-serif;color:#27466e");
  console.log("%cThanks for peeking under the hood. This site is hand-written HTML, CSS and a little JS.\nIf you'd like to talk about video understanding or affordances, I'd love to hear from you"+(mail?": "+mail:"."),
              "font:13px Inter,system-ui,sans-serif;line-height:1.6");
})();
