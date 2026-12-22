/* two pages: /broadcast/games/ (results) and /broadcast/schedule/ */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);},Q=H.qs;
var sched=document.body.dataset.for==='schedule',games=!sched;
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:(games?H.stats:H.season)+' season',title:games?'Games':'Schedule',
  sub:'<p class="sub">'+(games?'Every league game, with goals, penalties, shots and stat lines.':'NZIHL and NZWIHL. As the leagues had it on '+H.date((window.HK_FIXTURES||{}).checked||H.today(),true)+'.')+'</p>',right:games?H.sampleTag:''});
var tabs='<nav class="tabs" aria-label="Games"><a class="sl" href="'+H.page('schedule')+'"'+(sched?' aria-current="page"':'')+'>'+H.season+' schedule</a><a class="sl" href="'+H.page('games')+'"'+(games?' aria-current="page"':'')+'>'+H.stats+' games</a></nav>';
$('foot').innerHTML='<span>'+(games?'Source: the NZIHL and NZWIHL statistics archive.':'Source: nzihl.com and nzwihl.com.')+'</span><span>'+(games?'Figures through '+H.date(H.S.through,true):'')+'</span>';

if(games){
  var all=(window.HK_GAMES||{games:[]}).games.slice().reverse();
  /* form: the last five league games of each club, playoffs included */
  var form=H.clubs.filter(function(c){return !c.dev;}).map(function(c){var g=all.filter(function(x){return x.part!=='exhibition'&&(x.home===c.code||x.away===c.code);}),r=g.map(function(x){return T.outcome(x,c.code);}),w=/W/.test(r[0]),n=0;while(n<r.length&&/W/.test(r[n])===w)n++;
    return '<tr><td class="l">'+T.clubCell(c)+'</td><td><b>'+(w?'Won ':'Lost ')+n+'</b></td><td style="white-space:nowrap">'+r.slice(0,5).reverse().map(function(x){return '<span class="wl'+(/W/.test(x)?' w':'')+'">'+x+'</span>';}).join(' ')+'</td></tr>';});
  $('main').innerHTML=tabs+'<section style="padding-top:26px"><form class="fl" id="f"><label class="grow">Club<select name="team">'+T.clubOpts(Q.get('club')||'')+'</select></label><label class="grow">Type<select name="part">'+T.opt('','All games',Q.get('type')||'')+Object.keys(H.PART).map(function(k){return T.opt(k,H.PART[k],Q.get('type')||'');}).join('')+'</select></label></form><p class="count" id="n" role="status"></p><div id="t"></div></section><section><div class="sh"><h2>Form at the end of '+H.stats+'</h2><p>The last five league games, oldest first. Regular season and playoffs together.</p></div><div class="tw"><table><thead><tr><th class="l">Club</th><th>Run</th><th>Last five</th></tr></thead><tbody>'+form.join('')+'</tbody></table></div></section>';
  var f=$('f'),draw=function(){var t=f.team.value,p=f.part.value,lg=H.leagues[t.toUpperCase()],c=H.by[t];
    var l=all.filter(function(g){return (!p||g.part===p)&&(!t||(lg?g.league===lg.code:g.home===c.code||g.away===c.code));});
    $('n').textContent=l.length+(l.length===1?' game':' games');$('t').innerHTML=l.length?T.games(l):'<p class="note">No games match. Change the club or the type.</p>';T.setUrl(H.page('games'),{club:t,type:p});};
  f.addEventListener('input',draw);f.addEventListener('submit',function(e){e.preventDefault();});draw();return;
}

if(sched){
  $('main').innerHTML=tabs+'<section style="padding-top:26px"><form class="fl" id="f"><label class="grow">Club<select name="team">'+T.clubOpts(Q.get('club')||'')+'</select></label></form><p class="count" id="n" role="status"></p><div id="t"></div></section>';
  var fs=$('f'),ds=function(){var t=fs.team.value,lg=H.leagues[t.toUpperCase()],c=H.by[t],l=H.fixtures.filter(function(g){return !t||(lg?g.league===lg.code:g.home===c.code||g.away===c.code);});
    $('n').textContent=l.length+(l.length===1?' game':' games');$('t').innerHTML=l.length?T.schedule(l):'<p class="note">No games on the schedule for this club.</p>';T.setUrl(H.page('schedule'),{club:t});};
  fs.addEventListener('input',ds);fs.addEventListener('submit',function(e){e.preventDefault();});ds();return;
}
})();
