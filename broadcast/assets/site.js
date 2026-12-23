/* Shared parts of every page: settings, club registry, top bar, and small helpers.
   Load the data files first, then this file. It finds the site folders from its own address, so a page can be at any depth. */
(function(){
'use strict';
/* ---- settings: change these when 2027 starts ---- */
var SEASON=2027;                      /* rosters, photos and fixtures */
var STATS=(window.HK_STATS||{}).season||2026; /* the season of the loaded figures */
var SITE='https://icehockeynewzealand.github.io/';
var PW='pw'+String(SEASON).slice(2);     /* the player warehouse folder: pw27 */

/* ---- club registry: the only copy. Colours: 2027 Broadcast Style Guide ----
   tile = the plate behind the crest. web = accent, text on the accent, and line colour, for the pages.
   half, onDark, cityDark, acc and onAcc belong to the finished graphics (Standings, Team leaders). panel = the dark half on pages, when it is not the same as half.
   slug = the name in every address and file. After a rename, put the old one in was:['old-name'], so old addresses keep working */
var C=[
 {code:'ADM',slug:'admirals',lg:'NZIHL',city:'Pure NZ',nick:'Admirals',rink:'Paradice Avondale',bar:'#081D48',half:'#06163A',onDark:'#F7BE11',cityDark:'#5B9BFF',acc:'#F7BE11',onAcc:'#081D48',web:['#F7BE11','#081D48','#F7BE11'],panel:'#081D48',cols:[['Primary','#081D48'],['Secondary','#F7BE11'],['Dark half','#081D48']],relief:{l:569,t:-195,w:1822,h:1350,op:.5}},
 {code:'BSW',slug:'swarm',lg:'NZIHL',city:'Botany',nick:'Swarm',rink:'Paradice Botany',bar:'#782738',half:'#441620',onDark:'#F7AF28',tile:'#441620',acc:'#F7AF28',onAcc:'#441620',web:['#F7AF28','#441620','#F7AF28'],cols:[['Primary','#782738'],['Secondary','#F7AF28'],['Dark half','#441620']],relief:{l:227,t:-205,w:2626,h:1350,op:.5}},
 {code:'CRD',slug:'red-devils',lg:'NZIHL',city:'Canterbury',nick:'Red Devils',rink:'Alpine Ice Centre',bar:'#DC0000',half:'#550000',onDark:'#FF3B3B',tile:'#0B0D11',acc:'#FFFFFF',onAcc:'#0B0D11',nudge:[6,4],web:['#FFFFFF','#0B0D11','#DC0000'],cols:[['Primary','#DC0000'],['Secondary','#000000'],['Dark half','#550000']],relief:{l:995,t:-55,w:730,h:1050,op:.4},field:'radial-gradient(1300px 900px at 38% 58%,#241214 0%,#0B0D11 60%,#050608 100%)',row:'#9A0000'},
 {code:'DUN',slug:'thunder',lg:'NZIHL',city:'Dunedin',nick:'Thunder',rink:'Dunedin Ice Stadium',bar:'#025B3D',half:'#012C1E',onDark:'#4CC38A',acc:'#0B8A5A',onAcc:'#FFFFFF',web:['#FDAD19','#012C1E','#FDAD19'],cols:[['Primary','#025B3D'],['Secondary','#FDAD19'],['Dark half','#012C1E']],relief:{l:400,t:-330,w:1879,h:1500,op:.5}},
 {code:'MKO',slug:'mako',lg:'NZIHL',city:'Auckland',nick:'Mako',rink:'',bar:'#62656A',half:'#202222',onDark:'#B9BDC3',acc:'#B9BDC3',onAcc:'#202222',dev:true,web:['#202222','#FFFFFF','#FFFFFF'],cols:[['Primary','#62656A'],['Secondary','#202222'],['Dark half','#202222']]},
 {code:'SCS',slug:'stampede',lg:'NZIHL',city:'SkyCity',nick:'Stampede',rink:'Queenstown Ice Arena',bar:'#1D3056',half:'#162543',onDark:'#FAC805',tile:'#FAC805',light:true,acc:'#FAC805',onAcc:'#1D3056',web:['#FAC805','#1D3056','#FAC805'],cols:[['Primary','#FAC805'],['Secondary','#1D3056'],['Dark half','#162543']],relief:{l:419,t:-150,w:1462,h:1500,op:.5},dark:.22},
 {code:'AST',slug:'steel',lg:'NZWIHL',city:'Auckland',nick:'Steel',rink:'Paradice Avondale',bar:'#1A2A44',half:'#18263E',onDark:'#C8D3E0',acc:'#C8D3E0',onAcc:'#1A2A44',web:['#8A9BB0','#0B0D11','#8A9BB0'],cols:[['Primary','#1A2A44'],['Secondary','#8A9BB0'],['Dark half','#18263E']]},
 {code:'INF',slug:'inferno',lg:'NZWIHL',city:'Canterbury',nick:'Inferno',rink:'Alpine Ice Centre',bar:'#B00020',half:'#550000',onDark:'#FF6A13',acc:'#FF6A13',onAcc:'#111111',web:['#FF6A13','#0B0D11','#FF6A13'],cols:[['Primary','#B00020'],['Secondary','#FF6A13'],['Third','#111111'],['Dark half','#550000']]},
 {code:'DTW',slug:'thunder-women',lg:'NZWIHL',city:'Dunedin',nick:'Thunder Women',rink:'Dunedin Ice Stadium',bar:'#025B3D',half:'#012C1E',onDark:'#4CC38A',acc:'#0B8A5A',onAcc:'#FFFFFF',web:['#FDAD19','#012C1E','#FDAD19'],cols:[['Primary','#025B3D'],['Secondary','#FDAD19'],['Dark half','#012C1E']]},
 {code:'WLD',slug:'wild',lg:'NZWIHL',city:'Wakatipu',nick:'Wild',rink:'Queenstown Ice Arena',bar:'#1D3056',half:'#162543',onDark:'#FAC805',tile:'#FAC805',light:true,wild:true,acc:'#FAC805',onAcc:'#1D3056',web:['#FAC805','#1D3056','#FAC805'],cols:[['Primary','#FAC805'],['Secondary','#1D3056'],['Dark half','#162543']]}
];
var LG={NZIHL:{key:'nzihl',code:'NZIHL',name:'New Zealand Ice Hockey League',spots:4,minGP:5},NZWIHL:{key:'nzwihl',code:'NZWIHL',name:'New Zealand Women\u2019s Ice Hockey League',spots:4,minGP:4}};
var by={};C.forEach(function(c){c.nick=c.nick.replace(' ','\u00a0');c.city=c.city.replace(' ','\u00a0');c.name=c.city+' '+c.nick;c.tile=c.tile||c.bar;c.panel=c.panel||c.half;by[c.code]=c;by[c.slug]=c;(c.was||[]).forEach(function(w){by[w]=c;});});

var ROOT=new URL('../',document.currentScript.src).href,TOP=new URL('../',ROOT).href; /* the broadcast folder, and the folder above it */
var FILE=location.protocol==='file:';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});};
/* page('games') -> a link that works on the web and from a folder on disk. pw() is the same for the player warehouse. */
function link(base,dir,q,hash){return base+(dir?dir+'/':'')+(FILE?'index.html':'')+(q?'?'+q:'')+(hash?'#'+hash:'');}
function page(dir,q,hash){return link(ROOT,dir,q,hash);}
function pw(dir,q){return link(TOP+PW+'/',dir,q);}
/* the public address, for copy buttons */
function abs(path){return SITE+'broadcast/'+path;}
function pwAbs(path){return SITE+PW+'/'+path;}
var crest=function(c){return ROOT+'assets/crests/'+(c.slug||c.key)+'.png';};
var qs=new URLSearchParams(location.search);

