/* Kelda, Hilfeseiten: zeigt eine der beiden Sprachen. Die Wahl ist dieselbe wie auf der Startseite. Ohne dieses Skript bleibt die Seite deutsch. */
(function(){
'use strict';
var D=document,root=D.documentElement,B=Array.prototype.slice.call(D.querySelectorAll('#sprache button'));
function lies(){try{return localStorage.getItem('kelda-seite-sprache')}catch(e){return null}}
function merke(s){try{localStorage.setItem('kelda-seite-sprache',s)}catch(e){}}
/* Beide Fassungen haben dieselben Abschnitte: #kosten und #en-kosten. */
function anker(s){var id=location.hash.slice(1).replace(/^en-/,'');return id?(s==='en'?'en-':'')+id:''}
function setze(s,vonHand){
  var ziel=anker(s);
  root.lang=s;D.title=D.body.getAttribute('data-titel-'+s);
  B.forEach(function(b){var an=b.getAttribute('data-wert')===s;b.setAttribute('aria-checked',an);b.tabIndex=an?0:-1});
  if(ziel&&D.getElementById(ziel)){try{history.replaceState(null,'','#'+ziel)}catch(e){}D.getElementById(ziel).scrollIntoView()}
  if(vonHand)merke(s);
}
B.forEach(function(b,i){
  b.addEventListener('click',function(){setze(b.getAttribute('data-wert'),true)});
  b.addEventListener('keydown',function(e){if(/^Arrow/.test(e.key)){e.preventDefault();var n=B[(i+1)%B.length];n.focus();setze(n.getAttribute('data-wert'),true)}});
});
var s=/^#en-/.test(location.hash)?'en':lies()||((navigator.language||'de').toLowerCase().indexOf('de')===0?'de':'en');
setze(s==='en'?'en':'de');
})();
