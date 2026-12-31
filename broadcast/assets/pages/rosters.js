/* Rosters: the page for commentators. Find the game, then open its roster or download the PDF. Every game has its own. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Rosters',sub:'<p class="sub">Press a date to open the roster for that game, or PDF to print it.</p>',right:H.stats!==H.season?'<span class="samp">Stand-in: '+H.stats+' rosters</span>':''});
var now=H.today(),n=T.next(H.fixtures,10),started=H.fixtures.some(function(g){return g.date<now;});
/* a league with nothing in the next days gets a line, so nobody looks for a missing game */
var quiet=n.first?Object.keys(H.leagues).filter(function(k){return !n.sets.some(function(s){return s[0].league===k;});}).map(function(k){var g=n.all.filter(function(x){return x.league===k;})[0];return g?(H.fixtures.some(function(x){return x.league===k&&x.date<now;})?'The next '+k+' game is on ':'The '+k+' season starts on ')+H.date(g.date)+'.':'';}).filter(Boolean):[];
var club=H.clubs.filter(function(c){return !c.dev&&H.team(c.code).length;});
$('main').innerHTML='<section class="first"><div class="sh"><h2>Next games</h2><p>'+(!n.first?'There are no more games on the '+H.season+' schedule.':started?'From '+H.date(n.first)+'.':'The '+H.season+' season opens on '+H.date(n.first)+'.')+(quiet.length?' '+quiet.join(' '):'')+'</p></div>'+(n.sets.length?'<div class="srs c2 big" id="next">'+n.sets.map(function(s){return T.setRow(s,true);}).join('')+'</div>':'')+'</section>'+
 '<section><div class="sh"><h2>Live roster</h2><p>For the announcer: choose the game, and both rosters are there. On the day they fill with the goals, assists and penalties as they happen. No password.</p></div><div class="srs c2" id="live">'+n.all.slice(0,5).map(function(g){var h=H.by[g.home],a=H.by[g.away];return '<div class="sr"><a class="m" href="live/#'+g.id+'">'+T.plate(h)+T.plate(a)+'<span class="t"><b>'+(h&&a?esc(h.nick)+' <i>v</i> '+esc(a.nick):esc(T.stage(g)))+'</b><small>'+H.date(g.date)+', '+esc(g.venue||'')+'</small></span></a></div>';}).join('')+'<div class="sr"><a class="m" style="padding-left:18px" href="live/"><span class="t"><b>Every game</b><small>Choose from the whole schedule</small></span></a></div></div></section>'+
 '<section><div class="sh"><h2>Every game</h2></div><form class="fl" id="f"><label class="grow">Club<select name="team">'+T.clubOpts(H.qs.get('club')||'')+'</select></label></form><p class="count" id="n" role="status"></p><div id="t"></div></section>'+
 '<section><div class="sh"><h2>One club</h2></div><div class="srs c3" id="one">'+club.map(function(c){return '<div class="sr"><a class="m" href="'+H.page(c.slug+'/roster')+'">'+H.tile(c)+'<span class="t"><b>'+esc(c.name)+'</b></span></a><a class="pdf d" href="'+H.clubPdf(c)+'" download aria-label="PDF, '+esc(c.name)+'">PDF</a></div>';}).join('')+'</div></section>';
var f=$('f');
function draw(){var v=f.team.value,l=n.all.filter(function(g){return T.hit(v,g);});
  $('n').textContent=l.length+(l.length===1?' game':' games')+' to come. Home club first.';
  $('t').innerHTML=l.length?T.weekends(l,true):'<p class="note">This club has no more games on the schedule.</p>';T.setUrl(H.page('rosters'),{club:v});}
f.addEventListener('input',draw);f.addEventListener('submit',function(e){e.preventDefault();});draw();
$('foot').innerHTML='<span>'+esc((window.HK_PLAYERS||{}).basis||'')+'</span><span><a href="'+H.page('')+'">Broadcast assets portal</a></span>';
})();
