/* Rosters: the page for commentators. Find the game, then open its roster or download the PDF. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
var DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function long(d){var a=d.split('-').map(Number);return DAY[new Date(Date.UTC(a[0],a[1]-1,a[2])).getUTCDay()]+' '+a[2]+' '+MON[a[1]-1];}
function days(a,b){return Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);}
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Rosters',sub:'<p class="sub">Find your game. Open the roster on a tablet, or download the PDF to print.</p>',right:H.stats!==H.season?'<span class="samp">Stand-in: '+H.stats+' rosters</span>':''});

var now=H.today(),all=H.fixtures.filter(function(g){return g.date>=now;}),started=H.fixtures.some(function(g){return g.date<now;}),d0=all.length?all[0].date:'';
/* games between the same two clubs, no more than three days apart, share one card and one roster */
function sets(list){var o=[],last={};list.forEach(function(g){var k=g.home&&g.away?g.home+g.away:g.id,s=last[k];if(s&&days(s[s.length-1].date,g.date)<=3)s.push(g);else{s=last[k]=[g];o.push(s);}});return o;}
function acts(h,a){return '<a class="btn sl" href="'+H.gameRoster(h,a)+'">Open roster</a><a class="btn sl quiet" href="'+H.root+H.rosterPdf(h,a)+'" download>Download PDF</a>';}
function side(c,label){return '<div class="row">'+(c?H.tile(c):'<span class="tile" style="--c:#39414D"></span>')+'<b>'+esc(c?c.name:label||'To be decided')+'</b></div>';}
function card(s){var g=s[0],h=H.by[g.home],a=H.by[g.away];
  return '<article class="gm ros"><div class="meta"><b>'+g.league+'</b><span>'+(g.part==='regular'?(s.length>1?s.length+' games':'1 game'):esc(g.stage))+'</span></div><ul class="legs">'+s.map(function(x){return '<li><b>'+long(x.date)+'</b><span>'+(x.time?esc(x.time):'Time TBA')+(x.venue?', '+esc(x.venue):'')+'</span></li>';}).join('')+'</ul>'+side(h,g.homeLabel)+side(a,g.awayLabel)+'<div class="acts">'+(h&&a?acts(h,a):'<p class="note">The roster comes when both clubs are known.</p>')+'</div></article>';}
var soon=sets(all).filter(function(s){return days(d0,s[0].date)<=10;});
var quiet=Object.keys(H.leagues).filter(function(k){return !soon.some(function(s){return s[0].league===k;});}).map(function(k){var n=all.filter(function(g){return g.league===k;})[0];return n?(H.fixtures.some(function(g){return g.league===k&&g.date<now;})?'The next '+k+' game is on ':'The '+k+' season starts on ')+long(n.date)+'.':'';}).filter(Boolean);
var club=H.clubs.filter(function(c){return !c.dev&&H.team(c.code).length;});
$('main').innerHTML='<section><div class="sh"><h2>Next games</h2><p>'+(!d0?'There are no more games on the '+H.season+' schedule.':started?'From '+long(d0)+'.':'The '+H.season+' season opens on '+long(d0)+'.')+(quiet.length?' '+quiet.join(' '):'')+'</p></div>'+(soon.length?'<div class="games ros-g">'+soon.map(card).join('')+'</div>':'')+'</section>'+
 '<section><div class="sh"><h2>One club</h2></div><div class="ros-c">'+club.map(function(c){return '<div class="ros-club">'+H.tile(c)+'<b>'+esc(c.name)+'</b><a href="'+H.page(c.slug+'/roster')+'">Roster</a><a href="'+H.root+H.rosterPdf(c)+'" download aria-label="'+esc(c.name)+' PDF">PDF</a></div>';}).join('')+'</div></section>'+
 '<section><div class="sh"><h2>Every game</h2></div><form class="fl" id="f"><label class="grow">Club<select name="team">'+T.clubOpts(H.qs.get('club')||'')+'</select></label></form><p class="count" id="n" role="status"></p><div id="t"></div></section>';
var f=$('f');
function draw(){var t=f.team.value,lg=H.leagues[t.toUpperCase()],c=H.by[t],l=all.filter(function(g){return !t||(lg?g.league===lg.code:g.home===c.code||g.away===c.code);});
  $('n').textContent=l.length+(l.length===1?' game':' games')+' to come';
  $('t').innerHTML=l.length?'<div class="tw"><table><thead><tr><th class="l">Date</th><th class="l">Home</th><th class="l">Away</th><th class="l hide-s">Time</th><th class="l hide-s">Rink</th><th></th><th></th></tr></thead><tbody>'+l.map(function(g){var h=H.by[g.home],a=H.by[g.away];
    return '<tr><td class="l nw">'+H.date(g.date)+'</td><td class="l"><b>'+T.side(g,'home')+'</b></td><td class="l"><b>'+T.side(g,'away')+'</b></td><td class="l hide-s nw">'+T.time(g)+'</td><td class="l hide-s">'+esc(g.venue||'To be decided')+'</td><td class="nw">'+(h&&a?'<a href="'+H.gameRoster(h,a)+'">Roster</a>':'')+'</td><td class="nw">'+(h&&a?'<a href="'+H.root+H.rosterPdf(h,a)+'" download>PDF</a>':'')+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="note">This club has no more games on the schedule.</p>';
  T.setUrl(H.page('rosters'),{club:t});}
f.addEventListener('input',draw);f.addEventListener('submit',function(e){e.preventDefault();});draw();
$('foot').innerHTML='<span>'+esc((window.HK_PLAYERS||{}).basis||'')+'</span><span><a href="'+H.page('')+'">Broadcast assets portal</a></span>';
})();
