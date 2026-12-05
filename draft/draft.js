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
    box.querySelector(".toggle").onclick=function(){box.classList.toggle("open")};
    box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.t)set("theme",b.dataset.t);if(b.dataset.p)set("pattern",b.dataset.p)});
    if(q.get("studio")==="open")box.classList.add("open");
    mark();
  });
})();
