(function(){
  if(!document.documentElement.classList.contains("motion-ready")) return;

  var els=[].slice.call(document.querySelectorAll("[data-reveal]"));
  if(!els.length) return;

  for(var i=0;i<els.length;i++){
    var el=els[i], parent=el.parentElement;
    if(!parent) continue;
    var sibs=[];
    for(var j=0;j<parent.children.length;j++){
      if(parent.children[j].hasAttribute("data-reveal")) sibs.push(parent.children[j]);
    }
    var idx=sibs.indexOf(el);
    if(sibs.length>1 && idx>0) el.style.setProperty("--d",Math.min(idx,6)*70+"ms");
  }

  var hero=document.querySelector(".hero");
  var visual=document.querySelector(".hero-visual");
  var wantsParallax=!!(hero && visual && window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
  var ticking=false;

  function check(){
    ticking=false;
    var vh=window.innerHeight || document.documentElement.clientHeight || 0;

    for(var k=els.length-1;k>=0;k--){
      var r=els[k].getBoundingClientRect();
      if(r.top < vh-12 || r.bottom < 0){
        els[k].classList.add("is-in");
        els.splice(k,1);
      }
    }

    if(wantsParallax){
      var hr=hero.getBoundingClientRect();
      var p=Math.min(Math.max(-hr.top/Math.max(hr.height,1),0),1);
      visual.style.setProperty("--parallax",(p*24).toFixed(1)+"px");
    }

    if(!els.length && !wantsParallax){
      removeEventListener("scroll",requestCheck);
      removeEventListener("resize",requestCheck);
    }
  }

  function requestCheck(){
    if(!ticking){ ticking=true; requestAnimationFrame(check); }
  }

  document.addEventListener("focusin",function(e){
    var t=e.target;
    while(t && t!==document.body){
      if(t.hasAttribute && t.hasAttribute("data-reveal")){
        t.classList.add("is-in");
        var ix=els.indexOf(t);
        if(ix>-1) els.splice(ix,1);
      }
      t=t.parentElement;
    }
  });

  addEventListener("scroll",requestCheck,{passive:true});
  addEventListener("resize",requestCheck);
  check();
})();
(function(){
  var root=document.documentElement;
  var btn=document.getElementById("theme-toggle");
  var meta=document.querySelector('meta[name="theme-color"]');
  var media=window.matchMedia("(prefers-color-scheme: dark)");

  function current(){
    var set=root.getAttribute("data-theme");
    if(set==="light"||set==="dark") return set;
    return media.matches?"dark":"light";
  }

  function sync(){
    var mode=current();
    var dark=mode==="dark";
    btn.dataset.mode=mode;
    root.setAttribute("data-mode",mode);
    var label=dark?"Switch to light theme":"Switch to dark theme";
    btn.setAttribute("aria-label",label);
    btn.setAttribute("title",label);
    if(meta) meta.setAttribute("content",dark?"#0C0E0D":"#F4F0E8");
  }

  btn.addEventListener("click",function(){
    var next=current()==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("theme",next);}catch(e){}
    sync();
  });

  if(media.addEventListener) media.addEventListener("change",sync);
  else if(media.addListener) media.addListener(sync);

  sync();
})();
