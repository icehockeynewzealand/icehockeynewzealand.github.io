/* Tables that more than one page draws: standings, results, roster. Loaded by the page scripts through HK.T */
(function(){
'use strict';
var H=window.HK,esc=H.esc,T={};
T.clubCell=function(c){return '<a class="club-cell" href="'+H.page(c.slug)+'">'+H.tile(c)+'<span><span class="hide-s">'+esc(c.name)+'</span><span class="show-s">'+c.code+'</span></span></a>';};
T.standings=function(lg,mark){
  var r=(H.S.standings||{})[lg.code]||[];
  return '<div class="tw"><table><thead><tr><th></th><th class="l">Club</th><th>GP</th><th>W</th><th>OTW</th><th>OTL</th><th>L</th><th class="hide-s">GF</th><th class="hide-s">GA</th><th>PTS</th></tr></thead><tbody>'+r.map(function(x,i){return '<tr'+(i===lg.spots?' class="cutline"':'')+'><td class="no">'+(i+1)+'</td><td class="l">'+T.clubCell(H.by[x.team])+'</td><td>'+x.gp+'</td><td>'+x.w+'</td><td>'+x.otw+'</td><td>'+x.otl+'</td><td>'+x.l+'</td><td class="hide-s">'+x.gf+'</td><td class="hide-s">'+x.ga+'</td><td class="b">'+x.pts+'</td></tr>';}).join('')+'</tbody></table></div>';
};
T.outcome=function(g,code){var us=g.home===code?g.homeGoals:g.awayGoals,them=g.home===code?g.awayGoals:g.homeGoals;return us>them?(g.end==='REG'?'W':g.end==='OT'?'OTW':'SOW'):(g.end==='REG'?'L':g.end==='OT'?'OTL':'SOL');};
T.boxLink=function(g){return g.part==='exhibition'?'':'<a href="'+H.page('game','id='+g.id)+'">Box score</a>';};
/* one club's games */
T.clubGames=function(list,code){
  return '<div class="tw scroll cg"><table><thead><tr><th class="l">Date</th><th class="l">Opponent</th><th>Result</th><th class="l hide-s">Type</th><th></th></tr></thead><tbody>'+list.map(function(g){var home=g.home===code,o=H.by[home?g.away:g.home],r=T.outcome(g,code);
    return '<tr><td class="l nw">'+H.date(g.date)+'</td><td class="l"><span class="note">'+(home?'v':'at')+'</span> <b class="hide-s">'+esc(o.name)+'</b><b class="show-s">'+esc(o.nick)+'</b></td><td style="white-space:nowrap"><span class="wl'+(/W/.test(r)?' w':'')+'">'+r+'</span> <b>'+(home?g.homeGoals+'-'+g.awayGoals:g.awayGoals+'-'+g.homeGoals)+'</b></td><td class="l hide-s nw">'+esc(g.stage)+'</td><td style="white-space:nowrap">'+T.boxLink(g)+'</td></tr>';}).join('')+'</tbody></table></div>';
};
/* the schedule: one club's (code) or a whole league's */
T.side=function(g,k){var c=H.by[g[k]];return c?'<span class="hide-s">'+esc(c.name)+'</span><span class="show-s">'+c.code+'</span>':'<span class="note" style="font-size:inherit">'+esc(g[k+'Label']||'To be decided')+'</span>';};
T.time=function(g){return g.time?esc(g.time):'TBA';};
T.sheet=function(g){return g.home&&g.away?'<a href="'+H.page('roster','home='+H.by[g.home].slug+'&away='+H.by[g.away].slug)+'" title="Roster sheet for this game">Roster</a>':'';};
T.clubSchedule=function(list,code){
  return '<div class="tw scroll cg"><table><thead><tr><th class="l">Date</th><th class="l">Opponent</th><th class="l">Time</th><th class="l hide-s">Rink</th><th></th></tr></thead><tbody>'+list.map(function(g){var home=g.home===code,o=H.by[home?g.away:g.home];
    return '<tr><td class="l nw">'+H.date(g.date)+'</td><td class="l"><span class="note">'+(home?'v':'at')+'</span> <b class="hide-s">'+esc(o.name)+'</b><b class="show-s">'+esc(o.nick)+'</b></td><td class="l nw">'+T.time(g)+'</td><td class="l hide-s">'+esc(g.venue)+'</td><td class="nw">'+T.sheet(g)+'</td></tr>';}).join('')+'</tbody></table></div>';
};
T.schedule=function(list){
  return '<div class="tw"><table><thead><tr><th class="l">Date</th><th class="l">Home</th><th class="l">Away</th><th class="l">Time</th><th class="l hide-s">Rink</th><th class="l hide-s">Type</th><th class="hide-s"></th></tr></thead><tbody>'+list.map(function(g){
    return '<tr><td class="l nw">'+H.date(g.date)+'</td><td class="l"><b>'+T.side(g,'home')+'</b></td><td class="l"><b>'+T.side(g,'away')+'</b></td><td class="l nw">'+T.time(g)+'</td><td class="l hide-s">'+esc(g.venue||'To be decided')+'</td><td class="l hide-s nw">'+esc(g.stage)+'</td><td class="nw hide-s">'+T.sheet(g)+'</td></tr>';}).join('')+'</tbody></table></div>';
};
/* any list of games */
T.games=function(list){
  return '<div class="tw"><table><thead><tr><th class="l">Date</th><th class="l">Home</th><th>Score</th><th class="l">Away</th><th class="l hide-s">Type</th><th class="l hide-s">Rink</th><th></th></tr></thead><tbody>'+list.map(function(g){var a=H.by[g.away],h=H.by[g.home],aw=g.awayGoals>g.homeGoals;
    var nm=function(c,win){var t='<span class="hide-s">'+esc(c.name)+'</span><span class="show-s">'+c.code+'</span>';return win?'<b style="font-weight:800">'+t+'</b>':'<span class="note" style="font-size:inherit">'+t+'</span>';};
    return '<tr><td class="l" style="white-space:nowrap">'+H.date(g.date)+'</td><td class="l">'+nm(h,!aw)+'</td><td style="white-space:nowrap"><b>'+g.homeGoals+'-'+g.awayGoals+'</b>'+(g.end!=='REG'?' '+g.end:'')+'</td><td class="l">'+nm(a,aw)+'</td><td class="l hide-s">'+esc(g.stage)+'</td><td class="l hide-s">'+esc(g.venue||'')+'</td><td style="white-space:nowrap">'+T.boxLink(g)+'</td></tr>';}).join('')+'</tbody></table></div>';
};
/* a short list of games, two lines each */
T.clubless=function(list){return '<div class="kv">'+list.map(function(g){var a=H.by[g.away],h=H.by[g.home],aw=g.awayGoals>g.homeGoals,b=function(c,w){return w?'<b>'+esc(c.nick)+'</b>':esc(c.nick);};return '<div><span><b style="color:var(--fg)">'+esc(g.stage)+'</b>, '+H.date(g.date)+'</span><span style="color:var(--fg)">'+b(h,!aw)+' '+g.homeGoals+', '+b(a,aw)+' '+g.awayGoals+(g.end!=='REG'?' ('+g.end+')':'')+' &nbsp; '+T.boxLink(g)+'</span></div>';}).join('')+'</div>';};
T.face=function(p,c,no){var u=H.photo(p.slug);return '<span class="face sl" style="--c:'+c.panel+'">'+(u?'<img src="'+u+'" alt="" loading="lazy">':(no?'#'+no:''))+'</span>';};
T.say=function(p){return p.say?'<small class="say">'+esc(p.say)+(p.say_note?' ('+esc(p.say_note)+')':'')+'</small>':'';};
T.num=function(r){return r.number==null?999:+r.number;};
T.squad=function(code){var a=[],g=[],s=[];H.team(code).forEach(function(p){p.roles.forEach(function(r){if(r.team!==code)return;if(r.role==='player')(r.position==='G'?g:a).push({p:p,r:r});else s.push({p:p,r:r});});});var f=function(x,y){return T.num(x.r)-T.num(y.r)||x.p.last.localeCompare(y.p.last);};a.sort(f);g.sort(f);
  var o=['head','assistant'];s.sort(function(x,y){var k=function(z){var t=(z.r.title||'zz').toLowerCase();return z.r.role!=='coach'?9:/head/.test(t)&&!/assist/.test(t)?0:/assist/.test(t)?1:2;};return k(x)-k(y)||x.p.last.localeCompare(y.p.last);});return{skaters:a,goalies:g,staff:s};};
T.title=function(r){return r.role==='announcer'?'Play-by-play announcer':r.title||'Coach';};
T.pageLink=function(p){return H.pw('','player='+p.slug);};
/* filters */
T.opt=function(v,t,cur){return '<option value="'+v+'"'+(cur===v?' selected':'')+'>'+esc(t)+'</option>';};
T.clubOpts=function(cur){return T.opt('','All clubs',cur)+['NZIHL','NZWIHL'].map(function(l){return '<optgroup label="'+l+'">'+T.opt(l.toLowerCase(),'All '+l,cur)+H.clubs.filter(function(c){return c.lg===l;}).map(function(c){return T.opt(c.slug,c.name,cur);}).join('')+'</optgroup>';}).join('');};
/* put the filters in the address, so it can be copied */
T.setUrl=function(base,o){var u=new URLSearchParams();Object.keys(o).forEach(function(k){if(o[k])u.set(k,o[k]);});var q=u.toString();try{history.replaceState(null,'',base+(q?'?'+q:''));}catch(e){}};
H.T=T;
})();
