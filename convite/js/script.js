/* ===== CONFIGURAÇÃO – edite apenas este bloco ===== */
const C={
  n1:"Constança", n2:"Roberto", ini:"C&R",
  date:"2027-05-16T16:00:00",          // data e hora (AAAA-MM-DDTHH:MM:SS)
  dur:5,                                // duração em horas (ficheiro .ics)
  pai1:"Mateus Zimba", pai2:"Maria Zimba",
  wa:"258834966519",                    // WhatsApp dos noivos (código do país + número, sem +)
  capa:"assets/img/1.jpg",
  fotos:["assets/img/1.jpg","assets/img/2.jpg","assets/img/3.jpg","assets/img/4.jpg","assets/img/1.jpg"],
  locais:[
    {t:"IGREJA DE [NOME DA IGREJA]", nome:"Igreja de [Nome]", end:"Endereço completo da igreja, Maputo"},
    {t:"RECEPÇÃO NO [NOME DO LOCAL]", nome:"[Nome do espaço]", end:"Endereço do espaço, Maputo"}],
  dress:{txt:"Traje formal em tons terrosos", cores:["#4a3224","#8b6a4a","#d4b483","#faf6ee"]},
  prog:[["16:30","Chegada dos convidados","🚪"],["17:00","Cerimónia religiosa","⛪"],["18:30","Cocktail no jardim","🥂"],["20:00","Jantar e brinde","🍽️"],["23:30","Dança e festa","💃"]],
  faq:[["Posso levar acompanhante?","Pedimos que venha apenas quem consta no convite. Em caso de dúvida, contacte-nos."],
       ["Há estacionamento no local?","Sim, o espaço dispõe de estacionamento gratuito para os convidados."],
       ["A cerimónia é ao ar livre?","A cerimónia decorre no interior da igreja; o cocktail será no jardim."]],
  presentes:{msg:"A vossa presença é o nosso maior presente. Se desejarem presentear-nos:",
             itens:["Contribuição para a lua-de-mel","Electrodomésticos para a casa","Roupa de cama e banho"]}
};

/* ===== Utilitários ===== */
const $=s=>document.querySelector(s), D=new Date(C.date), pad=n=>String(n).padStart(2,"0");
document.querySelectorAll("[data-c]").forEach(e=>e.textContent=C[e.dataset.c]);
$("#capa").src=C.capa;
const mes=D.toLocaleDateString("pt-PT",{month:"long"});

/* ===== Envelope e música ===== */
const a=$("#aud"), m=$("#mus"); a.volume=.5;
m.onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();
a.onplay=a.onpause=()=>m.classList.toggle("off",a.paused);   // retoma de onde parou
$("#seal").onclick=()=>{
  $("#env").classList.add("open"); a.play().catch(()=>{}); m.hidden=false;     // 1.ª interação
  setTimeout(()=>{$("#env").classList.add("gone");document.body.classList.remove("lock")},1500);
};

/* ===== Data ===== */
$("#dd").textContent=D.getDate(); $("#dm").textContent=mes; $("#dy").textContent=D.getFullYear();
$("#dw").textContent=D.toLocaleDateString("pt-PT",{weekday:"long"})+", às "+pad(D.getHours())+":"+pad(D.getMinutes());

/* ===== Galeria ===== */
const trk=$("#trk"); trk.innerHTML=C.fotos.map((f,i)=>`<img src="${f}" loading="lazy" alt="Foto ${i+1}">`).join("");
$("#dots").innerHTML=C.fotos.map(()=>"<i></i>").join("");
const imgs=[...trk.children], dots=[...$("#dots").children];
const upd=()=>{let c=trk.scrollLeft+trk.clientWidth/2,b=0,d=1e9;
  imgs.forEach((im,i)=>{const x=Math.abs(im.offsetLeft+im.offsetWidth/2-c);if(x<d){d=x;b=i}});
  imgs.forEach((im,i)=>{im.classList.toggle("on",i==b);dots[i].classList.toggle("on",i==b)})};
trk.onscroll=upd; window.onload=upd; upd();
const go=n=>trk.scrollBy({left:n*trk.clientWidth*.72,behavior:"smooth"});
$("#pv").onclick=()=>go(-1); $("#nx").onclick=()=>go(1);
dots.forEach((d,i)=>d.onclick=()=>imgs[i].scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}));