/* ---- data ---- */
var FX=(window.HK_FIXTURES||{fixtures:[]}).fixtures;
var PEOPLE=(window.HK_PLAYERS||{people:[]}).people,bySlug={};PEOPLE.forEach(function(p){bySlug[p.slug]=p;});
var ANN=PEOPLE.some(function(p){return p.roles.some(function(r){return r.role==='announcer';});});
function photo(slug){var p=bySlug[slug];return p&&p.photos[0]?TOP+PW+'/'+p.photos[0].file:null;}
function role(p,code){return p?p.roles.filter(function(r){return r.team===code&&r.role==='player';})[0]||null:null;}
function team(code){return PEOPLE.filter(function(p){return p.roles.some(function(r){return r.team===code;});});}
var S=window.HK_STATS||{skaters:[],goalies:[],standings:{}};
function line(list,slug,code,part){return list.filter(function(x){return x.p===slug&&x.team===code&&x.part===part;})[0]||null;}
function sv(g){return g.sa>0?(g.sv/g.sa>=1?'1.000':(g.sv/g.sa).toFixed(3).replace(/^0/,'')):'-';}
function gaa(g){return g.secs>0?(g.ga*3600/g.secs).toFixed(2):'-';}
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function date(d,yr){var a=d.split('-').map(Number),w=new Date(Date.UTC(a[0],a[1]-1,a[2])).getUTCDay();return DAY[w]+' '+a[2]+' '+MON[a[1]-1]+(yr?' '+a[0]:'');}
function today(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Pacific/Auckland',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}}
var PART={regular:'Regular season',playoffs:'Playoffs',exhibition:'Exhibition'};
var POS={F:'Forward',D:'Defence',G:'Goalie'};

/* ---- copy and toast ---- */
function host(){return document.querySelector('dialog[open]')||document.body;}
function toast(t){var d=document.querySelector('.toast');if(!d){d=document.createElement('div');d.className='toast';d.setAttribute('role','status');}host().appendChild(d);d.textContent=t;d.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){d.hidden=true;},2200);}
function copy(s,msg){
  function old(){var t=document.createElement('textarea');t.value=s;t.style.cssText='position:fixed;opacity:0';host().appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}t.remove();toast(ok?msg:'Copy did not work. The text is: '+s);}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(function(){toast(msg);},old);else old();
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copy]');if(b){copy(b.dataset.copy,b.dataset.said||'Link copied');return;}
  var h=e.target.closest('[data-hex]');if(h)copy(h.dataset.hex,h.dataset.hex+' copied');
});

