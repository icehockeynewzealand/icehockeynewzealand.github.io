/* Two pages: /broadcast/games/ (results) and /broadcast/schedule/ */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);},Q=H.qs,sched=document.body.dataset.for==='schedule';
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:(sched?H.season:H.stats)+' season',title:sched?'Schedule':'Games',
  sub:'<p class="sub">'+(sched?'NZIHL and NZWIHL. As the leagues had it on '+H.date((window.HK_FIXTURES||{}).checked||H.today(),true)+'.':'Every league game, with goals, penalties, shots and stat lines.')+'</p>',right:sched?'':H.sampleTag});
$('foot').innerHTML=sched?'<span>Source: nzihl.com and nzwihl.com.</span>':'<span>Source: the NZIHL and NZWIHL statistics archive.</span><span>Results through '+H.date(H.S.through,true)+'</span>';
var form=function(more){return '<form class="fl" id="f"><label class="grow">Club<select name="team">'+T.clubOpts(Q.get('club')||'')+'</select></label>'+(more||'')+'</form><p class="count" id="n" role="status"></p><div id="t"></div>';},count=function(l){return l.length+(l.length===1?' game':' games');};
var f,run=function(draw){f=$('f');f.addEventListener('input',draw);f.addEventListener('submit',function(e){e.preventDefault();});draw();};

if(sched){
  $('main').innerHTML=T.tabs('schedule')+'<section style="padding-top:26px">'+form()+'</section>';
  var some=H.fixtures.some(function(g){return g.time;}),none=H.fixtures.some(function(g){return !g.time;});
  run(function(){var v=f.team.value,l=H.fixtures.filter(function(g){return T.hit(v,g);});
    $('n').textContent=count(l)+'. Home club first. Press a date for the roster of that game.'+(none?' Start times are not out yet'+(some?', except where one shows.':'.'):'');
    $('t').innerHTML=l.length?T.weekends(l):'<p class="note">No games on the schedule for this club.</p>';T.setUrl(H.page('schedule'),{club:v});});
  return;
}
var all=(window.HK_GAMES||{games:[]}).games.slice().reverse();
/* form: the last five league games of each club, playoffs included */
var rows=H.clubs.filter(function(c){return !c.dev;}).map(function(c){var r=all.filter(function(x){return x.part!=='exhibition'&&(x.home===c.code||x.away===c.code);}).map(function(x){return T.outcome(x,c.code);}),w=/W/.test(r[0]),n=0;while(n<r.length&&/W/.test(r[n])===w)n++;
  return '<tr><td class="l">'+T.clubCell(c)+'</td><td><b>'+(w?'Won ':'Lost ')+n+'</b></td><td class="nw">'+r.slice(0,5).reverse().map(function(x){return '<span class="wl'+(/W/.test(x)?' w':'')+'">'+x+'</span>';}).join(' ')+'</td></tr>';});
$('main').innerHTML=T.tabs('games')+'<section style="padding-top:26px">'+form('<label class="grow">Type<select name="part">'+T.opt('','All games',Q.get('type')||'')+Object.keys(H.PART).map(function(k){return T.opt(k,H.PART[k],Q.get('type')||'');}).join('')+'</select></label>')+'</section><section id="form"><div class="sh"><h2>Form at the end of '+H.stats+'</h2><p>The last five league games, oldest first. Regular season and playoffs together.</p></div><div class="tw"><table><thead><tr><th class="l">Club</th><th>Run</th><th>Last five</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div></section>';
run(function(){var v=f.team.value,p=f.part.value,l=all.filter(function(g){return (!p||g.part===p)&&T.hit(v,g);});
  $('n').textContent=count(l)+'. Home club first.';$('t').innerHTML=l.length?T.games(l):'<p class="note">No games match. Change the club or the type.</p>';T.setUrl(H.page('games'),{club:v,type:p});});
})();
