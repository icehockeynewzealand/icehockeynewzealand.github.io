/* A league page. The graphics are the tables: there is no second copy of the same figures. Every player's figures are on the Stats page. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
var l=H.leagues[document.body.dataset.for],mine=function(g){return g.league===l.code;};
$('mast').innerHTML=H.mast({marks:'<img src="'+H.crest(l)+'" alt="'+l.code+'">',tab:H.season+' season',title:l.code,sub:'<p class="sub">'+esc(l.name)+'</p>',right:H.sampleTag});
var po=(window.HK_GAMES||{games:[]}).games.filter(function(g){return mine(g)&&g.part==='playoffs';}).slice().reverse(),now=H.today(),soon=T.sets(H.fixtures.filter(function(g){return mine(g)&&g.date>=now;})).slice(0,4);
$('main').innerHTML='<section class="first"><div class="duo"><div id="standings">'+H.figure('standings',l.key,'Standings')+'</div><div id="schedule"><div class="sh"><h2>Next games</h2><p>Press a date for the roster of that game.</p><div class="acts">'+H.btn(H.season+' schedule',H.page('schedule','club='+l.key),'quiet')+'</div></div>'+(soon.length?'<div class="srs">'+soon.map(function(s){return T.setRow(s);}).join('')+'</div>':'<p class="note">There are no more games on the '+H.season+' schedule.</p>')+'</div></div></section>'+
 '<section id="graphics"><div class="sh"><h2>Leaders</h2><div class="acts">'+H.btn('Every player',H.page('stats','club='+l.key),'quiet')+'</div></div><div class="g2">'+['scoring-leaders','goaltenders'].map(function(k){return H.figure(k,l.key,H.GRAPHIC[k]);}).join('')+'</div></section>'+
 '<section><div class="duo"><div id="clubs"><div class="sh"><h2>Clubs</h2></div><div class="idx" style="gap:8px">'+H.clubs.filter(function(c){return c.lg===l.code;}).map(function(c){return '<a href="'+H.page(c.slug)+'"><div class="club-h slr" style="--bar:'+c.bar+';--half:'+c.panel+'">'+H.tile(c)+'<h3>'+esc(c.nick)+'</h3></div></a>';}).join('')+'</div></div><div id="results"><div class="sh"><h2>'+H.stats+' playoffs</h2><div class="acts">'+H.btn('All '+H.stats+' games',H.page('games','club='+l.key),'quiet')+'</div></div>'+T.series(po)+'</div></div></section>';
$('foot').innerHTML='<span>'+esc(l.name)+'</span><span>Results through '+H.date(H.S.through,true)+'</span>';
})();