/* ---- small parts used on many pages ---- */
var BASE='#0B0D11'; /* the page */
function tile(c,cls,extra){return '<span class="tile sl'+(c.tile===BASE?' edge':'')+(cls?' '+cls:'')+'" style="--c:'+c.tile+'"><img src="'+crest(c)+'" alt="'+(extra||'')+'"'+(c.nudge?' class="nud"':'')+'></span>';}
/* rosters. Every game has its own, because the second game of a weekend has newer figures: /broadcast/rosters/stampede-v-admirals-1/ and .pdf (the name is in the fixtures, as "sheet").
   Without the number the page shows the next of those games. One club: /broadcast/red-devils/roster/ and /broadcast/rosters/red-devils.pdf */
function sheet(g){return g.sheet?page('rosters/'+g.sheet):'';}
function sheetPdf(g){return g.sheet?ROOT+'rosters/'+g.sheet+'.pdf':'';}
function clubPdf(c){return ROOT+'rosters/'+c.slug+'.pdf';}
function btn(label,href,cls,attr){return '<a class="btn sl '+(cls||'')+'" href="'+href+'"'+(attr||'')+'>'+esc(label)+'</a>';}
/* the tiny mark on a graphic's button: a still picture, or motion */
var mark=function(k){return '<i class="mk-'+k+'">'+(k==='still'?'Still':'Motion')+'</i>';};
function cbtn(label,url,said,cls,k){return '<button class="btn sl '+(cls==null?'quiet':cls)+'" type="button" data-copy="'+esc(url)+'"'+(said?' data-said="'+esc(said)+'"':'')+'>'+(k?'<span>'+esc(label)+mark(k)+'</span>':esc(label))+'</button>';}
var GRAPHIC={'standings':'Standings','standings-2':'Standings 2','scoring-leaders':'Scoring leaders','scoring-leaders-7':'Scoring leaders, top 7','goaltenders':'Goaltenders','team-leaders':'Team leaders'};
function png(kind,who,size){return 'graphics/png/'+kind+'-'+who+'-'+size+'.png';}
/* what the figures in the graphics cover: the season is over, or the date of the last game in them */
function fresh(){return S.regularFinal?STATS+' regular season, final':S.through?'Through '+date(S.through):'';}
/* figure(kind, league key or club slug, name): preview, then the links a producer needs */
function figure(kind,who,name){
  /* Scoring leaders comes in two lengths, and Standings has two ways to come on. Each has its own links. The card shows one, and its two buttons change which */
  var v=kind==='standings'?[['1',kind,'Standings 1'],['2',kind+'-2','Standings 2']]:kind==='scoring-leaders'?[['10',kind,'Top 10'],['7',kind+'-7','Top 7']]:0;
  if(v)return '<div class="lens" data-n="'+v[0][0]+'">'+v.map(function(x){return one(x[1],who,name,'<span class="len" role="group" aria-label="Version of the graphic">'+v.map(function(y){return '<button type="button" data-len="'+y[0]+'" aria-pressed="'+(y===x)+'" aria-label="'+y[2]+'">'+(kind==='standings'?y[0]:y[2])+'</button>';}).join('')+'</span>').replace('class="fig"','class="fig n'+x[0]+'"');}).join('')+'</div>';
  return one(kind,who,name,'');
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-len]');if(!b)return;var w=b.closest('.lens');w.dataset.n=b.dataset.len;w.querySelector('.n'+b.dataset.len+' [data-len="'+b.dataset.len+'"]').focus();});
function one(kind,who,name,len){
  var live='graphics/'+kind+'/'+who,t=GRAPHIC[kind]+', '+name;
  return '<figure class="fig"><a href="'+page(live)+'" title="Open the live page"><img src="'+ROOT+png(kind,who,1840)+'" width="1840" height="1000" loading="lazy" alt="'+esc(t)+'"></a>'+(kind.indexOf('standings')===0&&window.HK.T?'<div class="ph">'+window.HK.T.standings(LG[who.toUpperCase()])+'</div>':'')+'<figcaption><b>'+esc(name)+'<small>'+fresh()+'</small>'+'</b>'+len+'<span class="cpy"><em class="hide-s">Copy link</em>'+cbtn('1920 × 1080',abs(png(kind,who,1920)),t+': 1920 × 1080 still, link copied','','still')+cbtn('1840 × 1000',abs(png(kind,who,1840)),t+': 1840 × 1000 still, link copied',null,'still')+cbtn('Live page',abs(live+'/'),t+': live page, link copied',null,'motion')+'</span></figcaption></figure>';
}
var MARKS='<img src="'+crest(LG.NZIHL)+'" alt="NZIHL"><img src="'+crest(LG.NZWIHL)+'" alt="NZWIHL">';
/* mast(options): the header of every page, built like a 2027 graphic. It names what the page is about.
   mast({tab,title,sub,right,marks,two}): a page or a league. club:c makes it a club's header. kit is the strip of files under it. */