/* ===== Calendário + .ics ===== */
const y=D.getFullYear(), mo=D.getMonth(), first=new Date(y,mo,1).getDay(), n=new Date(y,mo+1,0).getDate();
$("#calt").textContent=mes+" "+y;
$("#cal").innerHTML=["DOM","SEG","TER","QUA","QUI","SEX","SÁB"].map(x=>`<b>${x}</b>`).join("")+"<i></i>".repeat(first)+
  Array.from({length:n},(_,i)=>`<span class="${i+1==D.getDate()?"hl":""}">${i+1}</span>`).join("");
const f=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,"");
$("#ics").onclick=()=>{
  const t=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Convite//PT","BEGIN:VEVENT","UID:"+f(D)+"@convite","DTSTAMP:"+f(new Date()),
    "DTSTART:"+f(D),"DTEND:"+f(new Date(+D+C.dur*36e5)),`SUMMARY:Casamento de ${C.n1} e ${C.n2}`,
    "LOCATION:"+C.locais[0].nome+", "+C.locais[0].end,"END:VEVENT","END:VCALENDAR"].join("\r\n");
  const l=document.createElement("a"); l.href=URL.createObjectURL(new Blob([t],{type:"text/calendar"}));
  l.download="casamento.ics"; l.click();
};

/* ===== Mapas ===== */
$("#locs").innerHTML=C.locais.map(p=>{const q=encodeURIComponent(p.nome+", "+p.end);
  return `<section class="loc"><h2>${p.t}</h2><p><b>${p.nome}</b></p><p>${p.end}</p>
  <iframe loading="lazy" title="${p.nome}" src="https://maps.google.com/maps?q=${q}&output=embed"></iframe>
  <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">ABRIR NO MAPA</a></section>`}).join("");

/* ===== Dress code, programação ===== */
$("#dtxt").textContent=C.dress.txt;
$("#dcol").innerHTML=C.dress.cores.map(c=>`<i style="background:${c}"></i>`).join("");
$("#prog").innerHTML=C.prog.map(p=>`<li><b>${p[0]}</b>${p[2]} ${p[1]}</li>`).join("");

/* ===== Presentes (modal) ===== */
$("#gmsg").textContent=C.presentes.msg;
$("#glist").innerHTML=C.presentes.itens.map(i=>`<li>${i}</li>`).join("");
$("#gift").onclick=()=>$("#gm").showModal(); $("#gx").onclick=()=>$("#gm").close();
$("#gm").onclick=e=>{if(e.target.id=="gm")e.target.close()};

/* ===== Contagem decrescente ===== */
const T=setInterval(tick,1000); tick();
function tick(){
  const s=Math.floor((D-Date.now())/1e3);
  if(s<=0){clearInterval(T);$("#cd").innerHTML='<p class="done">Hoje é o nosso grande dia! 💍</p>';return}
  [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((v,i)=>$("#c"+i).textContent=pad(v));
}

/* ===== Perguntas frequentes (accordion) ===== */
$("#faq").innerHTML=C.faq.map(q=>`<button class="q">${q[0]}</button><div class="a"><p>${q[1]}</p></div>`).join("");
document.querySelectorAll(".q").forEach(b=>b.onclick=()=>{
  const p=b.nextElementSibling, on=b.classList.toggle("on");
  p.style.maxHeight=on?p.scrollHeight+"px":0;
});

/* ===== RSVP → WhatsApp ===== */
$("#rsvp").onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target), nome=d.get("nome").trim(), r=d.get("r"), msg=d.get("msg").trim();
  if(!nome||!r){$("#err").textContent="Indique o nome e se irá comparecer.";return}
  $("#err").textContent="";
  const url="https://wa.me/"+C.wa+"?text="+encodeURIComponent(
    `Olá! Confirmação de presença no casamento de ${C.n1} & ${C.n2}.\n\nConvidado(s): ${nome}\nResposta: ${r}`+(msg?`\nMensagem: ${msg}`:""));
  $("#wl").href=url; e.target.hidden=true; $("#ok").hidden=false; window.open(url,"_blank");
};

/* ===== Convidado personalizado (link /convidado/Nome) ===== */
const g = decodeURIComponent((location.pathname.split("/convidado/")[1] || "").replace(/\/$/, ""))
  .replace(/-/g, " ").trim().split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
if (g) {
  const p = document.createElement("p"); p.className = "script sm"; p.textContent = "Convite para " + g;
  $(".cover").prepend(p); $("[name=nome]").value = g;          // saudação + RSVP já preenchido
}
