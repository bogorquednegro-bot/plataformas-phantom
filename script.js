(function(){
  var NUM="526692659262";
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12}):null;
  function observe(el){if(io)io.observe(el);else el.classList.add("in");}
  var cv=document.getElementById("fx"),cx=cv.getContext("2d"),P=[],W=0,H=0;
  function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
  size();addEventListener("resize",size);
  for(var k=0;k<Math.min(80,Math.floor(innerWidth/16));k++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.4+.12,a:Math.random()*6.28});
  function draw(){
    cx.clearRect(0,0,W,H);
    P.forEach(function(p){
      p.y-=p.v;p.a+=.012;p.x+=Math.sin(p.a)*.3;
      if(p.y<-6){p.y=H+6;p.x=Math.random()*W;}
      cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.28);
      cx.fillStyle="rgba(196,170,255,"+(.25+.4*Math.abs(Math.sin(p.a)))+")";
      cx.shadowColor="#a78bfa";cx.shadowBlur=10;cx.fill();
    });
    if(!rm)requestAnimationFrame(draw);
  }
  draw();
  Array.prototype.forEach.call(document.querySelectorAll(".steps li,.feat,section>h2,section>.lead"),function(el){el.classList.add("rv");observe(el);});
  function link(t){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t);}
  var general=link("Hola Phantom, quiero comprar una de tus plataformas");
  ["fab","herowa","navwa"].forEach(function(id){document.getElementById(id).href=general;});
  document.getElementById("nba").href=link("Hola Phantom, quiero comprar NBA");
  // [sigla, nombre, precio, categoría, color]
  var items=[
    ["N","Netflix",95,"Video","#e50914"],["D+","Disney+",69,"Video","#4f8dff"],
    ["D+P","Disney Premium",95,"Video","#4f8dff"],["HBO","HBO",69,"Video","#c9b8ff"],
    ["P","Prime Video",69,"Video","#27b4ff"],["tv+","Apple TV+",69,"Video","#e6e6e6"],
    ["ViX","ViX",69,"Video","#ff8a1f"],["P+","Paramount+",70,"Video","#5b8cff"],
    ["U+","Universal+",69,"Video","#6a9bff"],["R","Vivir Rakuten",70,"Video","#ff4d63"],
    ["F1","Fox One",95,"Video","#ffb020"],["PH","PH",69,"Video","#c58bff"],
    ["TV","IPTV",69,"Video","#3bb0ff"],["PX","Plex",69,"Video","#e5a00d"],
    ["YT","YouTube",95,"Video","#ff3b3b"],["Sp","Spotify",95,"Música","#1ed760"],
    ["Dz","Deezer",69,"Música","#d9b8ff"],["CR","Crunchyroll",79,"Anime","#ff8a1f"]
  ];
  var cats=["Todo","Video","Música","Anime"];
  var grid=document.getElementById("grid"),chips=document.getElementById("chips");
  function render(cat){
    grid.innerHTML="";
    items.forEach(function(it){
      if(cat!=="Todo"&&it[3]!==cat)return;
      var a=document.createElement("a");
      a.className="card rv";a.target="_blank";a.rel="noopener";
      a.href=link("Hola Phantom, quiero comprar "+it[1]);
      a.setAttribute("aria-label","Comprar "+it[1]+" por "+it[2]+" pesos al mes");
      a.innerHTML='<span class="tile"></span><span class="info"><b></b><small></small></span><span class="pr"><strong></strong><small>1 mes</small></span>';
      var t=a.querySelector(".tile");t.textContent=it[0];t.style.color=it[4];t.style.background=it[4]+"22";t.style.border="1px solid "+it[4]+"55";
      a.querySelector("b").textContent=it[1];
      a.querySelector(".info small").textContent=it[3];
      a.querySelector("strong").textContent="$"+it[2];
      grid.appendChild(a);observe(a);
    });
  }
  cats.forEach(function(c,i){
    var b=document.createElement("button");
    b.className="chip";b.type="button";b.textContent=c;b.setAttribute("aria-pressed",i===0?"true":"false");
    b.onclick=function(){
      Array.prototype.forEach.call(chips.children,function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");render(c);
    };
    chips.appendChild(b);
  });
  render("Todo");
})();