var kit=function(k){return k?'<div class="kit no-print"><div class="wrap">'+k+'</div></div>':'';};
function mast(o){
  var c=o.club,st=c?' style="--bar:'+c.bar+';--half:'+c.panel+';--plate:'+(c.tile===c.bar?'rgba(0,0,0,.26)':c.tile)+';--acc:'+c.web[0]+';--onacc:'+c.web[1]+'"':'';
  return '<div class="mast'+(c?' club':'')+'"'+st+'><i></i><i></i><i></i><div class="wrap in"><div class="mk slr'+(o.two?' two-marks':'')+'">'+(c?'<img src="'+crest(c)+'" alt="'+esc(c.name)+' crest">':o.marks)+'</div><div class="tt"><span class="tab sl">'+esc(o.tab)+'</span><h1>'+esc(o.title)+'</h1>'+(o.sub||'')+'</div><div class="rt">'+(o.right||'')+'</div></div>'+kit(o.kit)+'</div>';
}
/* gameMast({home,away,tab,meta,score,lost,kit}): the header of every page about one game. The two clubs are the title, home club first. */
function gameMast(o){
  var side=function(c,cls){return '<a class="tm '+cls+'" href="'+page(c.slug)+'">'+tile(c)+'<b><small>'+esc(c.city)+'</small> '+esc(c.nick)+'</b></a>';},s=o.score,aw=s&&s[1]>s[0];
  return '<div class="mast game"><i></i><i></i><i></i><div class="wrap"><div class="top"><span class="tab sl">'+esc(o.tab)+'</span><span>'+esc(o.meta)+'</span></div><h1 class="score">'+side(o.home,'l')+
    (s?'<span class="n"><span'+(aw?' class="lost"':'')+'>'+s[0]+'</span> <span'+(aw?'':' class="lost"')+'>'+s[1]+'</span></span>':'<span class="n v">v</span>')+side(o.away,'r')+'</h1></div>'+kit(o.kit)+'</div>';
}
var sampleTag=STATS!==SEASON?'<span class="samp">Stand-in: '+STATS+' figures</span>':'';

