/* Kelda, Landing Page: Sprache, Film, Umschalter, Webmuster. Ohne dieses Skript bleibt die Seite deutsch und lesbar. */
(function(){
'use strict';
var D=document, root=D.documentElement;
function $(s,w){return (w||D).querySelector(s)}
function $$(s,w){return Array.prototype.slice.call((w||D).querySelectorAll(s))}
function still(){return window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches}

/* ---------- Sprache ---------- */
var EN={
  titel:'Kelda. A free app for the people in your social networks',
  beschreibung:'Kelda is a free desktop app for Mac and Windows. It holds the thread to your people and tells you when it is enough. Now available as a beta.',
  sprung:'Skip to content', marke:'Kelda', sprache:'Language', sicht:'How much you see',
  h1:'Social networks are about people. Kelda helps you stay close to them.',
  lede:'Kelda holds the thread for you: who wrote to you, who has gone quiet, whose birthday is on Sunday. And it tells you when it is enough. A free app for Mac and Windows, for one account or for several.',
  stand:'Kelda 0.6 Beta is here. Both systems warn you the first time you open it, <a href="installieren.html">here is how to open it anyway</a>.',
  'nav-anl':'Guide', 'nav-inst':'Install',
  folgen:'Kelda on GitHub', ansehen:'Have a look first', 'lade-win':'For Windows', 'lade-mac':'For Mac',
  'film-los':'Watch the film', 'film-neu':'Watch again',
  'film-alt':'Film, 47 seconds: at night a woman made of wool sits with her phone while more and more threads wind around her. Then a single thread remains, and at the other end a friend waves. Kelda shows her who wrote, who has gone quiet and whose birthday it is, and that it is enough. She puts the phone down and goes out to her friends in the snow.',
  'film-cap':'47 seconds, with sound.',
  'heute-h':'What matters today, in one sentence.',
  'heute-1':'Kelda starts the day with a sentence instead of a list. Below it you find the next thing you can do, with a draft for it. The rest can wait.',
  'heute-2':'You decide how much you see. On some days a single thing is enough. On others you want everything in view, numbers included.',
  's-wenig':'Little today', 's-ruhig':'Calm', 's-alles':'Everything in view',
  'satz-wenig':'Just one thing, and a heart is enough for it.',
  'satz-ruhig':'What matters leads, the rest steps back.',
  'satz-alles':'Everything at once, with numbers.',
  cap:'Sample data.',
  'alt-wenig':'Kelda in the view “Little today”: one sentence, “Today this is enough. The rest waits without counting.”, and a single thing below it.',
  'alt-ruhig':'Kelda in the view “Calm”: a sentence about the day at the top, below it a question from Mira with a draft reply, next to it invitations and dates.',
  'alt-alles':'Kelda in the view “Everything in view”: the same page, now also with a curve answering “Is this enough?” and numbers.',
  'menschen-h':'The people who matter to you do not get lost.',
  'menschen-1':'Kelda weaves a pattern for every person. That way you recognise them anywhere. The colour belongs to the account you know each other through, and the thread in between is what it is all about.',
  'kreis-label':'Example: a circle of seventeen people, separated by account',
  'acc-val':'Valerie on X', 'acc-gx':'Enna on X', 'acc-gb':'Enna on Bluesky',
  'kreis-hin':'Sample people and sample accounts.',
  'menschen-2':'Kelda shows you who replies to you and who has gone quieter. And whether that is only the case with you.',
  'menschen-3':'You also see how things stand between you: who gives more, who gets more, who carries your posts further. Separately for each account, without judging.',
  'alt-menschen':'The list “Valerie on X” with Jonas, Maren and Rune. Next to Jonas it says that Jonas is quieter everywhere right now, not only with you.',
  'schreiben-h':'Write in your own voice. Post without repeating yourself.',
  'schreiben-1':'Kelda suggests drafts in the voice of each account, gives advice such as “be more direct with her” and translates. For this you use an AI service of your choice with your own key. The costs arise there. Kelda also works without AI.',
  'schreiben-2':'One picture goes to several networks and accounts at once, adapted for each. Kelda knows what has already been where.',
  'alt-schreiben':'A text for a picture, with the options to have it written, made shorter, longer or warmer, and translated.',
  'alt-ziele':'Five targets for one post: Valerie on X, Valerie on Patreon, Enna on X, Enna on Bluesky and Enna on Instagram. Below them the button to post to all five.',
  'netze-1':'Included:',
  'netze-2':'Not all to the same depth. Where Kelda cannot send by itself, it gets everything ready and you send.',
  'plan-h':'The day as a loom.',
  'plan-1':'In the plan, every account has its own lane. What is already over is woven. What is still to come hangs on open threads. Kelda never sends late by itself and never sends twice.',
  'alt-plan':'The plan for one day: one lane per account, from Valerie on X to Enna on Facebook. For Valerie on X a post is planned for 7 pm.',
  'alt-zahlen':'A sheet answering “What goes down well?”: fourteen posts as dots, a band for the usual range, a line for the median, and a sentence about it below.',
  'reicht-h':'Too much, too little, or already enough?',
  'reicht-1':'Many people put more stress on themselves than they need to. Kelda shows you where you are heading if you keep going like this, and what changes if you do less or more. And when it is enough, it says so.',
  'reicht-2':'Every sheet answers one question and says what it is calculated from. If you do not want to see numbers, you see none.',
  'alt-wohin':'A sheet answering “Where is it going?”: a line over twelve weeks up to today, from there a fan into the next twelve weeks, with the choice of “Less”, “Keep going” and “More”.',
  'neu-h':'New in Kelda 0.6.',
  'neu-1':'Several pictures in one post, and one picture split into tiles.',
  'neu-2':'Drag or copy pictures from Kelda into any network. The browser plugin fills in the post, you send it yourself.',
  'neu-3':'Articles and jobs from Octarine wait in Kelda and go out from there to your accounts.',
  'neu-4':'Kelda calmer, disguised, or locked with a code of your own.',
  'neu-5':'Keep kind replies. They stay in For you.',
  'neu-6':'Backups with a password, and one person as a file of their own to take along.',
  'neu-alle':'<a href="https://github.com/valerie-4659/kelda/releases/tag/v0.6.0" rel="noopener">All changes in 0.6</a>',
  'nie-h':'What Kelda never does.',
  'nie-1':'Follow or unfollow by itself.',
  'nie-2':'Send anything you have not approved.',
  'nie-3':'Read the content of your messages unasked.',
  'nie-4':'Claim that someone is online.',
  'nie-daten':'Your data stays on your computer, in a folder of your choice.',
  'alt-valerie':'Valerie, drawn: red hair, round glasses, red collar',
  'schluss-h':'Kelda is free. No subscription.',
  'schluss-1':'Kelda speaks five languages: German, English, French, Italian and Spanish. Kelda is made by Valerie, like its sister app <a href="https://valerie-4659.github.io/octarine/" rel="noopener">Octarine</a>.',
  'schluss-2':'This is a beta: it is still being built, and some things are rough. The <a href="anleitung.html">guide</a> says how Kelda works and what is still missing.',
  'fuss-1':'All pictures of the interface show sample data.'
};
var DE={titel:D.title, 'film-neu':'Noch einmal ansehen', 'film-los':'Film ansehen',
  'satz-wenig':'Nur eine Sache, für die ein Herz reicht.', 'satz-ruhig':'Das Wichtige führt, der Rest tritt zurück.', 'satz-alles':'Alles gleichzeitig, mit Zahlen.'};
var mb=$('meta[name=description]');DE.beschreibung=mb?mb.content:'';
$$('[data-t]').forEach(function(e){var k=e.getAttribute('data-t');if(!(k in DE))DE[k]=e.innerHTML});
$$('[data-t-attr]').forEach(function(e){e.getAttribute('data-t-attr').split(';').forEach(function(p){var a=p.split(':');if(!(a[1] in DE))DE[a[1]]=e.getAttribute(a[0])})});
var sprache='de', filmNeu=null;
function t(k){var v=sprache==='en'?EN[k]:DE[k];return v==null?DE[k]:v}
function merke(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function lies(k){try{return localStorage.getItem(k)}catch(e){return null}}
function setzeSprache(s,merken){
  sprache=s==='en'?'en':'de';
  root.lang=sprache;D.title=t('titel');if(mb)mb.content=t('beschreibung');
  $$('[data-t]').forEach(function(e){e.innerHTML=t(e.getAttribute('data-t'))});
  $$('[data-t-attr]').forEach(function(e){e.getAttribute('data-t-attr').split(';').forEach(function(p){var a=p.split(':');e.setAttribute(a[0],t(a[1]))})});
  $$('[data-b]').forEach(function(e){var b=e.getAttribute('data-b');e.setAttribute(e.tagName==='IMG'?'src':'srcset',sprache==='en'?b.replace('.webp','-en.webp'):b)});
  waehle($('#sprache'),sprache,!merken);
  if(filmNeu)filmNeu();
  if(merken)merke('kelda-seite-sprache',sprache);
}

/* ---------- Umschalter: Auswahl, Pfeiltasten, die Marke gleitet ---------- */
function waehle(g,wert,ruhig){
  var alt=$('[aria-checked=true]',g),neu=$('[data-wert="'+wert+'"]',g);if(!neu||alt===neu)return false;
  var r0=alt&&alt.getBoundingClientRect();
  $$('button',g).forEach(function(b){var an=b===neu;b.setAttribute('aria-checked',an);b.tabIndex=an?0:-1});
  if(!ruhig&&!still()&&r0&&neu.animate){
    var r1=neu.getBoundingClientRect(),dx=r0.left-r1.left;
    try{neu.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::before'})}catch(e){}
  }
  return true;
}
function umschalter(g,tun){
  g.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&g.contains(b))tun(b.getAttribute('data-wert'))});
  g.addEventListener('keydown',function(e){
    var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(!d)return;
    var B=$$('button',g),i=B.indexOf(D.activeElement);if(i<0)return;e.preventDefault();
    var n=B[(i+d+B.length)%B.length];n.focus();tun(n.getAttribute('data-wert'));
  });
}
umschalter($('#sprache'),function(w){if(w!==sprache)setzeSprache(w,true)});

var segSicht=$('#sicht'),satz=$('#sicht-satz');
umschalter(segSicht,function(w){
  if(!waehle(segSicht,w))return;
  $$('#sicht-bilder picture').forEach(function(p){var an=p.getAttribute('data-sicht')===w;p.classList.toggle('da',an);if(an)p.removeAttribute('aria-hidden');else p.setAttribute('aria-hidden','true')});
  satz.setAttribute('data-t','satz-'+w);satz.innerHTML=t('satz-'+w);
});

/* ---------- Webmuster: dieselbe Bindung wie in der App, je Mensch aus dem Namen gerechnet ---------- */
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function zufall(seed){return function(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
var RAP={4:['1100'],5:['11100','11010'],6:['111000','110100','110010'],8:['11110000','11101000','11100100','11011000','11001100']};
function falte(v,S){var p=2*S-2;v=((v%p)+p)%p;return v<S?v:p-v}
function muster(pid,acc){
  var z=zufall(hash(pid+'#'+acc)), w=function(n){return Math.floor(z()*n)}, N=12, g=[], x, y;
  var zier=1+w(4), dx=function(v){return v<6?5-v:v-6};
  if(acc==='gx'){
    var W=[[2,2,2],[3,1,2],[1,2,3],[2,1,3],[3,3],[1,3,2],[2,3,1],[1,1,2,2]][w(8)], half=[], bi=0;
    W.forEach(function(n){for(var i=0;i<n&&half.length<6;i++)half.push(bi);bi++});
    var V=[[2,2,2],[3,3],[2,1,3],[1,2,3],[3,1,2]][w(5)], halfY=[];bi=0;
    V.forEach(function(n){for(var i=0;i<n&&halfY.length<6;i++)halfY.push(bi);bi++});
    var o=w(2);
    for(y=0;y<N;y++){g[y]=[];for(x=0;x<N;x++)g[y][x]=(half[dx(x)]+halfY[dx(y)]+o)%2===0}
  }else{
    var L=[4,5,6,6,8,8][w(6)], pat=RAP[L][w(RAP[L].length)], Sh=acc==='val'?[3,4,5,6][w(4)]:[3,4,6][w(3)], a=w(L), b=w(L), dir=w(2)?1:-1;
    for(y=0;y<N;y++){g[y]=[];for(x=0;x<N;x++){
      var k=acc==='val'?falte(dx(x)+a,Sh)+falte(dx(y)+b,Sh):falte(dx(x)+a,Sh)+dir*y+b+L*4;
      g[y][x]=pat.charAt(((k%L)+L)%L)==='1';
    }}
  }
  return {g:g,zier:zier};
}
function stoff(pid,acc){
  var m=muster(pid,acc),A='',Z='';
  for(var y=0;y<12;y++)for(var x=0;x<12;x++)if(m.g[y][x]){var d='M'+x+' '+y+'h1v1h-1z';if(x===m.zier||x===11-m.zier)Z+=d;else A+=d}
  return '<span class="stoff" aria-hidden="true"><svg viewBox="0 0 12 12" preserveAspectRatio="none" shape-rendering="crispEdges"><rect class="sb" width="12" height="12"/><path class="sa" d="'+A+'"/><path class="sz" d="'+Z+'"/></svg></span>';
}
$$('#kreis .kreis-g').forEach(function(gr){
  var acc=gr.getAttribute('data-acc'),ul=$('ul',gr);
  ul.innerHTML=ul.getAttribute('data-leute').split(' ').map(function(p){var a=p.split(':');return '<li>'+stoff(a[0],acc)+a[1]+'</li>'}).join('');
});

/* ---------- Film: startet auf Klick, mit Ton, einmal, nie Schleife. Solange er läuft, steht der
   gesprochene Satz unter dem Bild. Im Vollbild übernimmt der Untertitel des Browsers. ---------- */
(function(){
  var kasten=$('#film'),v=$('#film-v'),kn=$('#film-kn'),knT=$('#film-kn-t'),cap=$('#film-cap'),zeile=$('#film-zeile');
  if(!kasten||!v)return;
  var spur=null,spuren={},SAETZE={
    de:[[1,5.2,'Noch antworten. Noch posten. Noch schnell liken.'],
      [5.35,9.2,'Irgendwann fühlt sich das nach Arbeit an.'],
      [10.95,14.4,'Dabei ging es mal um Menschen.'],
      [16,18.7,'Kelda hält den Faden für dich.'],
      [18.95,20.9,'Wer dir geschrieben hat.'],
      [21,22.95,'Wer stiller geworden ist.'],
      [23.05,25.4,'Wer am Sonntag Geburtstag hat.'],
      [25.6,27.6,'Und sie zeigt dir, wohin es geht.'],
      [27.7,30.6,'Ob es zu viel ist oder zu wenig.'],
      [30.75,33,'Oder ob es längst reicht.'],
      [33.4,36.8,'Dann leg das Telefon weg.'],
      [40.45,45,'Kelda. Für die Menschen, nicht für den Druck.']],
    en:[[1,5.2,'Reply to this. Post that. One more like.'],
      [5.35,9.2,'At some point, it starts to feel like work.'],
      [10.95,14.4,'But it was about people, once.'],
      [16,18.7,'Kelda holds the thread for you.'],
      [18.95,20.9,'Who wrote to you.'],
      [21,22.95,'Who has gone quiet.'],
      [23.05,25.4,'Whose birthday is on Sunday.'],
      [25.6,27.6,'And it shows you where you’re heading.'],
      [27.7,30.6,'Whether it’s too much, too little.'],
      [30.75,33,'Or already enough.'],
      [33.4,36.8,'So put the phone down.'],
      [40.45,45,'Kelda. For the people, not the pressure.']]};
  v.removeAttribute('controls');
  function setze(z){
    kasten.setAttribute('data-zustand',z);
    var ruhe=z!=='laeuft';kn.hidden=!ruhe;v.controls=!ruhe;
    if(ruhe){var k=z==='ende'?'film-neu':'film-los';knT.setAttribute('data-t',k);knT.innerHTML=t(k);ruhig()}
  }
  function ruhig(){cap.classList.remove('spricht');zeile.setAttribute('data-t','film-cap');zeile.innerHTML=t('film-cap')}
  function voll(){return D.fullscreenElement||v.webkitDisplayingFullscreen}
  function satzJetzt(){
    if(!spur||kasten.getAttribute('data-zustand')!=='laeuft')return;
    var c=spur.activeCues;cap.classList.add('spricht');zeile.removeAttribute('data-t');zeile.textContent=c&&c.length?c[0].text:' ';
  }
  function spurSetzen(){
    if(!v.addTextTrack||!window.VTTCue)return;
    if(!spuren[sprache]){
      var s=spuren[sprache]=v.addTextTrack('captions',sprache==='en'?'English':'Deutsch',sprache);s.mode='hidden';
      SAETZE[sprache].forEach(function(c){s.addCue(new VTTCue(c[0],c[1],c[2]))});
      s.addEventListener('cuechange',function(){if(s===spur)satzJetzt()});
    }
    spur=spuren[sprache];spurModus();
  }
  function spurModus(){Object.keys(spuren).forEach(function(k){spuren[k].mode=spuren[k]===spur?(voll()?'showing':'hidden'):'disabled'})}
  function spiele(){
    try{if(v.ended)v.currentTime=0}catch(e){}
    var p=v.play();setze('laeuft');satzJetzt();v.focus({preventScroll:true});
    if(p&&p.catch)p.catch(function(){setze('bereit')});
  }
  kasten.addEventListener('click',function(e){if(kasten.getAttribute('data-zustand')!=='laeuft'){e.preventDefault();spiele()}});
  v.addEventListener('ended',function(){if(D.fullscreenElement&&D.exitFullscreen)D.exitFullscreen();setze('ende')});
  v.addEventListener('error',function(){kn.hidden=true;v.controls=true});
  ['fullscreenchange','webkitfullscreenchange'].forEach(function(n){D.addEventListener(n,function(){spurModus()})});
  filmNeu=function(){spurSetzen();satzJetzt()};
  setze('bereit');
})();

/* ---------- Der Faden. Er wird aus der Seite gerechnet: aus dem Film heraus, quer zwischen den Abschnitten,
   im Rand nach unten, durch die Muster der Menschen und am Ende zur Schleife. Beim Scrollen wandert ein Licht mit. ---------- */
(function(){
  if(!D.createElementNS||!('ResizeObserver' in window))return;
  var NS='http://www.w3.org/2000/svg',svg=D.createElementNS(NS,'svg'),vorn=D.createElementNS(NS,'svg'),P={},Q={};
  svg.id='faden';svg.setAttribute('aria-hidden','true');
  ['fd-a','fd-b','fd-c','fd-l1','fd-l2','fd-l3'].forEach(function(k){var p=P[k]=D.createElementNS(NS,'path');p.setAttribute('class',k);svg.appendChild(p)});
  vorn.id='faden-vorn';vorn.setAttribute('aria-hidden','true');
  ['fd-a','fd-b','fd-c'].forEach(function(k){var p=Q[k]=D.createElementNS(NS,'path');p.setAttribute('class',k);vorn.appendChild(p)});
  D.body.insertBefore(svg,D.body.firstChild);D.body.appendChild(vorn);root.classList.add('mit-faden');
  function lage(e){var r=e.getBoundingClientRect();return {l:r.left+scrollX,r:r.right+scrollX,t:r.top+scrollY,b:r.bottom+scrollY,w:r.width,h:r.height}}
  function kurve(p){ /* Catmull-Rom, damit der Faden überall weich bleibt */
    var d='M'+p[0][0]+' '+p[0][1];
    for(var i=0;i<p.length-1;i++){var a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,s=1/6;
      d+='C'+[b[0]+(c[0]-a[0])*s,b[1]+(c[1]-a[1])*s,c[0]-(e[0]-b[0])*s,c[1]-(e[1]-b[1])*s,c[0],c[1]].map(function(n){return Math.round(n*10)/10}).join(' ')}
    return d;
  }
  var mess=[],lang=0,ziel=0,ist=0,laeuft=false;
  function baue(){
    var W=root.clientWidth,H=D.body.scrollHeight,film=lage($('#film')),rand=film.l;
    var weg=rand<64,xl=weg?-26:rand-Math.min(64,rand*.5),xr=weg?W+26:film.r+Math.min(64,rand*.5),s=1;
    function x(q){return q>0?xr:xl}
    var ab0=W<=700?.05:.16,pk=[[film.r-film.w*ab0,film.b-30],[film.r-film.w*(ab0-.01),film.b+14]];
    function runter(y1){ /* im Rand nach unten, leicht schwingend */
      var y0=pk[pk.length-1][1],n=Math.floor((y1-y0)/420);
      for(var i=1;i<=n;i++)pk.push([x(s)+(i%2?9:-9)*(weg?0:1),y0+(y1-y0)*i/(n+1)]);
    }
    var ab=$$('main > .abschnitt');
    ab.forEach(function(e,i){
      var r=lage(e),y=r.t-6,m=Math.min(46,W*.05);
      if(i)runter(y-m*1.7);
      if(i)pk.push([x(s),y-m*1.5]);
      pk.push([W/2+s*W*.2,y+m*(i?.35:.1)],[W/2-s*W*.16,y-m*.3],[x(-s),y+m*1.5]);s=-s;
      if(e.id==='menschen'){
        var Z=[];$$('.kreis .stoff',e).forEach(function(k){var q=lage(k),z=Z[Z.length-1];if(z&&Math.abs(z.t-q.t)<4){z.r=Math.max(z.r,q.r);z.l=Math.min(z.l,q.l)}else Z.push({t:q.t,l:q.l,r:q.r,h:q.h})});
        Z.sort(function(a,b){return a.t-b.t});Z=Z.reduce(function(o,z){var v=o[o.length-1];if(v&&Math.abs(v.t-z.t)<4){v.l=Math.min(v.l,z.l);v.r=Math.max(v.r,z.r)}else o.push(z);return o},[]);
        Z.forEach(function(z,k){
          var my=z.t+z.h*.5,a=s<0?z.l:z.r,b=s<0?z.r:z.l,v=s<0?1:-1;
          if(!k)runter(my-60);
          pk.push([a+v*z.h*.2,my],[(a+b)/2,my+3],[b-v*z.h*.2,my]);s=-s;
          var n=Z[k+1];
          if(n){var an=s<0?n.l:n.r;pk.push([weg?x(s):Math.min(xr,Math.max(xl,(s>0?Math.max(b,an):Math.min(b,an))+s*46)),(my+n.t+n.h*.5)/2])}
          else pk.push([weg?x(s):(x(s)*.6+b*.4),my+z.h*.55],[x(s),my+z.h*1.6]);
        });
      }
    });
    /* Schluss: auf die Karte zu, oben an der Kante entlang, dann die Schleife */
    var k=lage($('.schluss')),kx=k.r-Math.min(150,k.w*.22),g=W<620?.72:1;
    runter(k.t-95);pk.push([x(s),k.t-95]);
    var d=kurve(pk),f=function(a){return a.map(function(n,i){return Math.round(((i%2?k.t:kx)+n*g)*10)/10}).join(' ')};
    d+='C'+[x(s),k.t-(s>0?22:40),s>0?kx+130*g:k.l+k.w*.35,k.t-(s>0?12:34),kx,k.t].join(' ');
    d+='C'+f([-26,-50,-96,-62,-92,-22])+'C'+f([-90,10,-34,10,0,0])+'C'+f([30,-52,98,-60,92,-20])+'C'+f([88,12,34,10,0,0])+'C'+f([-10,14,-24,24,-28,46])+'M'+f([0,0])+'C'+f([10,16,26,20,28,42]);
    svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox','0 0 '+W+' '+H);
    /* Der Faden liegt hinter allem, nur die Schleife vorn auf der Karte: derselbe Weg, ein schmaler Ausschnitt davon */
    ['fd-a','fd-b','fd-c'].forEach(function(n){P[n].setAttribute('d',d);Q[n].setAttribute('d',d)});
    vorn.style.top=(k.t-92)+'px';vorn.setAttribute('width',W);vorn.setAttribute('height',160);vorn.setAttribute('viewBox','0 '+(k.t-92)+' '+W+' 160');
    lang=P['fd-a'].getTotalLength();mess=[];var m=0;
    for(var i=0;i<=260;i++){var l=lang*i/260,q=P['fd-a'].getPointAtLength(l).y;m=Math.max(m,q);mess.push([m,l])}
    zielSetzen();if(still())licht(-1);else{ist=ziel;licht(ist)}
  }
  function zielSetzen(){
    var y=scrollY+innerHeight*.55,i=0;while(i<mess.length-1&&mess[i+1][0]<y)i++;
    var a=mess[i],b=mess[Math.min(i+1,mess.length-1)],u=b[0]>a[0]?Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0]))):0;ziel=a?a[1]+(b[1]-a[1])*u:0;
  }
  function licht(l){
    var d='';if(l>=0)for(var i=0;i<=14;i++){var q=P['fd-a'].getPointAtLength(Math.max(0,l-150+i*150/14));d+=(i?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1)}
    P['fd-l1'].setAttribute('d',d);P['fd-l2'].setAttribute('d',d);P['fd-l3'].setAttribute('d',d);
  }
  function bild(){
    var w=ziel-ist;if(Math.abs(w)<1){laeuft=false;return}
    ist+=w*.09;licht(ist);requestAnimationFrame(bild);
  }
  addEventListener('scroll',function(){if(still()||!lang)return;zielSetzen();if(!laeuft){laeuft=true;requestAnimationFrame(bild)}},{passive:true});
  var warte=0;function bald(){cancelAnimationFrame(warte);warte=requestAnimationFrame(baue)}
  new ResizeObserver(bald).observe($('main'));addEventListener('resize',bald);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(bald);
})();

/* ---------- Start: gemerkte Sprache, sonst die des Browsers ---------- */
var gemerkt=lies('kelda-seite-sprache');
var browser=(navigator.languages&&navigator.languages[0]||navigator.language||'de').toLowerCase();
setzeSprache(gemerkt==='de'||gemerkt==='en'?gemerkt:(browser.indexOf('de')===0?'de':'en'),false);
})();
