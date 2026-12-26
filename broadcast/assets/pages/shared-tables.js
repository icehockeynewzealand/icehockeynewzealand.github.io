/* Parts that more than one page draws: sets of games, standings, results, roster. Loaded by the page scripts through HK.T */
(function(){
'use strict';
var H=window.HK,esc=H.esc,T={};
T.clubCell=function(c){return '<a class="club-cell" href="'+H.page(c.slug)+'">'+H.tile(c)+'<span><span class="hide-s">'+esc(c.name)+'</span><span class="show-s">'+c.code+'</span></span></a>';};
/* the standings as a table: only for a phone, in place of the graphic (see figure in site.js) */
T.standings=function(lg){
  var r=(H.S.standings||{})[lg.code]||[];
  return '<div class="tw"><table><thead><tr><th></th><th class="l">Club</th><th>GP</th><th>W</th><th>OTW</th><th>OTL</th><th>L</th><th>PTS</th></tr></thead><tbody>'+r.map(function(x,i){return '<tr'+(i===lg.spots?' class="cutline"':'')+'><td class="no">'+(i+1)+'</td><td class="l">'+T.clubCell(H.by[x.team])+'</td><td>'+x.gp+'</td><td>'+x.w+'</td><td>'+x.otw+'</td><td>'+x.otl+'</td><td>'+x.l+'</td><td class="b">'+x.pts+'</td></tr>';}).join('')+'</tbody></table></div>';
};
T.outcome=function(g,code){var us=g.home===code?g.homeGoals:g.awayGoals,them=g.home===code?g.awayGoals:g.homeGoals;return us>them?(g.end==='REG'?'W':g.end==='OT'?'OTW':'SOW'):(g.end==='REG'?'L':g.end==='OT'?'OTL':'SOL');};

/* the box with the outcome, in the colours of 2026: win, overtime or shootout win, overtime or shootout loss, loss */
T.wl=function(r){return '<span class="wl '+(r.length===1?r:'ot'+r.slice(-1)).toLowerCase()+'">'+r+'</span>';};

/* ---- sets: the games of the same two clubs in one weekend share a row. Home club first ---- */
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var utc=function(d){return Date.parse(d+'T00:00:00Z');},gap=function(a,b){return Math.abs(Math.round((utc(b)-utc(a))/864e5));},dm=function(d){return +d.slice(8)+' '+MON[+d.slice(5,7)-1];};
T.stage=function(g){return g.stage.replace(/,? game \d.*/,'');};
T.sets=function(list){
  var o=[],last={};
  list.forEach(function(g){var k=g.home&&g.away?g.home+g.away+g.part:g.homeLabel+g.awayLabel+T.stage(g),s=last[k];if(s&&gap(s[s.length-1].date,g.date)<=3)s.push(g);else{s=last[k]=[g];o.push(s);}});
  o.forEach(function(s){s.sort(function(a,b){return a.date<b.date?-1:1;});});return o;
};
/* Fri 14, Sat 15 May. Three or more: Fri 21 to Sun 23 Aug */
T.days=function(s){
  var a=s.map(function(g){return g.date;}),n=a.length,short=function(d,next){return next.slice(0,7)===d.slice(0,7)?H.date(d).replace(/ \w+$/,''):H.date(d);};
  return n===1?H.date(a[0]):n===2?short(a[0],a[1])+', '+H.date(a[1]):short(a[0],a[n-1])+' to '+H.date(a[n-1]);
};
/* the rink, and the start time where there is one. If the games are not in the same rink, one line for each */
T.where=function(s){
  var v=s[0].venue,day=function(g){return H.date(g.date).slice(0,3);};
  return s.every(function(g){return g.venue===v&&g.time===s[0].time;})?'<small>'+esc(v||'Rink to be decided')+(s[0].time?', '+esc(s[0].time):'')+'</small>':s.map(function(g){return '<small>'+day(g)+(g.time?' '+esc(g.time):'')+', '+esc(g.venue||'rink to be decided')+'</small>';}).join('');
};
/* one block for each game. It opens the roster for that game; with pdf there is a second one under it for the file */
T.dates=function(s,pdf){
  return '<span class="ds">'+s.map(function(g){
    var d=H.date(g.date),in1='<small>'+d.slice(0,3)+'</small><b>'+d.slice(4)+'</b>',u=H.sheet(g),nm=u?H.by[g.home].nick+' v '+H.by[g.away].nick+', '+d:'';
    if(!u)return '<span class="d">'+in1+'</span>';
    var a='<a class="d" href="'+u+'" aria-label="Roster, '+esc(nm)+'" title="Roster, '+d+'">'+in1+'</a>';
    return pdf?'<span class="dg">'+a+'<a class="pdf" href="'+H.sheetPdf(g)+'" download="'+esc(nm.replace(/\u00a0/g,' ')+' roster')+'.pdf" aria-label="PDF, '+esc(nm)+'">PDF</a></span>':a;
  }).join('')+'</span>';
};
T.plate=function(c){return c?H.tile(c):'<span class="tile" style="--c:#39414D"></span>';};
/* before the clubs are known, a playoff row says which one it is: Semifinal 1, and under it 1st place v 4th place */
T.setRow=function(s,pdf){
  var g=s[0],h=H.by[g.home],a=H.by[g.away],low=function(t){return t.charAt(0).toLowerCase()+t.slice(1);};
  return '<div class="sr"><span class="m">'+T.plate(h)+T.plate(a)+'<span class="t">'+(h&&a?'<b>'+esc(h.nick)+' <i>v</i> '+esc(a.nick)+'</b>':'<b>'+esc(T.stage(g))+'</b><small>'+esc(g.homeLabel)+' v '+esc(low(g.awayLabel))+'</small>')+T.where(s)+'</span></span>'+T.dates(s,pdf)+'</div>';
};
/* the same for one club: its opponent, then the dates, or the results once they are in */
T.clubSet=function(s,code){
  var g=s[0],home=g.home===code,o=H.by[home?g.away:g.home],done=g.homeGoals!=null,t='<b><i>'+(home?'v':'at')+'</i> '+esc(o.nick)+'</b>';
  if(!done)return '<div class="sr"><span class="m">'+H.tile(o)+'<span class="t">'+t+T.where(s)+'</span></span>'+T.dates(s)+'</div>';
  return '<div class="sr"><span class="m">'+H.tile(o)+'<span class="t">'+t+'<small>'+T.days(s)+(g.part==='playoffs'?', '+esc(T.stage(g)):g.part==='exhibition'?', exhibition':'')+'</small></span></span><span class="rs">'+s.map(function(x){
    var r=T.outcome(x,code),b=T.wl(r)+'<span class="sco">'+(home?x.homeGoals+'-'+x.awayGoals:x.awayGoals+'-'+x.homeGoals)+'</span>';
    return x.part==='exhibition'?'<span class="rz">'+b+'</span>':'<a class="rz" href="'+H.page('game','id='+x.id)+'" aria-label="Box score, '+H.date(x.date)+', '+r+'">'+b+'</a>';}).join('')+'</span></div>';
};
/* playoffs: one row for each series, newest first. The score has the home club first */
T.series=function(list){return '<div class="srs">'+T.sets(list).map(function(s){
  var g=s[0],h=H.by[g.home],a=H.by[g.away];
  return '<div class="sr"><span class="m">'+H.tile(h)+H.tile(a)+'<span class="t"><b>'+esc(h.nick)+' <i>v</i> '+esc(a.nick)+'</b><small>'+esc(T.stage(g))+', '+T.days(s)+'</small></span></span><span class="rs">'+s.map(function(x){return '<a class="rz sc" href="'+H.page('game','id='+x.id)+'" aria-label="Box score, '+H.date(x.date)+'">'+x.homeGoals+'-'+x.awayGoals+'</a>';}).join('')+'</span></div>';}).join('')+'</div>';};
/* a schedule: one line for each weekend, Friday to Thursday */
T.weekends=function(list,pdf){
  var w=[];T.sets(list).forEach(function(s){var d=new Date(utc(s[0].date)),k=+d-((d.getUTCDay()+2)%7)*864e5,x=w.filter(function(y){return y.k===k;})[0];if(!x)w.push(x={k:k,s:[]});x.s.push(s);});
  return w.map(function(x){
    var g=[].concat.apply([],x.s),d=g.map(function(y){return y.date;}).sort(),a=d[0],b=d[d.length-1],po={};
    g.forEach(function(y){if(y.part==='playoffs')po[/^Semi/.test(y.stage)?'Semifinals':T.stage(y)]=1;});po=Object.keys(po);
    return '<div class="wk"><div><b class="w">'+(a===b?dm(a):a.slice(0,7)===b.slice(0,7)?+a.slice(8)+' to '+dm(b):dm(a)+' to '+dm(b))+'</b> <span class="c">'+(po.length?po.join(', '):g.length+(g.length===1?' game':' games'))+'</span></div><div class="srs c2">'+x.s.map(function(s){return T.setRow(s,pdf);}).join('')+'</div></div>';}).join('');
};
/* the dates of the next weekend with games */
T.next=function(list,days){var now=H.today(),n=list.filter(function(g){return g.date>=now;}),d=n.length?n[0].date:'';return {first:d,all:n,sets:T.sets(n.filter(function(g){return gap(d,g.date)<=days;}))};};

/* any list of games that were played */
T.games=function(list){
  return '<div class="tw"><table><thead><tr><th class="l">Date</th><th class="l">Home</th><th>Score</th><th class="l">Away</th><th class="l hide-s">Type</th><th class="l hide-s">Rink</th><th></th></tr></thead><tbody>'+list.map(function(g){var a=H.by[g.away],h=H.by[g.home],aw=g.awayGoals>g.homeGoals;
    var nm=function(c,win){var t='<span class="hide-s">'+esc(c.name)+'</span><span class="show-s">'+c.code+'</span>';return win?'<b style="font-weight:800">'+t+'</b>':'<span class="note" style="font-size:inherit">'+t+'</span>';};
    return '<tr><td class="l nw">'+H.date(g.date)+'</td><td class="l">'+nm(h,!aw)+'</td><td class="nw"><b>'+g.homeGoals+'-'+g.awayGoals+'</b>'+(g.end!=='REG'?' '+g.end:'')+'</td><td class="l">'+nm(a,aw)+'</td><td class="l hide-s">'+esc(g.stage)+'</td><td class="l hide-s">'+esc(g.venue||'')+'</td><td class="nw">'+(g.part==='exhibition'?'':'<a class="box" href="'+H.page('game','id='+g.id)+'">Box<span class="hide-s">&nbsp;score</span></a>')+'</td></tr>';}).join('')+'</tbody></table></div>';
};

/* ---- players ---- */
/* The player on I3, the headshot background in the style guide, with the head over the top edge, as on Team leaders. A player with no photo shows the crest */
T.face=function(p,c){var f=(p.images||{}).banner;return '<span class="face'+(f?'':' none')+'"'+(f?'':' style="--c:'+c.tile+'"')+'><i class="sl"></i>'+(f?'<b><img src="'+H.pwRoot+f.file+'" alt="" loading="lazy"></b>':'<img class="crest" src="'+H.crest(c)+'" alt="" loading="lazy">')+'</span>';};
T.say=function(p){return p.say?'<small class="say">'+esc(p.say).split(' ').map(function(w){return '<span class="sw">'+w+'</span>';}).join(' ')+(p.say_note?' ('+esc(p.say_note)+')':'')+'</small>':'';};
T.num=function(r){return r.number==null?999:+r.number;};
T.squad=function(code){var a=[],g=[],s=[];H.team(code).forEach(function(p){p.roles.forEach(function(r){if(r.team!==code)return;if(r.role==='player')(r.position==='G'?g:a).push({p:p,r:r});else s.push({p:p,r:r});});});var f=function(x,y){return T.num(x.r)-T.num(y.r)||x.p.last.localeCompare(y.p.last);};a.sort(f);g.sort(f);
  var k=function(z){var t=(z.r.title||'zz').toLowerCase();return z.r.role!=='coach'?9:/head/.test(t)&&!/assist/.test(t)?0:/assist/.test(t)?1:2;};s.sort(function(x,y){return k(x)-k(y)||x.p.last.localeCompare(y.p.last);});return{skaters:a,goalies:g,staff:s};};
T.title=function(r){return r.role==='announcer'?'Play-by-play announcer':r.title||'Coach';};
T.pageLink=function(p){return H.pw('','player='+p.slug);};
/* the key for the age column */
T.ageKey='* is a player under 18. A blank age is not known yet.';

/* ---- filters ---- */
T.opt=function(v,t,cur){return '<option value="'+v+'"'+(cur===v?' selected':'')+'>'+esc(t)+'</option>';};
T.clubOpts=function(cur,apart){return (apart?'':T.opt('','All clubs',cur))+['NZIHL','NZWIHL'].map(function(l){return '<optgroup label="'+l+'">'+T.opt(l.toLowerCase(),'All '+l,cur)+H.clubs.filter(function(c){return c.lg===l;}).map(function(c){return T.opt(c.slug,c.name,cur);}).join('')+'</optgroup>';}).join('');};
/* does a game (or a stat line) belong to the chosen club or league? */
T.hit=function(v,g){var lg=H.leagues[(v||'').toUpperCase()],c=H.by[v];return !v||(lg?(g.league||H.by[g.team].lg)===lg.code:g.team?g.team===c.code:g.home===c.code||g.away===c.code);};
/* put the filters in the address, so it can be copied */
T.setUrl=function(base,o){var u=new URLSearchParams();Object.keys(o).forEach(function(k){if(o[k])u.set(k,o[k]);});var q=u.toString();try{history.replaceState(null,'',base+(q?'?'+q:''));}catch(e){}};
/* the bar of tabs over the schedule, the games and the stats */
T.tabs=function(cur){return '<nav class="tabs" aria-label="Games and stats">'+[['schedule',H.season+' schedule'],['games',H.stats+' games'],['stats',H.stats+' stats']].map(function(t){return '<a class="sl" href="'+H.page(t[0])+'"'+(t[0]===cur?' aria-current="page"':'')+'>'+t[1]+'</a>';}).join('')+'</nav>';};
H.T=T;
})();
