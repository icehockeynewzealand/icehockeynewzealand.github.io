(function(){
'use strict';
var H=window.HK,$=function(i){return document.getElementById(i);},esc=H.esc;
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Broadcast assets',sub:'<p class="sub">Graphics, rosters, player photos and figures for the NZIHL and NZWIHL.</p>',right:'<div class="clock" id="clock"></div>'+H.sampleTag});
function tick(){try{var d=new Date();$('clock').innerHTML=esc(new Intl.DateTimeFormat('en-NZ',{timeZone:'Pacific/Auckland',hour:'numeric',minute:'2-digit',hour12:true}).format(d))+'<small>'+esc(H.date(H.today(),true))+', New Zealand time</small>';}catch(e){}}
tick();setInterval(tick,10000);

/* Game Day: the next weekend with games. Under it, the last results: one 2026 weekend with both leagues, until 2027 has some. */
var now=H.today(),plus=function(d,n){return new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);};
var next=H.fixtures.filter(function(g){return g.date>=now;}),d0=next.length?next[0].date:'',wk=next.filter(function(g){return g.date<=plus(d0,2);});
var LAST=['2026-07-24','2026-07-26'],res=(window.HK_GAMES||{games:[]}).games.filter(function(g){return g.date>=LAST[0]&&g.date<=LAST[1];});
function card(g){
  var a=H.by[g.away],h=H.by[g.home],played=g.homeGoals!=null;
  var row=function(c,k,n,o){return '<div class="row">'+(c?H.tile(c):'<span class="tile" style="--c:#39414D"></span>')+'<b>'+esc(c?c.name:g[k+'Label'])+'</b>'+(played?'<span class="n'+(n<o?' lost':'')+'">'+n+'</span>':'')+'</div>';};
  return '<article class="gm"><div class="meta"><b>'+(a&&h?g.home+' v '+g.away:esc(g.stage))+'</b><span>'+H.date(g.date)+(played?(g.end!=='REG'?' · '+g.end:''):', '+(g.time||'time TBA'))+'</span></div>'+row(h,'home',g.homeGoals,g.awayGoals)+row(a,'away',g.awayGoals,g.homeGoals)+'<p class="venue">'+esc(g.venue||'Rink to be decided')+' · '+esc(g.league)+'</p><div class="acts">'+
    (a&&h&&!played?H.btn('Roster sheet',H.gameRoster(h,a)):'')+(played?H.btn('Box score',H.page('game','id='+g.id),'quiet'):'')+'</div></article>';
}
var first=!H.fixtures.some(function(g){return g.date<now;});
$('gameday').innerHTML='<div class="sh"><h2>Game day</h2><p>'+(wk.length?(first?'The '+H.season+' season opens on '+H.date(d0)+'.':'The next games start on '+H.date(d0)+'.')+' Every date is on the schedule.':'There are no more games on the '+H.season+' schedule.')+'</p><div class="acts">'+H.btn('Rosters',H.page('rosters'),'quiet')+H.btn(H.season+' schedule',H.page('schedule'),'quiet')+'</div></div>'+(wk.length?'<div class="games next">'+wk.map(card).join('')+'</div>':'')+
  (H.stats!==H.season&&res.length?'<h3 class="sub3">'+H.stats+' results, '+H.date(LAST[0])+' to '+H.date(LAST[1])+'</h3><div class="games">'+res.map(card).join('')+'</div>':'');

/* Graphics */
var L=[['nzihl','NZIHL'],['nzwihl','NZWIHL']];
$('graphics').innerHTML='<div class="sh"><h2>League graphics</h2><p>1920 × 1080 covers the whole screen. 1840 × 1000 sits over game video, with round corners. Copy a link for your switcher, or use the live page as a web source.</p></div>'+
  ['standings','scoring-leaders','goaltenders'].map(function(k){return '<h3 class="sub3">'+H.GRAPHIC[k]+'</h3><div class="g2">'+L.map(function(l){return H.figure(k,l[0],l[1]);}).join('')+'</div>';}).join('');

/* Clubs */
var has=function(c){return !!c.relief;},full=function(c){return H.team(c.code).length>0;};
var cards=[
 ['Team leaders','The top eight scorers and both goalies. NZIHL clubs first; the NZWIHL set comes later.','graphics',has],
 ['Rosters','Every player and coach, with how to say the name. The Rosters page has both clubs for each game.','roster',full],
 ['Schedule and results','The '+H.season+' schedule, and every '+H.stats+' league game with a full box score.','games',function(c){return !c.dev;}],
 ['Crest and colours','The crest as a large PNG, and the club colours to copy.','brand'],
 ['Crest loops','The crest moving around a black screen, for intermissions. Four versions for each club.','loops'],
 ['Player photos','Straight to the club in the Player Warehouse.',null,full]
];
$('clubs').innerHTML='<div class="sh"><h2>Club assets</h2><p>Choose a crest to go to that part of the club page.</p></div><div class="g3">'+cards.map(function(c){
  return '<div class="card"><div><h3>'+c[0]+'</h3><p>'+c[1]+'</p></div>'+(c[2]?H.strip('',{hash:c[2],only:c[3]}):H.strip('pw',{only:c[3]}))+'</div>';}).join('')+'</div>';

/* Warehouse */
var pl=H.people.filter(function(p){return p.roles.some(function(r){return r.role==='player';});}),ph=H.people.filter(function(p){return p.photos.length;}).length,all=(window.HK_GAMES||{games:[]}).games,ex=all.filter(function(g){return g.part==='exhibition';}).length;
$('warehouse').innerHTML='<div class="sh"><h2>Warehouse</h2></div><div class="g2"><div class="card"><div><h3>Player Warehouse</h3><p>'+pl.length+' players, plus coaches'+(H.announcers?' and announcers':'')+'. '+ph+' have a photo.</p></div><form class="fl" style="margin:0" action="'+H.pw('')+'"><label class="grow">Find a player or coach<input type="search" name="q" autocomplete="off"></label><button class="btn sl" style="--h:44px">Search</button></form><div class="acts">'+H.btn('Open the Player Warehouse',H.pw(''),'quiet')+'</div></div><div class="card"><div><h3>Games and schedule</h3><p>'+(all.length-ex)+' league games from '+H.stats+', with goals, penalties, shots and every stat line.'+(ex?' '+ex+' exhibition results too.':'')+'</p></div><div class="acts">'+H.btn('Open the games',H.page('games'),'')+H.btn(H.season+' schedule',H.page('schedule'),'quiet')+H.btn('NZIHL page',H.page('nzihl'),'quiet')+H.btn('NZWIHL page',H.page('nzwihl'),'quiet')+'</div></div></div>';

/* Brand */
$('brand').innerHTML='<div class="sh"><h2>Brand and reference</h2></div><div class="g3"><div class="card"><div><h3>2027 Broadcast Style Guide</h3><p>How every graphic looks: position, type, colours, logos and names. It has a live preview for each club.</p></div><div class="acts">'+H.btn('Open the style guide',H.page('style-guide'))+'</div></div><div class="card"><div><h3>League marks</h3><p>White marks on a clear background.</p></div><div class="acts">'+L.map(function(l){return '<a class="btn sl quiet" href="'+H.root+'assets/crests/full/'+l[0]+'.png" download>'+l[1]+' mark</a>';}).join('')+'</div></div><div class="card"><div><h3>Typeface</h3><p>Clarity City, in every 2027 graphic. It is free to use.</p></div><div class="acts"><a class="btn sl quiet" href="'+H.root+'assets/fonts/clarity-city.zip" download>Download Clarity City</a></div></div></div>'+
 '<h3 class="sub3">Club colours</h3><div class="tw"><table><thead><tr><th class="l">Club</th><th>Code</th><th class="l">Colours</th></tr></thead><tbody>'+H.clubs.map(function(c){return '<tr><td class="l"><a class="club-cell" href="'+H.page(c.slug)+'">'+H.tile(c)+'<span>'+esc(c.name)+'</span></a></td><td><b>'+c.code+'</b></td><td class="l"><div class="chips">'+c.cols.filter(function(x,i){return c.cols.findIndex(function(y){return y[1]===x[1];})===i;}).map(function(x){return '<button class="chip slr" type="button" style="--c:'+x[1]+'" data-hex="'+x[1]+'"><i></i><span>'+x[0]+'<b>'+x[1]+'</b></span></button>';}).join('')+'</div></td></tr>';}).join('')+'</tbody></table></div>';
$('foot').innerHTML='<span>NZIHL and NZWIHL broadcast assets</span><span>Figures through '+H.date(H.S.through,true)+'</span>';
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}
})();
