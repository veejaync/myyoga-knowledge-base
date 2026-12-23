(function(){
  var themes=[["olive","Olive (current)","#6c794b"],["sand","Sand & terracotta","#b0623e"],["mist","Mist & teal","#3f7f86"],["dusk","Dusk & plum","#7b5a9c"],["rose","Rose clay","#b35a5a"],["night","Night moss","#a9b97a"]];
  var pats=[["none","Plain"],["dots","Dots"],["lines","Lines"],["grid","Grid"],["rings","Rings"],["diagonal","Diagonal"]];
  var q=new URLSearchParams(location.search),root=document.documentElement;
  function get(k,d){return q.get(k)||localStorage.getItem("yoga-draft-"+k)||d}
  function set(k,v){root.setAttribute("data-"+k,v);try{localStorage.setItem("yoga-draft-"+k,v)}catch(e){}mark()}
  root.setAttribute("data-theme",get("theme","olive"));root.setAttribute("data-pattern",get("pattern","dots"));
  var box;
  function mark(){if(!box)return;box.querySelectorAll("[data-t]").forEach(function(b){b.classList.toggle("on",b.dataset.t===root.dataset.theme)});box.querySelectorAll("[data-p]").forEach(function(b){b.classList.toggle("on",b.dataset.p===root.dataset.pattern)})}
  document.addEventListener("DOMContentLoaded",function(){
    box=document.createElement("div");box.className="studio";
    box.innerHTML='<div class="panel"><h5>Colour</h5><div class="sw">'+themes.map(function(t){return '<button data-t="'+t[0]+'" title="'+t[1]+'" aria-label="'+t[1]+'" style="background:'+t[2]+'"></button>'}).join("")+'</div><h5>Background pattern</h5><div class="pt">'+pats.map(function(p){return '<button data-p="'+p[0]+'">'+p[1]+'</button>'}).join("")+'</div></div><button class="toggle" type="button">Style studio</button>';
    document.body.appendChild(box);
    box.querySelector(".toggle").onclick=function(e){e.stopPropagation();box.classList.toggle("open")};
    box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.t)set("theme",b.dataset.t);if(b.dataset.p)set("pattern",b.dataset.p)});
    document.addEventListener("click",function(e){if(box.classList.contains("open")&&!box.contains(e.target))box.classList.remove("open")});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")box.classList.remove("open")});
    if(q.get("studio")==="open")box.classList.add("open");
    mark();

    // Header gains a compact, shadowed state after scrolling
    function onScroll(){root.classList.toggle("scrolled",window.scrollY>10)}
    onScroll();window.addEventListener("scroll",onScroll,{passive:true});

    // Reveal on scroll: sections, cards and steps fade up gently as they enter view
    var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els=document.querySelectorAll(".section-head,.card,.steps li,.band,.empty,.note-banner,.tabs,.page-head table,.col table,.docs article>*");
    var perParent=[];
    els.forEach(function(el){
      el.classList.add("reveal");
      if(reduce){el.classList.add("in");return}
      var p=el.parentNode,i=perParent.indexOf(p);
      if(i<0){perParent.push(p);p._rc=0}
      el.style.transitionDelay=Math.min(p._rc*70,350)+"ms";p._rc++;
    });
    if(!reduce){
      if("IntersectionObserver" in window){
        var io=new IntersectionObserver(function(entries){
          entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
        },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
        els.forEach(function(el){io.observe(el)});
      }else{
        els.forEach(function(el){el.classList.add("in")});
      }
    }
  });
})();
