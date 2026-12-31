(function(){
"use strict";
var G=window.GAMES||[],P=window.PAGE,root=document.getElementById("root");
var I={
people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1"/>',
box:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/><path d="M9 11h.01M13 11h.01M17 11h.01"/>',
frame:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="9.5" r="2"/><path d="M8 16.5a4 4 0 0 1 8 0"/>',
plus:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
masks:'<path d="M3 4c3 1.2 6 1.2 9 0v7a5 5 0 0 1-9 0z"/><path d="M6 8h.01M9 8h.01M5.8 11.6c1 .9 2.4.9 3.4 0"/><path d="M14.5 9.3c2.2.5 4.3.2 6.5-.6v7a4.7 4.7 0 0 1-8.5 1.6"/><path d="M15.7 13h.01M18.7 13h.01M15.6 17c1-.9 2.3-.9 3.2 0"/>',
clock:'<circle cx="12" cy="13" r="9"/><path d="M12 8v5l3 2M9 1.5h6"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
star:'<path d="M12 2l3 7 7 .6-5.3 4.7L18 21l-6-3.7L6 21l1.3-6.7L2 9.6 9 9z"/>',
home:'<path d="M3 11l9-8 9 8M5 9.5V21h14V9.5"/>',
play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>'};
function ic(n,s){return '<svg viewBox="0 0 24 24" width="'+(s||26)+'" height="'+(s||26)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'}
function e(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function $(s,r){return(r||document).querySelector(s)}
function all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function ext(u,t){return '<a href="'+e(u)+'" target="_blank" rel="noopener">'+e(t)+' ↗</a>'}
/* The four home page tiles */
var S=[
{id:"toolkit",i:"clock",t:"Game Picker and Timer",p:"Find a game, deal prompt cards and time your scene"},
{id:"theatresports",i:"masks",t:"Theatresports",p:"Play, time and score 1, 2 and 3 minute games"},
{id:"extension",i:"star",t:"Extension Tasks",p:"Scripts, design, mime, musicals and more"},
{id:"sources",i:"book",t:"Videos, Sites and Sources",p:"Where everything on this site comes from"}];
/* The six game categories, shown as buttons along the bottom of the game picker page */
var CATS=[
{id:"ensemble",i:"people",t:"Ensemble and Teamwork"},
{id:"focus",i:"target",t:"Focus and Quick Reactions"},
{id:"imagination",i:"box",t:"Imagination and Mime"},
{id:"improvisation",i:"chat",t:"Improvisation and Character"},
{id:"tableaux",i:"frame",t:"Physical Theatre and Tableaux"},
{id:"more-games",i:"plus",t:"More Drama Games"}];
var me=S.filter(function(s){return s.id===P.id})[0],LOOK=window.LOOK||1;
function gameLink(g){return g.cat==="theatresports"?"theatresports.html#play/"+g.id:"toolkit.html#"+g.cat+"/"+g.id}
function calm(){return window.matchMedia("(prefers-reduced-motion:reduce)").matches}
function shell(cls,inner){
 root.innerHTML='<a class="skip" href="#main">Skip to content</a><header class="bar"><a class="brand" href="index.html"><i>DRAMA</i>Junior Drama</a>'+(me?'<h1 class="bt">'+e(me.t)+'</h1><a class="btn hm" href="index.html">Home</a>':'')+'<button class="btn ghost" id="mb" aria-haspopup="true" aria-expanded="false">☰ Menu</button></header><main class="'+cls+'" id="main">'+inner+'</main>';
 $("#mb").onclick=openMenu;
 if(window.LOOK_PICKER){
  var d=document.createElement("div");d.className="lookbar";
  d.innerHTML='<b>Preview a look</b>'+["Opening Night","Comic Book","Game Show"].map(function(n,k){return'<button data-l="'+(k+1)+'"'+(LOOK===k+1?' class="on" aria-pressed="true"':' aria-pressed="false"')+'>'+(k+1)+'. '+n+'</button>'}).join("");
  root.appendChild(d);all("button",d).forEach(function(b){b.onclick=function(){try{localStorage.setItem("jd-look",b.getAttribute("data-l"))}catch(x){}location.search="?look="+b.getAttribute("data-l")}});
 }
}
/* carry a previewed look from page to page */
document.addEventListener("click",function(ev){
 var a=ev.target.closest&&ev.target.closest("a[href]"),h=a&&a.getAttribute("href");
 if(!a||!window.LOOK_PICKER||!/^[a-z-]+\.html/.test(h)||h.indexOf("?")>0)return;
 a.setAttribute("href",h.replace(".html",".html?look="+LOOK));
},true);
function openMenu(){
 var w=document.createElement("div"),b=$("#mb");
 function l(h,i,t,c){return'<a'+(c?' class="'+c+'"':'')+' href="'+h+'">'+ic(i,20)+e(t)+'</a>'}
 w.innerHTML='<div class="scrim"></div><nav class="menu" aria-label="All sections"><div class="mh"><b>Go to</b><button class="btn">Close</button></div><div class="mg">'+l("index.html","home","Home","home")+S.map(function(s){return l(s.id+".html",s.i,s.t)}).join("")+'</div><p class="mt">Games by category</p><div class="mg">'+CATS.map(function(s){return l("toolkit.html#"+s.id,s.i,s.t)}).join("")+'</div></nav>';
 document.body.appendChild(w);b.setAttribute("aria-expanded","true");
 function close(){w.remove();b.setAttribute("aria-expanded","false");document.removeEventListener("keydown",k);b.focus()}
 function k(ev){if(ev.key==="Escape")close()}
 document.addEventListener("keydown",k);w.onclick=function(ev){if(ev.target.closest("a"))setTimeout(close,0)};$(".scrim",w).onclick=close;$(".mh button",w).onclick=close;$(".mh button",w).focus();
}
/* YouTube: the player only loads after a click.
   YouTube shows "error 153" when it can't tell which website a video is on. That always happens when a page is
   opened from a folder on a computer, so then the video is played through player.html on the live site instead. */
var LIVE="https://selijah-media.github.io/Juniordramagames/";
function player(host,id,title,extra){
 var f=document.createElement("iframe"),local=location.protocol==="file:",ok=false;
 f.title=title;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.referrerPolicy="strict-origin-when-cross-origin";
 f.src=local?LIVE+"player.html?v="+id:"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin="+encodeURIComponent(location.origin);
 function fail(){
  window.removeEventListener("message",hear);if(!f.isConnected)return;
  var d=document.createElement("div");d.className="vfail";d.innerHTML='<p>This video can’t play on this page.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+e(id)+'">Watch it on YouTube</a>';
  f.replaceWith(d);
 }
 function hear(ev){
  if(!f.isConnected){window.removeEventListener("message",hear);return}
  if(ev.source!==f.contentWindow)return;var m;try{m=typeof ev.data==="string"?JSON.parse(ev.data):ev.data}catch(x){return}
  if(!m)return;if(m.event)ok=true;if(m.event==="onError")fail();
 }
 window.addEventListener("message",hear);
 f.onload=function(){if(local)setTimeout(function(){if(!ok)fail()},6000);else f.contentWindow.postMessage('{"event":"listening","id":1}',"https://www.youtube-nocookie.com")};
 host.appendChild(f);
}
function ytid(v){var m=String(v||"").match(/(?:v=|youtu\.be\/|embed\/|shorts\/|^)([\w-]{11})(?:[?&#]|$)/);return m?m[1]:""}
function vid(id,title,by){return '<div class="vid"><button data-yt="'+e(id)+'" aria-label="Play video: '+e(title)+'"><img src="https://i.ytimg.com/vi/'+e(id)+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="pl"><svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button></div><p class="vc">'+e(title)+(by?' by '+e(by):'')+'. '+ext("https://www.youtube.com/watch?v="+id,"Watch on YouTube")+'</p>'}
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-yt]");if(!b)return;
 var h=b.parentNode;h.innerHTML="";player(h,b.getAttribute("data-yt"),"Video player");
});
/* list on the left, item on the right; the web address remembers the item */
function library(host,items,render,badge,prefix,label){
 var last="";
 function row(g,n){return'<a class="li" href="#'+e(prefix+g.id)+'"><span class="k">'+(n+1)+'</span><span>'+e(g.n)+'</span>'+(badge(g)?'<span class="v" title="Has a video">'+ic("play",18)+'</span>':'')+'</a>'}
 var fold=items[0]&&items[0].grouped,h="",KEY="jd-list-hidden",hid=false;
 items.forEach(function(g,n){
  if(fold&&g.group!==last){h+=(last?'</div>':'')+'<button class="lg" aria-expanded="true"><span>'+e(g.group)+'</span></button><div class="lgi">';last=g.group}
  h+=row(g,n)});if(fold)h+='</div>';
 host.innerHTML='<div class="lib">'+(fold?'<button class="lt" aria-controls="lst"></button>':'')+'<nav class="list" id="lst" aria-label="'+e(label)+'">'+h+'</nav><section class="game" aria-live="polite"></section></div>';
 function open(b,on){b.setAttribute("aria-expanded",on);b.nextSibling.hidden=!on}
 if(fold){
  try{hid=localStorage.getItem(KEY)==="1"}catch(x){}
  var lt=$(".lt",host),side=function(){$(".lib",host).classList.toggle("shut",hid);lt.innerHTML=hid?'<b>›</b><span>Show task list</span>':'<b>‹</b><span>Hide task list</span>';lt.setAttribute("aria-expanded",!hid)};
  lt.onclick=function(){hid=!hid;try{localStorage.setItem(KEY,hid?"1":"0")}catch(x){}side()};side();
  all(".lg",host).forEach(function(b){b.onclick=function(){open(b,b.getAttribute("aria-expanded")!=="true")}});
 }
 var box=$(".game",host),first=true;
 return function(h){
  var n=0;items.forEach(function(g,k){if(g.id===h)n=k});
  all(".li",host).forEach(function(a,k){a.classList.toggle("on",k===n);if(k===n){a.setAttribute("aria-current","true");if(fold&&a.parentNode.hidden)open(a.parentNode.previousSibling,true);var l=$(".list",host);if(a.offsetTop<l.scrollTop||a.offsetTop+40>l.scrollTop+l.clientHeight)l.scrollTop=a.offsetTop-60}else a.removeAttribute("aria-current")});
  box.innerHTML=render(items[n]);wire(box);
  if(!(first&&!h)&&window.innerWidth<=900)box.scrollIntoView();first=false;
 };
}
function full(b,el){if(!el.requestFullscreen){b.hidden=true;return}b.onclick=function(){document.fullscreenElement?document.exitFullscreen():el.requestFullscreen()}}
function wire(box){
 var f=$("[data-full]",box);if(f)full(f,box);
 all("[data-big]",box).forEach(function(b){full(b,b.closest(".dc"))});
 var p=$("[data-print]",box);if(p)p.onclick=function(){window.print()};
 all(".show",box).forEach(slideshow);
 var W=all("[data-watch]",box),V=W.map(function(b){return{url:b.getAttribute("data-watch"),name:b.textContent.trim()}});
 W.forEach(function(b,k){b.onclick=function(){viewer(V,k,b)}});
}
/* media viewer: plays a set of YouTube videos in a window over the page */
function viewer(list,n,back){
 var d=document.createElement("div"),pg=document.fullscreenElement||document.body;
 d.className="mv";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Video viewer");
 d.innerHTML='<div class="mvb"><header><h2></h2><button class="btn mvx">Close</button></header><div class="vid"></div><footer>'+(list.length>1?'<div class="mvt">'+list.map(function(v,k){return'<button data-n="'+k+'">'+e(v.name)+'</button>'}).join("")+'</div>':'')+'<a class="yl" target="_blank" rel="noopener">Watch on YouTube ↗</a></footer></div>';
 pg.appendChild(d);
 function play(k){
  n=k;var v=list[n],id=ytid(v.url),h=$(".vid",d);h.innerHTML="";player(h,id,v.name);$("h2",d).textContent=v.name;$(".yl",d).href="https://www.youtube.com/watch?v="+id;
  all("[data-n]",d).forEach(function(b,i){b.classList.toggle("on",i===n);b.setAttribute("aria-pressed",i===n)});
 }
 function close(){d.remove();window.removeEventListener("hashchange",close);if(back&&back.isConnected)back.focus()}
 all("[data-n]",d).forEach(function(b){b.onclick=function(){play(+b.getAttribute("data-n"))}});
 $(".mvx",d).onclick=close;d.onclick=function(ev){if(ev.target===d)close()};window.addEventListener("hashchange",close);
 d.onkeydown=function(ev){
  if(ev.key==="Escape"){ev.preventDefault();close();return}
  if(ev.key!=="Tab")return;var f=all("button,a,iframe",d),a=document.activeElement;
  if(ev.shiftKey&&a===f[0]){ev.preventDefault();f[f.length-1].focus()}else if(!ev.shiftKey&&a===f[f.length-1]){ev.preventDefault();f[0].focus()}
 };
 play(n);$(".mvx",d).focus();
}
/* slideshow: slides are stored ten to a picture */
function slideshow(el){
 var n=+el.getAttribute("data-n"),src=el.getAttribute("data-src"),V=JSON.parse(el.getAttribute("data-v")||"{}"),i=1,im=$("img",el),wd=$(".win",el),sel=$("select",el);
 function go(k){
  i=Math.max(1,Math.min(n,k));var sheet=Math.floor((i-1)/10),count=Math.min(10,n-sheet*10),u=src+"-"+(sheet+1)+".webp";
  all("iframe,.vfail",wd).forEach(function(f){f.remove()});
  if(im.getAttribute("src")!==u)im.src=u;im.alt="Slide "+i+" of "+n;
  im.style.transform="translateY(-"+((i-1)%10)*100/count+"%)";sel.value=i;
  $(".pv",el).disabled=i===1;$(".nx",el).disabled=i===n;var p=$(".pvid",el);p.hidden=!V[i];
 }
 for(var k=1,h="";k<=n;k++)h+='<option value="'+k+'">Slide '+k+' of '+n+(V[k]?' (video)':'')+'</option>';sel.innerHTML=h;
 $(".pv",el).onclick=function(){go(i-1)};$(".nx",el).onclick=function(){go(i+1)};sel.onchange=function(){go(+sel.value)};
 el.onkeydown=function(ev){if(ev.target===sel)return;if(ev.key==="ArrowRight")go(i+1);if(ev.key==="ArrowLeft")go(i-1)};
 $(".pvid",el).onclick=function(){player(wd,V[i],"Video for slide "+i);this.hidden=true};
 go(1);
}
/* one countdown clock for the whole site */
function Clock(o){
 var left=o.secs,set=o.secs,end=0,run=false,tick,pre=0,ac,rang,half;
 function tone(f,d,l,t){if(!ac)return;var a=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+d;a.type=t||"sine";a.frequency.value=f;a.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.28,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+l);a.start(n);a.stop(n+l)}
 var snd={bell:function(){[0,.35,.7].forEach(function(d){tone(880,d,.3)})},whistle:function(){for(var k=0;k<9;k++)tone(k%2?2300:2050,k*.05,.08,"triangle")},tick:function(){tone(520,0,.12)}};
 function st(){return{left:Math.ceil(left),run:run,pre:pre,done:left<=0,set:set}}
 function draw(ev){o.draw(st(),ev)}
 function stop(){run=false;pre=0;clearInterval(tick)}
 function count(){
  run=true;pre=0;end=Date.now()+left*1000;clearInterval(tick);
  tick=setInterval(function(){left=Math.max(0,(end-Date.now())/1000);var ev="";
   if(o.cues&&!half&&set>=120&&left<=set/2&&left>0){half=1;ev="half";snd.tick()}
   var b=set>=60?20:10;if(o.cues&&!rang&&left<=b&&left>0){rang=1;ev="bell";snd.bell()}
   if(left<=0){stop();o.cues?snd.whistle():snd.bell();ev="end"}draw(ev)},100);
 }
 var me={
 toggle:function(){
  if(run||pre){stop();draw();return}
  var A=window.AudioContext||window.webkitAudioContext;if(A&&!ac)ac=new A();
  if(left<=0)me.set(set);
  if(o.cues&&left===set){pre=5;draw("pre");snd.tick();tick=setInterval(function(){pre--;if(pre>0){snd.tick();draw("pre")}else{snd.whistle();count();draw("go")}},1000)}
  else{count();draw()}
 },
 set:function(s){stop();set=left=s;rang=half=0;draw("reset")},reset:function(){me.set(set)},
 kill:function(){stop();if(ac)ac.close();ac=null}};
 return me;
}
function mmss(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function confetti(){
 if(calm())return;var w=document.createElement("div");w.className="conf";w.setAttribute("aria-hidden","true");
 for(var k=0,h="";k<70;k++)h+='<i style="left:'+Math.random()*100+'%;background:'+pick(["#f6c852","#4698d1","#e8453c","#38b27b","#a45de0","#ff7ab6"])+';animation-delay:'+Math.random()*.7+'s;transform:rotate('+Math.random()*360+'deg)"></i>';
 w.innerHTML=h;(document.fullscreenElement||document.body).appendChild(w);setTimeout(function(){w.remove()},4200);
}
function gameCard(g){
 var v=g.video,links=g.links||[];
 return '<div class="gb"><h2>'+e(g.n)+'</h2><button class="btn blue" data-full>Full screen</button><button class="btn blue" data-print>Print</button></div><div class="gs"><p class="facts"><span><b>Time</b> '+e(g.time)+'</span><span><b>Group</b> '+e(g.group)+'</span><span><b>You need</b> '+e(g.eq)+'</span></p><p class="dev">Builds: '+e(g.dev)+'</p><div class="cols'+(v?'':' one')+'"><div>'+(g.aka?'<p>Also called '+e(g.aka)+'.</p>':'')+(g.setup?'<h3>Set up</h3><ol class="steps">'+g.setup.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol>':'')+'<h3>How to play</h3><ol class="steps">'+g.steps.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol>'+(g.safe?'<div class="box safe"><h3>Keep it safe</h3><ul>'+g.safe.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ul></div>':'')+'<div class="box"><h3>Change it up</h3><p>'+e(g.vary)+'</p></div><div class="box y"><h3>Year 9 challenge</h3><p>'+e(g.y9)+'</p></div></div><div>'+(v?vid(v.id,v.t,v.by)+(v.note?'<p class="vc">'+e(v.note)+'</p>':''):'')+'<div class="box"><h3>Reflect</h3><p>What did the group do well? Which drama skill did you use? What would improve the next round?</p></div>'+(links.length?'<div class="see"><b>Read more</b><ul>'+links.map(function(l){return'<li>'+ext(l[1],l[0])+'</li>'}).join("")+'</ul></div>':'')+'</div></div></div>';
}
/* ---------- pages ---------- */
/* home: each look has its own stage dressing around the same four links */
function homeTile(s,k){return'<a class="tile t'+(k+1)+'" href="'+s.id+'.html"><span class="ti">'+ic(s.i,48)+'</span><span class="tt"><h2>'+e(s.t)+'</h2><p>'+e(s.p)+'</p></span><span class="go" aria-hidden="true"></span></a>'}
var pages={
home:function(){
 var dress={
 1:'<div class="marq"><div class="bulbs"><h1><small>Now showing</small>Junior Drama</h1></div></div>',
 2:'<h1 class="ct"><span>Junior</span> <span>Drama!</span></h1>',
 3:'<div class="gst"><h1>Junior Drama</h1><p>Hit a buzzer to start</p></div>'};
 shell("fit homepage",'<div class="deco" aria-hidden="true"></div>'+dress[LOOK]+'<div class="home">'+S.map(homeTile).join("")+'</div>');
},
/* ---------- Theatresports: made for a classroom screen ---------- */
theatresports:function(){
 var TG=G.filter(function(g){return g.cat==="theatresports"}),T=window.TS,A=T.asks,mins=1,sen=false,cur=null,clk,store="jd-theatresports";
 var R={teams:[{n:"Team 1",s:[]},{n:"Team 2",s:[]}],cur:0};
 try{var o=JSON.parse(localStorage.getItem(store));if(o&&o.teams&&o.teams.length>1){R=o;R.teams=R.teams.slice(0,6);if(!R.teams[R.cur])R.cur=0;if(!R.teams[R.last])R.last=null}}catch(x){}
 function save(){try{localStorage.setItem(store,JSON.stringify(R))}catch(x){}}
 function some(a,n){var c=a.slice(),r=[];while(r.length<n&&c.length)r.push(c.splice(Math.floor(Math.random()*c.length),1)[0]);return r}
 function ask(k){
  if(k==="lines"){var l=pick(A.lines);return["First: “"+l[0]+"”","Last: “"+l[1]+"”"]}
  if(k==="storygenre")return[pick(A.stories),"as a "+pick(T.genres)];
  if(k==="emotions2"){var p=pick(T.opposites);return[cap(pick(A.activity)),p[0]+" and "+p[1]]}
  if(k==="emotions4")return[cap(pick(A.activity)),some(T.emotions,4).join(", ")];
  if(k==="animals")return[cap(pick(A.activity)),some(A.animals,4).join(", ")];
  if(k==="faces")return[cap(pick(A.activity)),some(A.faces,3).join(", ")];
  return[cap(pick(A[k]||A.activity))]}
 function low(x){return x.charAt(0).toLowerCase()+x.slice(1)}
 function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
 var cueN=0,CUE={
  change:function(){return cueN%2?"Change!":"Continue"},swap:function(){return"Character swap!"},number:function(){return pick([1,2,3,4,5,6,7,8])+" words"},
  emotion:function(){return cap(pick(T.emotions))},genre:function(){return cap(pick(T.genres))},era:function(){return cap(pick(T.eras))},time:function(){return cap(pick(T.times))},
  sing:function(){return"Sing about it!"},oscar:function(){return"Oscar-winning moment!"},view:function(){return pick(["Player one’s view","Player two’s view","Player three’s view"])}};
 var tabs=[["choose","Choose a game"],["play","Play"],["score","Score"],["how","How it works"]];
 shell("fit ts",'<div class="stabs">'+tabs.map(function(t){return'<button data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")+'<button class="fs" data-fs>Full screen</button></div><div class="pane"></div>');
 var pane=$(".pane");full($("[data-fs]"),$("#main"));
 function tot(t){return t.s.reduce(function(a,x){return a+x.v},0)}
 var V={
 choose:function(){
  function n(m){return TG.filter(function(g){return(!m||g.lim===m)&&(sen||!g.senior)}).length}
  function draw(){
   var L=TG.filter(function(g){return(!mins||g.lim===mins)&&(sen||!g.senior)}).sort(function(a,b){return a.lim-b.lim||a.n.localeCompare(b.n)});
   pane.innerHTML='<div class="tsc"><div class="mins" role="group" aria-label="Time limit">'+[1,2,3,0].map(function(m){return'<button data-m="'+m+'" class="'+(m===mins?'on':'')+'" aria-pressed="'+(m===mins)+'"><b>'+(m||'All')+'</b><span>'+(m?(m>1?'minutes':'minute'):'games')+'<small>'+n(m)+' games</small></span></button>'}).join("")+'</div><div class="tsr"><button class="btn line" id="sen" aria-pressed="'+sen+'">'+(sen?'✓ ':'+ ')+'Year 9 and 10 games</button><button class="btn" id="any">Surprise us</button></div><div class="tsg">'+L.map(function(g){return'<a class="tg m'+g.lim+'" href="#play/'+g.id+'"><span class="mn">'+g.lim+'<small>min</small></span><span><b>'+e(g.n)+'</b><small>Ask for '+e(low(T.labels[g.ask]))+(g.senior?' · Year 9+':'')+'</small></span></a>'}).join("")+'</div></div>';
   all("[data-m]").forEach(function(b){b.onclick=function(){mins=+b.getAttribute("data-m");draw();$('[data-m="'+mins+'"]').focus()}});
   $("#sen").onclick=function(){sen=!sen;draw();$("#sen").focus()};$("#any").onclick=function(){location.hash="play/"+pick(L).id};
  }draw();
 },
 play:function(id){
  var g=TG.filter(function(x){return x.id===id})[0]||cur||pick(TG.filter(function(x){return!x.senior}));cur=g;cueN=0;
  pane.innerHTML='<div class="tsp"><div class="tl"><h2>'+e(g.n)+'</h2><p class="facts"><span><b>'+e(g.time)+'</b></span><span>'+e(g.group)+'</span>'+(g.eq!=="Nothing"?'<span>You need: '+e(g.eq.charAt(0).toLowerCase()+g.eq.slice(1))+'</span>':'')+'</p><ol class="steps">'+g.steps.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol><details><summary>Change it up</summary><p>'+e(g.vary)+'</p></details><details><summary>Year 9 challenge</summary><p>'+e(g.y9)+'</p></details>'+(g.video?'<details class="vd"><summary>Watch an example</summary>'+vid(g.video.id,g.video.t,g.video.by)+(g.video.note?'<p class="vc">'+e(g.video.note)+'</p>':'')+'</details>':'')+'</div><div class="tr"><div class="askb"><small>Ask the audience for '+e(low(T.labels[g.ask]))+', or use this one</small><div id="ask" aria-live="polite"></div><button class="btn" id="na">New suggestion</button></div><div class="clk"><div class="msg" aria-live="assertive"></div><div class="clock" role="timer"></div><div class="row"><button class="btn go" id="go">Start</button><button class="btn line" id="rs">Reset</button></div><div class="row sm">'+[[30,"30 sec"],[60,"1 min"],[120,"2 min"],[180,"3 min"]].map(function(x){return'<button class="btn line" data-s="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div></div>'+(g.call?'<button class="callb" id="cb"><small>Tap for the next call</small><b>Ready</b></button>':'')+'<a class="btn big" id="sc" href="#score">Score this scene</a></div></div>';
  function na(){$("#ask").innerHTML=ask(g.ask).map(function(x){return'<b>'+e(x)+'</b>'}).join("")}na();$("#na").onclick=na;
  if(g.call)$("#cb").onclick=function(){cueN++;var b=$("b",this),t;for(var k=0;k<6;k++){t=CUE[g.call]();if(t!==b.textContent)break}b.textContent=t;this.classList.remove("pop");void this.offsetWidth;this.classList.add("pop")};
  var mt;function msg(t,c,ms){var m=$(".msg");m.textContent=t;m.className="msg"+(c?" "+c:"");clearTimeout(mt);if(ms)mt=setTimeout(function(){if(m.isConnected){m.textContent="";m.className="msg"}},ms)}
  clk=Clock({secs:g.lim*60,cues:true,draw:function(s,ev){
   $(".clock").textContent=s.pre||mmss(s.left);$(".clock").className="clock"+(s.pre?" pre":s.left<=(s.set>=60?20:10)?" end":"");
   $("#go").textContent=s.run?"Pause":s.pre?"Cancel":s.done?"Play again":"Start";
   all("[data-s]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-s")===s.set)});
   if(ev==="pre")msg("Get ready","");if(ev==="go")msg("Go!","hot",1500);if(ev==="half")msg("Halfway!","hot",3000);if(ev==="bell")msg((s.set>=60?20:10)+" seconds left!","hot",4000);if(ev==="end")msg("And… scene!","hot");if(ev==="reset"||(!ev&&!s.run&&!s.pre))msg("");
   $("#sc").classList.toggle("glow",s.done)}});
  clk.set(g.lim*60);$("#go").onclick=clk.toggle;$("#rs").onclick=clk.reset;all("[data-s]").forEach(function(b){b.onclick=function(){clk.set(+b.getAttribute("data-s"))}});
 },
 score:function(){
  var sel={},pen=0,arm=0;
  function sum(){return T.criteria.reduce(function(a,c){return a+(sel[c.id]||0)},0)}
  function draw(){
   var done=T.criteria.every(function(c){return sel[c.id]}),v=Math.max(0,sum()-pen),lead=Math.max.apply(null,R.teams.map(tot));
   pane.innerHTML='<div class="tss"><div class="rub"><div class="who"><span>Scoring</span>'+R.teams.map(function(t,k){return'<button class="'+(k===R.cur?'on':'')+'" aria-pressed="'+(k===R.cur)+'" data-w="'+k+'">'+e(t.n)+'</button>'}).join("")+(cur?'<em>'+e(cur.n)+'</em>':'')+'</div>'+T.criteria.map(function(c){return'<div class="cr" role="group" aria-label="'+c.n+'"><div class="cn"><b>'+c.n+'</b><small>'+c.q+'</small></div>'+c.l.map(function(x,k){return'<button data-c="'+c.id+'" data-v="'+(k+1)+'" class="lv l'+(k+1)+((sel[c.id]||0)===k+1?' on':'')+'" aria-pressed="'+(sel[c.id]===k+1)+'"><b>'+(k+1)+'</b><span>'+e(x)+'</span></button>'}).join("")+'</div>'}).join("")+'<div class="sum"><div class="pen"><span>Missed what the game asked for?</span>'+[0,1,2].map(function(k){return'<button class="btn line'+(pen===k?' on':'')+'" aria-pressed="'+(pen===k)+'" data-p="'+k+'">'+(k?'−'+k:'No')+'</button>'}).join("")+'</div><div class="tally" aria-live="polite"><b>'+v+'</b><span>out of 15</span></div><button class="btn big" id="add"'+(done?'':' disabled')+'>'+(done?'Add to '+e(R.teams[R.cur].n):'Choose a score in each row')+'</button></div></div><div class="brd"><h2>Scoreboard</h2><div class="tn" role="group" aria-label="How many teams"><span>Teams</span>'+[2,3,4,5,6].map(function(k){return'<button data-tn="'+k+'" class="'+(k===R.teams.length?"on":"")+'" aria-pressed="'+(k===R.teams.length)+'">'+k+'</button>'}).join("")+'</div><p class="ask6" hidden></p><ul>'+R.teams.map(function(t,k){return'<li class="'+(lead&&tot(t)===lead?'lead':'')+'"><input aria-label="Name of team '+(k+1)+'" maxlength="22" data-n="'+k+'" value="'+e(t.n)+'"><b>'+tot(t)+'</b>'+(t.s.length?'<small>'+t.s.map(function(x){return x.v}).join(" + ")+'</small>':'')+'</li>'}).join("")+'</ul><div class="row"><button class="btn line" id="un"'+(R.last==null?' disabled':'')+'>Undo score</button><button class="btn line" id="new">New match</button></div><button class="btn big" id="win"'+(lead?'':' disabled')+'>Announce the winner</button></div></div>';
   all("[data-w]").forEach(function(b){b.onclick=function(){R.cur=+b.getAttribute("data-w");save();draw()}});
   all(".lv").forEach(function(b){b.onclick=function(){var c=b.getAttribute("data-c"),v=+b.getAttribute("data-v");sel[c]=sel[c]===v?0:v;draw();$('.lv[data-c="'+c+'"][data-v="'+v+'"]').focus()}});
   all("[data-p]").forEach(function(b){b.onclick=function(){pen=+b.getAttribute("data-p");draw()}});
   all("[data-n]").forEach(function(i){i.onchange=function(){R.teams[+i.getAttribute("data-n")].n=i.value.trim()||"Team "+(+i.getAttribute("data-n")+1);save();draw()}});
   $("#add").onclick=function(){R.teams[R.cur].s.push({v:v,g:cur?cur.n:""});R.last=R.cur;R.cur=(R.cur+1)%R.teams.length;sel={};pen=0;save();draw()};
   $("#un").onclick=function(){R.teams[R.last].s.pop();R.cur=R.last;R.last=null;save();draw()};
   all("[data-tn]").forEach(function(b){b.onclick=function(){
    var k=+b.getAttribute("data-tn"),gone=R.teams.slice(k).filter(function(t){return t.s.length});
    if(gone.length&&b.getAttribute("data-a")!=="1"){b.setAttribute("data-a","1");var w=$(".ask6");w.hidden=false;w.textContent="Tap "+k+" again to remove "+gone.map(function(t){return t.n}).join(" and ")+" and their scores.";return}
    while(R.teams.length<k)R.teams.push({n:"Team "+(R.teams.length+1),s:[]});R.teams.length=k;
    if(R.cur>=k)R.cur=0;if(R.last>=k)R.last=null;save();draw();$('[data-tn="'+k+'"]').focus()}});
   $("#new").onclick=function(){if(!arm){arm=1;this.textContent="Tap again to clear all scores";return}R.teams.forEach(function(t){t.s=[]});R.cur=0;R.last=null;arm=0;sel={};pen=0;save();draw()};
   $("#win").onclick=function(){
    var W=R.teams.filter(function(t){return tot(t)===lead}).map(function(t){return t.n}),d=document.createElement("div");d.className="winner";d.setAttribute("role","dialog");d.setAttribute("aria-label","Winner");
    d.innerHTML='<div><small>'+(W.length>1?'It’s a tie!':'The winner is')+'</small><h2>'+e(W.join(" and "))+'</h2><p>'+lead+' points</p><button class="btn big">Back to the scoreboard</button></div>';
    $("#main").appendChild(d);confetti();var b=$("button",d);b.focus();b.onclick=function(){d.remove();$("#win").focus()};d.onkeydown=function(ev){if(ev.key==="Escape")b.click()}};
  }draw();
 },
 how:function(){pane.innerHTML='<div class="howto"><div><h2>Running a match</h2><ol class="steps">'+T.host.map(function(x){return'<li>'+e(x)+'</li>'}).join("")+'</ol><h2>What judges look for</h2><div class="jl">'+T.criteria.map(function(c){return'<div class="box"><h3>'+c.n+'</h3><ul>'+c.look.map(function(x){return'<li>'+e(x)+'</li>'}).join("")+'</ul></div>'}).join("")+'</div></div><div><h2>Tips for players</h2><ul class="tips">'+T.tips.map(function(t){return'<li><b>'+e(t[0])+'</b> '+e(t[1])+'</li>'}).join("")+'</ul><div class="box cite"><h3>Source</h3><p>Time limits, games and judging areas are adapted from: Impro Australia. (2018). <i>Theatresports® Schools Challenge 2018 handbook</i> (compiled by J. Williams). '+ext("https://improaustralia.com.au/","improaustralia.com.au")+'</p><p>Theatresports® was created by Keith Johnstone and is licensed by the International Theatresports Institute. This page is a classroom resource and is not an official Theatresports event.</p></div></div></div>'}};
 function show(){
  var h=decodeURIComponent(location.hash.slice(1)).split("/"),t=h[0],id=h[1];
  if(!V[t]){id=t;t=TG.some(function(g){return g.id===id})?"play":"choose"}
  if(clk){clk.kill();clk=null}
  all(".stabs [data-t]").forEach(function(b){var on=b.getAttribute("data-t")===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  pane.scrollTop=0;V[t](id);
 }
 all(".stabs [data-t]").forEach(function(b){b.onclick=function(){location.hash=b.getAttribute("data-t")}});
 window.addEventListener("hashchange",show);show();
},
extension:function(){
 var T=window.EXTENSION_TASKS;
 if(!T||!T.length){shell("fit",'<div class="pane"><div class="empty"><span class="ti">'+ic("star",38)+'</span><h2>'+(T?'Extension tasks are on their way':'This page needs a quick fix')+'</h2><p>'+(T?'Your teacher will add extra work here. Until then, try a Year 9 challenge on any game.':'There is a typing mistake in the file js/extension-tasks.js. Check for a missing comma or quote mark.')+'</p><p><a class="btn" href="toolkit.html">Pick a random game</a></p></div></div>');return}
 var used={};
 T=T.map(function(t,k){var id=String(t.title||"task-"+(k+1)).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"task-"+(k+1);if(used[id])id+="-"+(k+1);used[id]=1;return{id:id,n:t.title||"Task "+(k+1),group:t.group||"More tasks",grouped:1,t:t,o:k}});
 var order=[];T.forEach(function(t){if(order.indexOf(t.group)<0)order.push(t.group)});
 T.sort(function(a,b){return order.indexOf(a.group)-order.indexOf(b.group)||a.o-b.o});
 function src(a){return /^https?:/.test(a)?a:"media/extension/"+String(a).split("/").map(encodeURIComponent).join("/")}
 function doc(a){
  var f=a.file||a.write||"",v=a.view,body="",b='';
  if(a.slides)body='<div class="show" tabindex="0" data-n="'+a.slides+'" data-src="'+e(src(v))+'" data-v="'+e(JSON.stringify(a.videos||{}))+'"><div class="win"><img alt=""></div><div class="sc"><button class="btn pv">‹ Back</button><select aria-label="Go to slide"></select><button class="btn nx">Next ›</button><button class="btn blue pvid" hidden>▶ Play the video</button></div></div>';
  else if(/\.mp4$/i.test(f))body='<video controls preload="metadata" src="'+e(src(f))+'"></video>';
  else if(v||/\.(png|jpe?g|gif|webp)$/i.test(f))body='<img src="'+e(src(v||f))+'" alt="'+e(a.name)+(a.viewOnly?'':'. Open the file below for the text.')+'" loading="lazy">';
  else if(/\.pdf$/i.test(f))body='<iframe title="'+e(a.name)+'" src="'+e(src(f))+'"></iframe>';
  else body='<p class="nov">Use the button to open this file.</p>';
  if(a.viewOnly)f='';
  if(a.write&&!a.viewOnly)b+='<a class="btn" download href="'+e(src(a.write))+'">↓ Download to write in (Word)</a>';
  if(a.file&&!a.viewOnly)b+='<a class="btn '+(a.write?'line':'')+'" target="_blank" rel="noopener" href="'+e(src(a.file))+'">'+(/\.pdf$/i.test(f)?'Open PDF':/\.mp4$/i.test(f)?'Open video':'Open file')+'</a>';
  return'<section class="dc'+(a.slides||/\.mp4$/i.test(f)?' wide':'')+'"><header><h3>'+e(a.name)+'</h3><button class="btn line" data-big>Bigger</button></header><div class="dv">'+body+'</div><footer>'+b+'</footer></section>'}
 shell("fit",'<div class="host"></div>');
 var show=library($(".host"),T,function(x){
  var t=x.t,f=(t.files||[]).map(function(a){return typeof a==="string"?{name:a,file:a}:a}),L=t.links||[],y=ytid(t.video);
  return'<div class="gb"><h2>'+e(x.n)+'</h2><button class="btn blue" data-full>Full screen</button></div><div class="gs ex">'+(t.about?'<p class="abt">'+e(t.about)+'</p>':'')+((t.steps||[]).length?'<h3>What to do</h3><ol class="steps">'+t.steps.map(function(s){return'<li>'+e(s)+'</li>'}).join("")+'</ol>':'')+(L.length?'<div class="lk">'+L.map(function(a){return/youtu\.?be/.test(a.url)&&ytid(a.url)?'<button class="btn wt" data-watch="'+e(a.url)+'">'+ic("play",18)+e(a.name||"Video")+'</button>':ext(a.url,a.name||a.url)}).join("")+'</div>':'')+'<div class="docs n'+Math.min(2,f.length+(y?1:0))+'">'+f.map(doc).join("")+(y?'<section class="dc wide"><header><h3>Watch</h3></header><div class="dv pad">'+vid(y,t.videoName||x.n)+'</div></section>':'')+'</div></div>';
 },function(x){return ytid(x.t.video)||(x.t.links||[]).some(function(l){return/youtu\.?be/.test(l.url)})||(x.t.files||[]).some(function(f){return f.videos||/mp4$/.test(f.file||"")})},"","Extension tasks");
 function go(){show(decodeURIComponent(location.hash.slice(1)))}window.addEventListener("hashchange",go);go();
},
toolkit:function(){
 var tabs=[["picker","Game picker"],["prompts","Prompt cards"],["timer","Timer"],["plans","Warm-up plans"]];
 shell("fit tk",'<div class="stabs">'+tabs.map(function(t){return'<button data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><div class="pane"></div><nav class="cats" aria-label="Game categories">'+CATS.map(function(c){return'<a href="#'+c.id+'" data-t="'+c.id+'">'+ic(c.i,24)+'<span>'+e(c.t)+'</span></a>'}).join("")+'</nav>');
 var pane=$(".pane"),K=window.TOOLKIT,tick,clk,lib,open;
 function byName(n){return G.filter(function(g){return g.n===n})[0]}
 var V={
 picker:function(){
  pane.innerHTML='<div class="ctr"><div class="row"><label>Category<select id="fc"><option value="">Any category</option>'+CATS.map(function(s){return'<option value="'+s.id+'">'+e(s.t)+'</option>'}).join("")+'</select></label><label>Group size<select id="fg"><option value="">Any size</option><option value="p">Pairs</option><option value="s">Small groups</option><option value="w">Whole class</option></select></label></div><div class="stagebox" aria-live="polite"><div class="big" id="res">What will you play?</div><div id="rm">Choose a category or go completely random.</div><div id="ro"></div></div><button class="btn big" id="spin">Pick a game</button></div>';
  $("#spin").onclick=function(){
   var c=$("#fc").value,s=$("#fg").value,L=G.filter(function(g){return g.cat!=="theatresports"&&(!c||g.cat===c)&&(!s||g.size.indexOf(s)>=0)});
   clearInterval(tick);$("#ro").innerHTML="";
   if(!L.length){$("#res").textContent="No match";$("#rm").textContent="No game in that category suits that group size. Try another.";return}
   var n=0,stop=calm()?1:14;$("#rm").textContent="";$(".stagebox").classList.remove("hit");
   tick=setInterval(function(){var g=pick(L);$("#res").textContent=g.n;if(++n>=stop){clearInterval(tick);$(".stagebox").classList.add("hit");$("#rm").textContent=g.time+", "+g.group.charAt(0).toLowerCase()+g.group.slice(1);$("#ro").innerHTML='<a class="btn" href="'+gameLink(g)+'">Show me how to play</a>'}},80);
  };},
 prompts:function(){
  pane.innerHTML='<div class="ctr"><p style="margin:0">Tap a card to change it, or deal a new set for your next scene.</p><div class="pcs">'+Object.keys(K.prompts).map(function(k){return'<button class="pc" data-k="'+e(k)+'"><small>'+e(k)+'</small><b></b></button>'}).join("")+'</div><button class="btn big" id="deal">Deal new cards</button></div>';
  function deal(b){var x=$("b",b),n;do{n=pick(K.prompts[b.getAttribute("data-k")])}while(n===x.textContent);x.textContent=n}
  all(".pc").forEach(function(b){deal(b);b.onclick=function(){deal(b)}});$("#deal").onclick=function(){all(".pc").forEach(deal)};},
 timer:function(){
  pane.innerHTML='<div class="ctr"><div class="row">'+[[30,"30 sec"],[60,"1 min"],[120,"2 min"],[180,"3 min"],[300,"5 min"],[600,"10 min"]].map(function(x){return'<button class="btn line" data-s="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div><div class="clock" role="timer"></div><div class="row"><button class="btn big" id="go">Start</button><button class="btn line big" id="rs">Reset</button></div></div>';
  clk=Clock({secs:60,draw:function(s){$(".clock").textContent=mmss(s.left);$(".clock").classList.toggle("end",s.left<=10);$("#go").textContent=s.run?"Pause":"Start";all("[data-s]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-s")===s.set)})}});
  clk.reset();$("#go").onclick=clk.toggle;$("#rs").onclick=clk.reset;all("[data-s]").forEach(function(b){b.onclick=function(){clk.set(+b.getAttribute("data-s"))}});},
 plans:function(){pane.innerHTML='<div class="combos">'+K.plans.map(function(c){return'<div class="combo"><h3>'+e(c[0])+'</h3><ol>'+c[1].map(function(x){var g=byName(x[0]);return'<li>'+(g?'<a href="'+gameLink(g)+'">'+e(x[0])+'</a>':e(x[0]))+', '+x[1]+' min</li>'}).join("")+'</ol></div>'}).join("")+'</div><h3>Improvisation reminders</h3><ul>'+K.tips.map(function(t){return'<li><b>'+e(t[0])+'</b> '+e(t[1])+'</li>'}).join("")+'</ul><div class="frow"><a class="btn" href="media/posters/improvisation-reminders.pdf" target="_blank" rel="noopener">Open the reminders poster</a><a class="btn" href="media/posters/drama-reflection-page.pdf" target="_blank" rel="noopener">Open the reflection page</a></div>'}};
 function show(){
  var h=decodeURIComponent(location.hash.slice(1)).split("/"),t=h[0],c=CATS.filter(function(x){return x.id===t})[0];
  if(!V[t]&&!c)t="picker";clearInterval(tick);if(clk){clk.kill();clk=null}
  all("[data-t]").forEach(function(b){var on=b.getAttribute("data-t")===t;b.classList.toggle("on",on);if(b.tagName==="A")on?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current");else b.setAttribute("aria-pressed",on)});
  pane.classList.toggle("bare",!!c);
  if(c){if(open!==c.id){lib=library(pane,G.filter(function(g){return g.cat===c.id}),gameCard,function(g){return g.video},c.id+"/",c.t);open=c.id}lib(h[1])}
  else{open="";pane.scrollTop=0;V[t]()}
 }
 all(".stabs button").forEach(function(b){b.onclick=function(){location.hash=b.getAttribute("data-t")}});
 window.addEventListener("hashchange",show);show();
},
sources:function(){
 var X=window.SOURCES,v=G.filter(function(g){return g.video});
 function cite(c){return'<li>'+c[0]+' '+(c[1]?ext(c[1],c[1]):'')+'</li>'}
 shell("flow",'<div class="doc"><p>Game instructions are adapted for students from the Junior Drama Games Handbook. Theatresports games, time limits and judging areas are adapted from Impro Australia’s Schools Challenge handbook. Links were last checked on '+e(X.checked)+'.</p><h2>Helpful websites</h2><ul>'+X.sites.map(function(s){return'<li><b>'+ext(s[1],s[0])+'</b> '+e(s[2])+'</li>'}).join("")+'</ul><h2>Victorian Curriculum F–10 Version 2.0: Drama</h2><p>Suggested links between each section and the content descriptions.</p><div class="tw"><table><tr><th>Section</th><th>Levels 7 and 8</th><th>Levels 9 and 10</th></tr>'+X.map.map(function(r){return'<tr><td>'+e(r[0])+'</td><td>'+r[1].join(", ")+'</td><td>'+r[2].join(", ")+'</td></tr>'}).join("")+'</table></div><h3>What the codes say</h3><ul>'+Object.keys(X.codes).map(function(k){return'<li><b>'+k+'</b> '+e(X.codes[k])+'</li>'}).join("")+'</ul><h2>References</h2><ul>'+X.refs.map(cite).join("")+'</ul><h2>Extension task materials</h2><ul>'+(X.ext||[]).map(cite).join("")+'</ul><h2>Videos</h2><p>Every video belongs to its creator and plays from YouTube.</p><ul>'+X.videos.map(cite).join("")+'</ul></div>');
}};
pages[P.type]();
document.title=me?me.t+" – Junior Drama":"Junior Drama";
})();
