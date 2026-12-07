(function(){
var WA="447862601806";
function wa(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent(text);}

/* ---------- neon line-art illustrations (used until real product photos are added) ---------- */
var ICON={
 controller:'<path d="M40 80 Q40 60 60 60 H140 Q160 60 160 80 L172 132 Q176 152 156 152 Q146 152 138 138 L128 122 H72 L62 138 Q54 152 44 152 Q24 152 28 132 Z"/><path d="M62 92 v24 M50 104 h24"/><circle cx="134" cy="96" r="6"/><circle cx="150" cy="110" r="6"/>',
 chair:'<path d="M70 20 h60 q10 0 10 10 v80 q0 10 -10 10 h-60 q-10 0 -10 -10 v-80 q0 -10 10 -10z"/><path d="M84 40 h32"/><path d="M55 122 h90 q8 0 8 8 v6 h-106 v-6 q0 -8 8 -8z"/><path d="M48 92 v30 M152 92 v30 M100 136 v28 M60 180 L100 164 L140 180 M100 164 v18"/><circle cx="60" cy="184" r="5"/><circle cx="140" cy="184" r="5"/><circle cx="100" cy="186" r="5"/>',
 desk:'<path d="M30 30 h140 v86 h-140z"/><path d="M44 100 l30 -30 l20 18 l30 -40 l32 34"/><path d="M100 116 v20 M80 136 h40 M10 150 h180 M24 150 v40 M176 150 v40 M60 143 h60"/>',
 headset:'<path d="M50 112 V95 a50 50 0 0 1 100 0 V112"/><path d="M38 105 h22 v50 h-22 q-8 0 -8 -8 v-34 q0 -8 8 -8z"/><path d="M162 105 h-22 v50 h22 q8 0 8 -8 v-34 q0 -8 -8 -8z"/><path d="M45 155 q0 25 32 25 h12"/><circle cx="93" cy="180" r="4"/>',
 earbuds:'<path d="M50 100 h100 q20 0 20 20 v30 q0 25 -25 25 h-90 q-25 0 -25 -25 v-30 q0 -20 20 -20z"/><path d="M30 120 h140"/><circle cx="78" cy="62" r="15"/><circle cx="122" cy="62" r="15"/><path d="M78 77 v18 M122 77 v18"/><circle cx="100" cy="150" r="3"/>',
 watch:'<path d="M78 18 h44 v42 M78 18 v42 M78 140 v42 h44 v-42"/><path d="M65 60 h70 q12 0 12 12 v56 q0 12 -12 12 h-70 q-12 0 -12 -12 v-56 q0 -12 12 -12z"/><path d="M70 100 h16 l8 -16 l10 32 l8 -16 h18"/><path d="M147 90 h6 v18 h-6"/>',
 speaker:'<path d="M60 30 h80 q15 0 15 15 v110 q0 15 -15 15 h-80 q-15 0 -15 -15 v-110 q0 -15 15 -15z"/><circle cx="100" cy="85" r="30"/><circle cx="100" cy="85" r="10"/><path d="M82 140 h36 M70 155 h60"/>',
 phone:'<path d="M70 18 h60 q12 0 12 12 v140 q0 12 -12 12 h-60 q-12 0 -12 -12 v-140 q0 -12 12 -12z"/><path d="M90 30 h20"/><path d="M106 70 l-18 30 h16 l-6 28 l20 -34 h-16 z"/>',
 scooter:'<circle cx="46" cy="166" r="18"/><circle cx="164" cy="166" r="18"/><path d="M46 158 h96 l22 8"/><path d="M164 166 L146 40 M128 40 h34"/><path d="M28 150 q18 -18 36 0"/><circle cx="149" cy="62" r="4"/>',
 kidscooter:'<circle cx="42" cy="170" r="12"/><circle cx="134" cy="172" r="12"/><circle cx="158" cy="172" r="12"/><path d="M42 160 h90"/><path d="M146 166 L130 52 M112 52 h36"/>',
 helmet:'<path d="M30 132 a70 70 0 0 1 140 0 z"/><path d="M60 104 q40 -28 80 0 M74 80 q26 -16 52 0"/><path d="M60 132 q40 44 80 0"/><path d="M160 116 h14"/>'
};
function art(icons,c1,c2,wide,grid){
  var W=wide?1600:400,H=wide?700:300,id="g"+Math.random().toString(36).slice(2,7);
  var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" role="img">'+
  '<defs><radialGradient id="'+id+'r" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="'+c1+'" stop-opacity=".35"/><stop offset="1" stop-color="#05050a" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="'+id+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0b14"/><stop offset="1" stop-color="#05050a"/></linearGradient>'+
  '<linearGradient id="'+id+'s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient>'+
  '<filter id="'+id+'f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="'+(wide?7:4)+'" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+
  '<rect width="'+W+'" height="'+H+'" fill="url(#'+id+'b)"/><rect width="'+W+'" height="'+H+'" fill="url(#'+id+'r)"/>';
  if(grid){var g='';for(var i=-20;i<=20;i++){g+='<line x1="'+(W/2)+'" y1="'+(H*0.55)+'" x2="'+(W/2+i*W/10)+'" y2="'+H+'"/>';}
    for(var j=0;j<8;j++){var y=H*0.55+Math.pow(j/8,1.8)*H*0.45;g+='<line x1="0" y1="'+y+'" x2="'+W+'" y2="'+y+'"/>';}
    s+='<g stroke="'+c2+'" stroke-opacity=".22" stroke-width="1.2">'+g+'</g>';}
  var n=icons.length,sc=wide?2.2:1.15,step=wide?380:0,x0=wide?W*0.7-(n-1)*step/2-100*sc:W/2-100*sc,y0=wide?H/2-110*sc+40:H/2-100*sc;
  for(var k=0;k<n;k++){
    s+='<g transform="translate('+(x0+k*step)+','+y0+') scale('+sc+')" fill="none" stroke="url(#'+id+'s)" stroke-width="'+(wide?3.2:4)+'" stroke-linecap="round" stroke-linejoin="round" filter="url(#'+id+'f)">'+ICON[icons[k]]+'</g>';
  }
  for(var p=0;p<(wide?40:14);p++){s+='<circle cx="'+(Math.random()*W).toFixed(0)+'" cy="'+(Math.random()*H*0.6).toFixed(0)+'" r="'+(Math.random()*1.8+0.4).toFixed(1)+'" fill="'+(p%2?c1:c2)+'" opacity="'+(Math.random()*0.6+0.2).toFixed(2)+'"/>';}
  return s+'</svg>';
}

/* ---------- catalogue ---------- */
var ASK="Ask for price";
var CATS={
 furniture:{label:"Furniture",kicker:"Sofas & living room",title:"Comfort that feels like home",
  text:"Leather recliner sets and big family corner sofas. Delivery in 3–4 days across the UK, Scotland and Ireland.",
  hero:'<img src="img/furniture-hero.jpg" alt="Brown leather recliner sofa set in a bright living room">',
  items:[
   {t:"Roma Recliner Set 3+2 – Grey",p:"£550",d:"3 seater + 2 seater with manual recliner seats, easy-clean leather look. Also in Black and Brown.",img:"img/roma-grey-set.jpg"},
   {t:"Roma Recliner Set 3+2 – Black",p:"£550",d:"Classic black 3+2 recliner set for a modern living room. Also in Grey and Brown.",img:"img/roma-black-set.jpg"},
   {t:"Roma Recliner – 3 or 2 Seater",p:"From £300",d:"3 seater £350 • 2 seater £300. Manual recliner seats. Black, Brown or Grey.",img:"img/roma-recliner.jpg"},
   {t:"Roma Corner Recliner – Black",p:"£580",d:"Big family corner sofa with recliner seats and built-in cup holders.",img:"img/roma-corner-black.jpg"},
   {t:"Roma Corner Recliner – Grey",p:"£580",d:"Light grey corner recliner with cup holders. Also in Black and Brown.",img:"img/roma-corner-grey.jpg"},
   {t:"Fabric Corner Sofa 240 × 240 cm",p:"Special offer – ask today's price",ask:true,d:"Plush fabric corner sofa with bolster cushions. Grey, Black, Cream or Mink. Quote code 711.",img:"img/fabric-corner-711.jpg",code:"711"}
  ]},
 gaming:{label:"Gaming",kicker:"Gaming gear",title:"Level up your setup",
  text:"Chairs, desks and accessories for long sessions and better play. Message us for what's in stock today.",
  hero:'<img src="https://images.unsplash.com/photo-1775410631936-7de96322df0b?w=1600&h=800&fit=crop&auto=format&q=75" alt="Gaming setup with RGB lights">',
  items:[
   {t:"Gaming Chair",d:"Ergonomic racing-style chair with headrest and lumbar pillows.",img:"https://images.unsplash.com/photo-1770194993269-2521ad916c23?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Gaming Desk",d:"Wide gaming desk with room for monitors, PC and accessories.",img:"https://images.unsplash.com/photo-1636487658609-28282bb5a3a0?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Gaming Headset",d:"Over-ear gaming headset with microphone for clear team chat.",img:"https://images.unsplash.com/photo-1610041321327-b794c052db27?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Game Controller",d:"Wireless controller for PC and console gaming.",img:"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800&h=600&fit=crop&auto=format&q=75"}
  ],
  subs:[["gear","🎧 Gaming Gear"],["games","🕹️ Our Games"],["services","🛠️ Services"],["privacy","🔒 Privacy"]],
  games:[
   {g:"Driving & Parking",t:"Prado Car Games: Modern Parking",d:"Master precise 4x4 SUV parking challenges and sharpen your driving skills across demanding courses.",img:"img/games/prado-car-games.webp"},
   {g:"Police Action",t:"Police Chase Games: Crime City",d:"Patrol a crime-filled city, chase suspects, and complete high-energy missions in police cars and stunt bikes.",img:"img/games/police-chase-games.webp"},
   {g:"Casual",t:"Smash Cracker Relief Game",d:"Take a satisfying, stress-relieving break by smashing crackers in quick, playful sessions.",img:"img/games/smash-cracker-relief.webp"},
   {g:"Platformer",t:"Happy Jelly Jump 3D Game",d:"Jump between colorful platforms, collect fruit jellies, and avoid obstacles across lively challenges.",img:"img/games/happy-jelly-jump.webp"}
  ],
  services:[
   ["Game Design","Systems design, level architecture, narrative structure, and player psychology — the invisible scaffolding of great play."],
   ["Art & Animation","From hand-painted environments to stylized 3D characters. We craft visual identities that feel unmistakably ours."],
   ["Engineering","Custom tooling, performant engines, and rock-solid netcode. We build the tech that makes the magic reliable."],
   ["Audio & Music","Adaptive soundscapes and original scores composed in-house. Sound is half the experience."],
   ["Production","Agile pipelines, milestone planning, and publishing partnerships that respect creative vision."],
   ["Live Operations","Post-launch support, seasonal content, and community stewardship. The game lives beyond launch day."]
  ],
  process:[
   ["Concept","We prototype fast, fail fast, and chase the feeling. If the core loop isn't fun in a gray box, it won't be fun in final art."],
   ["Pre-Production","Vertical slice. Art direction locked. Technical risks resolved. We know what we're building before we commit to building it."],
   ["Production","Bi-weekly playtests, internal reviews, and a culture of honest feedback. The team plays the game — constantly."],
   ["Polish & Launch","The last 10% is 90% of the work. We ship when it's ready — and we ship it right."],
   ["Live & Evolve","Community-first post-launch. Patches, content, and listening. The conversation doesn't end at release."]
  ]},
 electronics:{label:"Electronics",kicker:"Everyday tech",title:"Smart tech for every day",
  text:"Earbuds, smartwatches, speakers and charging gear. Ask us on WhatsApp for models and prices.",
  hero:'<img src="https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=1600&h=800&fit=crop&auto=format&q=75" alt="Phone, controller and gadgets on a dark table">',
  items:[
   {t:"Wireless Earbuds",d:"True wireless earbuds with charging case.",img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Smartwatch",d:"Fitness tracking, notifications and heart-rate display.",img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Bluetooth Speaker",d:"Portable speaker with colourful lights, for home or outdoors.",img:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Phone & Charging",d:"Fast chargers, cables and power banks for your phone.",img:"https://images.unsplash.com/photo-1760708825913-65a50b3dc39b?w=800&h=600&fit=crop&auto=format&q=75"}
  ]},
 scooties:{label:"Scooties",kicker:"Scooters & rides",title:"Ride your way",
  text:"Electric scooters, kids' scooters and safety gear.",
  note:"UK note: privately owned e-scooters can only be ridden on private land, not on public roads or pavements.",
  hero:'<img src="https://images.unsplash.com/photo-1760386128692-81476422e599?w=1600&h=800&fit=crop&auto=format&q=75" alt="Electric scooter parked on a street">',
  items:[
   {t:"Electric Scooter",d:"Foldable electric scooter. In the UK, for use on private land only.",img:"https://images.unsplash.com/photo-1597260491619-bab87197869f?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Kids' Scooter",d:"Easy-to-ride kick scooter for kids.",img:"https://images.unsplash.com/photo-1494886306776-1f68f55caffb?w=800&h=600&fit=crop&auto=format&q=75"},
   {t:"Helmet & Safety Gear",d:"Lightweight helmet for scooter and bike rides.",img:"https://images.unsplash.com/photo-1596731530340-64945278d9f6?w=800&h=600&fit=crop&auto=format&q=75"}
  ]}
};
var COL={gaming:["#c15bff","#00f0ff"],electronics:["#3b9bff","#8fdcff"],scooties:["#a6e635","#ff9a4d"]};

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var EMAIL="mintofun18@gmail.com";
function itemCards(key,items){
  var h='<div class="grid">';
  items.forEach(function(it,i){
    var media=it.img?'<img loading="lazy" src="'+it.img+'" alt="'+esc(it.t)+'">':art([it.icon],COL[key][0],COL[key][1],false,key==="gaming");
    var price=it.p?it.p:ASK,ask=it.ask||!it.p;
    var msg="Hi EcoomNova, I'm interested in: "+it.t+(it.code?" (code "+it.code+")":"")+". Is it available?";
    h+='<article class="card" style="animation-delay:'+(i*0.08)+'s"><div class="card-media">'+media+'</div><div class="card-body"><h3>'+esc(it.t)+'</h3><span class="price'+(ask?' ask':'')+'">'+esc(price)+'</span><p>'+esc(it.d)+'</p><a class="btn" target="_blank" rel="noopener" href="'+wa(msg)+'">Order on WhatsApp</a></div></article>';
  });
  return h+'</div>';
}
function subBody(c,sub){
  if(sub==="games"){
    var h='<div class="sec-title"><h2>Games we\'re proud of</h2><span>By Minto Studio</span></div><div class="grid games">';
    c.games.forEach(function(g,i){
      h+='<article class="card" style="animation-delay:'+(i*0.08)+'s"><div class="card-media"><img loading="lazy" src="'+g.img+'" alt="'+esc(g.t)+'"></div><div class="card-body"><span class="genre">'+esc(g.g)+'</span><h3>'+esc(g.t)+'</h3><p>'+esc(g.d)+'</p><a class="btn alt" href="mailto:'+EMAIL+'?subject='+encodeURIComponent(g.t)+'">Ask about this game</a></div></article>';
    });
    return h+'</div>';
  }
  if(sub==="services"){
    var h='<div class="sec-title"><h2>What we do</h2><span>Capabilities across the full pipeline</span></div><div class="grid svc">';
    c.services.forEach(function(x,i){h+='<article class="card svc-card" style="animation-delay:'+(i*0.06)+'s"><div class="card-body"><b class="num">0'+(i+1)+'</b><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div></article>';});
    h+='</div><div class="sec-title"><h2>How we work</h2><span>From spark to ship</span></div><ol class="steps">';
    c.process.forEach(function(x,i){h+='<li><b>0'+(i+1)+'</b><div><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div></li>';});
    h+='</ol><div class="cta-band"><div><h3>Have a project in mind?</h3><p>Publishing partnerships, game development or just want to say hi — we\'d love to hear from you.</p></div><div class="hero-cta"><a class="btn" href="mailto:'+EMAIL+'">Email '+EMAIL+'</a><a class="btn alt" target="_blank" rel="noopener" href="'+wa("Hi, I have a game project in mind.")+'">WhatsApp</a></div></div>';
    return h;
  }
  if(sub==="privacy"){
    return '<div class="sec-title"><h2>Games privacy</h2><span>Minto Studio games</span></div><div class="card privacy-card" style="animation-delay:0s"><div class="card-body">'+
      '<p>Minto Studio respects your privacy. Our games may process details you choose to share (such as a support request) and technical information like device model, OS and app version, crash reports and gameplay data. We use it to run and improve our games, give support and meet legal duties. Some games use third-party tools for ads, analytics and crash reports, and we ask for tracking permission where the platform requires it. We don\'t sell personal information.</p>'+
      '<p>Privacy contact: <a href="mailto:'+EMAIL+'">'+EMAIL+'</a></p>'+
      '<div class="hero-cta"><a class="btn alt" href="games-privacy.html">Read the full games privacy policy</a><a class="btn alt" href="privacy.html">Shop privacy</a></div></div></div>';
  }
  return '<div class="sec-title"><h2>Gaming gear</h2><span>'+c.items.length+' items • message us for stock</span></div>'+itemCards("gaming",c.items);
}
function render(key,sub){
  var c=CATS[key],h='';
  h+='<section class="hero"><div class="hero-media">'+c.hero+'</div><div class="hero-text"><span class="kicker">'+esc(c.kicker)+'</span><h1>'+esc(c.title)+'</h1><p>'+esc(c.text)+'</p>'+
     '<div class="hero-cta"><a class="btn" target="_blank" rel="noopener" href="'+wa("Hi EcoomNova, I'm interested in "+c.label+".")+'">Order on WhatsApp</a><a class="btn alt" href="#'+key+(c.subs?'/'+(sub||'gear'):'')+'" data-jump>See items</a></div>'+
     (c.note?'<p class="note">'+esc(c.note)+'</p>':'')+'</div></section>';
  if(c.subs){
    sub=sub||c.subs[0][0];
    h+='<nav class="subtabs" id="items" aria-label="Gaming sections">';
    c.subs.forEach(function(s){h+='<a class="subtab'+(s[0]===sub?' active':'')+'" href="#'+key+'/'+s[0]+'">'+s[1]+'</a>';});
    return h+'</nav><div id="subview">'+subBody(c,sub)+'</div>';
  }
  return h+'<div class="sec-title" id="items"><h2>'+esc(c.label)+'</h2><span>'+c.items.length+' items • message us for stock</span></div>'+itemCards(key,c.items);
}
var view=document.getElementById('view'),cur=null,curSub=null;
function show(key,sub,first){
  if(!CATS[key])key="furniture";
  var c=CATS[key];
  if(c.subs){if(!c.subs.some(function(s){return s[0]===sub;}))sub=c.subs[0][0];}else sub=null;
  if(key===cur&&sub===curSub)return;
  if(key===cur&&c.subs){ // same tab, switch sub-section
    curSub=sub;
    document.querySelectorAll('.subtab').forEach(function(t){t.classList.toggle('active',t.getAttribute('href')==='#'+key+'/'+sub);});
    var sv=document.getElementById('subview');sv.classList.add('out');
    setTimeout(function(){sv.innerHTML=subBody(c,sub);requestAnimationFrame(function(){sv.classList.remove('out');});},250);
    return;
  }
  cur=key;curSub=sub;
  document.querySelectorAll('.tab').forEach(function(t){var on=t.dataset.tab===key;t.classList.toggle('active',on);t.setAttribute('aria-selected',on);if(on&&t.scrollIntoView&&!first)t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});});
  document.title="EcoomNova – "+c.label;
  var sel=document.querySelector('#qq select');if(sel)sel.value=c.label;
  if(first){document.body.dataset.cat=key;view.innerHTML=render(key,sub);return;}
  view.classList.add('out');
  setTimeout(function(){document.body.dataset.cat=key;view.innerHTML=render(key,sub);window.scrollTo({top:0,behavior:'smooth'});requestAnimationFrame(function(){view.classList.remove('out');});},300);
}
function fromHash(first){
  var h=(location.hash||'').slice(1);
  if(h==='items'){var it=document.getElementById('items');it&&it.scrollIntoView({behavior:'smooth'});return;}
  var p=h.split('/');show(CATS[p[0]]?p[0]:(cur||'furniture'),p[1]||null,first);
}
window.addEventListener('hashchange',function(){fromHash(false);});
view.addEventListener('click',function(e){var a=e.target.closest('[data-jump]');if(a){setTimeout(function(){var it=document.getElementById('items');it&&it.scrollIntoView({behavior:'smooth'});},350);}});
fromHash(true);
document.getElementById('y').textContent=new Date().getFullYear();

/* ---------- quick query ---------- */
var modal=document.getElementById('modal');
function openQ(){modal.hidden=false;setTimeout(function(){var t=modal.querySelector('textarea');t&&t.focus();},50);}
function closeQ(){modal.hidden=true;}
document.querySelectorAll('[data-open-query]').forEach(function(b){b.addEventListener('click',openQ);});
modal.addEventListener('click',function(e){if(e.target===modal||e.target.hasAttribute('data-close'))closeQ();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeQ();});
document.getElementById('qq').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,name=f.name.value.trim(),cat=f.cat.value,msg=f.msg.value.trim();
  var text="Hi EcoomNova"+(name?", I'm "+name:"")+". Query about "+cat+": "+msg;
  window.open(wa(text),'_blank','noopener');closeQ();f.reset();
});

/* ---------- helper robot: pops up at a random spot now and then ---------- */
var robot=document.getElementById('robot'),bubble=document.getElementById('bubble');
var LINES={furniture:["Looking for a sofa? 🛋️","Want today's price? Ask me!"],gaming:["Ready to level up? 🎮","Need a gaming chair? Ask me!"],electronics:["Need new earbuds? 🎧","Ask me about gadgets!"],scooties:["Looking for a scooter? 🛴","Ask me about helmets!"],all:["Need help? Ask me!","Got a question? Tap me!","Quick reply on WhatsApp 💬"]};
function pop(){
  if(!modal.hidden){return setTimeout(pop,8000);}
  var vw=window.innerWidth,min=vw<600?20:15,max=vw<600?55:75;
  robot.style.left=(min+Math.random()*(max-min))+'%';
  var pool=(LINES[cur]||[]).concat(LINES.all);bubble.textContent=pool[Math.floor(Math.random()*pool.length)];
  robot.classList.add('show');
  setTimeout(function(){robot.classList.remove('show');setTimeout(pop,18000+Math.random()*22000);},6500);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){setTimeout(pop,3500);}
})();