/* ---- top bar ---- */
function bar(){
  var cur=document.body.dataset.nav||'';
  var on=function(k){return cur===k?' aria-current="page"':'';};
  var h='<a class="tb"'+on('portal')+' href="'+page('')+'">Portal</a><a class="tb"'+on('rosters')+' href="'+page('rosters')+'">Rosters</a><a class="tb"'+on('pw')+' href="'+pw('')+'">Players</a><a class="tb"'+on('games')+' href="'+page('schedule')+'">Games</a>';
  Object.keys(LG).forEach(function(k){var l=LG[k];
    h+='<span class="tb-d"></span><a class="tb lgx"'+on(l.key)+' href="'+page(l.key)+'" title="'+esc(l.name)+'"><img src="'+crest(l)+'" alt="'+l.code+'"></a>';
    C.filter(function(c){return c.lg===k;}).forEach(function(c){h+='<a class="tb cl"'+on(c.slug)+' style="--c:'+(c.web[2]===c.bar?c.web[0]:c.web[2])+';--dk:'+c.panel+';--bar:'+c.bar+'" href="'+page(c.slug)+'" title="'+esc(c.name)+'"><img src="'+crest(c)+'" alt="">'+c.code+'</a>';});
  });
  h+='<span class="tb-s"></span><a class="tb ops"'+on('ops')+' href="'+page('ops')+'">Ops</a><button class="tb tb-more" type="button" aria-expanded="false" aria-controls="menu"'+(by[cur]||cur==='nzihl'||cur==='nzwihl'?' aria-current="true"':'')+'><svg viewBox="0 0 18 14" aria-hidden="true"><path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" stroke-width="2.4"/></svg>Clubs</button>';
  var mi=function(k){return '<div><h2>'+k+'</h2><div class="mc"><a class="pl" href="'+page(LG[k].key)+'">'+k+' page</a>'+C.filter(function(c){return c.lg===k;}).map(function(c){return '<a class="cl" style="--dk:'+c.panel+';--bar:'+c.bar+'" href="'+page(c.slug)+'">'+tile(c)+'<span>'+esc(c.nick.replace(/\u00a0/g,' '))+'</span></a>';}).join('')+'</div></div>';};
  var menu='<div class="menu" id="menu"><div class="mg">'+mi('NZIHL')+mi('NZWIHL')+'</div><div class="mg"><div class="mc"><a class="pl" href="'+page('style-guide')+'">Style guide</a><a class="pl" href="'+page('ops')+'">Ops</a></div></div></div>';
  var n=document.createElement('nav');n.className='topbar';n.setAttribute('aria-label','Portal, leagues, clubs and Ops');n.innerHTML='<div class="tb-w">'+h+'</div>'+menu;document.body.prepend(n);
  var mb=n.querySelector('.tb-more'),mm=n.querySelector('.menu'),show=function(o){mm.toggleAttribute('data-open',o);mb.setAttribute('aria-expanded',o);};
  mb.addEventListener('click',function(){show(!mm.hasAttribute('data-open'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mm.hasAttribute('data-open')){show(false);mb.focus();}});
  document.addEventListener('click',function(e){if(mm.hasAttribute('data-open')&&!n.contains(e.target))show(false);});
}
window.HK={mark:mark,season:SEASON,stats:STATS,fixtures:FX,announcers:ANN,clubs:C,by:by,leagues:LG,root:ROOT,site:SITE,page:page,pw:pw,abs:abs,pwAbs:pwAbs,top:TOP,pwRoot:TOP+PW+'/',crest:crest,qs:qs,esc:esc,people:PEOPLE,person:bySlug,photo:photo,role:role,team:team,line:line,S:S,sv:sv,gaa:gaa,date:date,today:today,PART:PART,POS:POS,toast:toast,copy:copy,tile:tile,sheet:sheet,sheetPdf:sheetPdf,clubPdf:clubPdf,fresh:fresh,gameMast:gameMast,btn:btn,cbtn:cbtn,figure:figure,png:png,mast:mast,marks:MARKS,sampleTag:sampleTag,GRAPHIC:GRAPHIC};
if(!document.body.hasAttribute('data-bare'))bar();
})();
