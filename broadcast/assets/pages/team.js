/* A club page: files and colours at the top, then graphics, schedule, results and roster. All in the club's colour. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
var c=H.by[document.body.dataset.for],lg=H.leagues[c.lg],rows=(H.S.standings||{})[c.lg]||[],i=rows.findIndex(function(r){return r.team===c.code;}),st=rows[i],sq=T.squad(c.code),has=sq.skaters.length+sq.goalies.length>0;
document.body.style.setProperty('--half',c.panel);

/* header and files */
var ORD=['','1st','2nd','3rd','4th','5th','6th'],crest='assets/crests/full/'+c.slug+'.png',seen={};
var chips=c.cols.filter(function(x){return seen[x[1]]?false:(seen[x[1]]=1);}).map(function(x){return '<button class="chip slr" type="button" style="--c:'+x[1]+'" data-hex="'+x[1]+'" title="'+x[0]+'. Click to copy"><i></i><b>'+x[1]+'</b></button>';}).join('');
$('mast').innerHTML=H.mast({club:c,tab:c.lg+' · '+c.code,title:c.name,
  sub:'<p class="sub">'+(st?ORD[i+1]+' in the '+H.stats+' regular season: <span class="nw">'+st.w+'-'+st.otw+'-'+st.otl+'-'+st.l+',</span> '+st.pts+'\u00a0points':'Development team. Exhibition games only.')+(c.rink?' · '+esc(c.rink):'')+'</p>',right:c.dev?'':H.sampleTag,
  kit:'<div class="acts">'+(has?'<a class="btn sl" href="'+H.clubPdf(c)+'" download>Roster PDF</a>'+H.btn('Roster on screen',H.page(c.slug+'/roster'),'quiet')+H.btn('Player photos',H.pw(c.slug),'quiet'):'')+'<a class="btn sl quiet" href="'+H.root+crest+'" download><span>Crest'+H.mark('still')+'</span></a>'+H.cbtn('Crest link',H.abs(crest),'Crest link copied',null,'still')+'<a class="btn sl quiet" href="'+H.root+'packs/crest-loops/'+c.slug+'.zip" download><span>Crest loops'+H.mark('motion')+'</span></a></div><div class="chips">'+chips+'</div>'});

/* graphics, schedule, results */
var gs=(window.HK_GAMES||{games:[]}).games.filter(function(g){return g.home===c.code||g.away===c.code;}).slice().reverse(),fx=H.fixtures.filter(function(g){return g.home===c.code||g.away===c.code;});
var part=function(id,t,sets){return sets.length?'<div id="'+id+'"><div class="sh"><h2>'+t+'</h2></div><div class="srs">'+sets.map(function(s){return T.clubSet(s,c.code);}).join('')+'</div></div>':'';};
var sched=part('schedule',H.season+' schedule',T.sets(fx)),results=part('results',H.stats+' results',T.sets(gs));
var figs=st?'<div id="graphics"><div class="sh"><h2>Graphics</h2></div><div class="figs">'+H.figure('standings',lg.key,'Standings')+(c.relief?H.figure('team-leaders',c.slug,'Team leaders'):'')+'</div></div>':'';
var col=function(x){return '<div class="stack">'+x+'</div>';};
var out='<section class="first" id="games">'+(!st?results:'<div class="duo wide">'+(c.relief?col(figs)+col(sched+results):col(figs+results)+col(sched))+'</div>')+'</section>';

/* roster, in two columns of about the same height */
var L=function(p){return H.line(H.S.skaters,p.slug,c.code,'regular');},G=function(p){return H.line(H.S.goalies,p.slug,c.code,'regular');},age=function(p){return p.age==null?'':p.age;};
var who=function(x){return '<td class="no">'+esc(x.r.number)+'</td><td class="hide-s fc">'+T.face(x.p,c,x.r.number)+'</td><td class="l nm"><a href="'+T.pageLink(x.p)+'">'+esc(x.p.name)+'</a>'+T.say(x.p)+'</td>';};
var goalie=function(x){var g=G(x.p);return '<tr>'+who(x)+'<td>'+age(x.p)+'</td>'+(g?'<td>'+g.gp+'</td><td class="nw">'+g.w+'-'+g.l+'</td><td>'+H.gaa(g)+'</td><td class="b">'+H.sv(g)+'</td>':'<td>0</td><td></td><td></td><td></td>')+'</tr>';};
var skater=function(x){var s=L(x.p);return '<tr>'+who(x)+'<td>'+esc(x.r.position)+'</td><td>'+age(x.p)+'</td>'+(s?'<td>'+s.gp+'</td><td>'+s.g+'</td><td>'+s.a+'</td><td class="b">'+(s.g+s.a)+'</td>':'<td>0</td><td></td><td></td><td></td>')+'</tr>';};
var table=function(head,body){return '<div class="tw"><table><thead><tr><th>No</th><th class="hide-s"></th>'+head+'</tr></thead><tbody>'+body.join('')+'</tbody></table></div>';};
if(!has)out+='<section id="roster"><div class="sh"><h2>Roster</h2></div><p class="note">There is no roster for this club yet.</p></section>';
else{
  var n=sq.skaters.length,cut=Math.max(1,Math.min(n,Math.ceil((n+sq.staff.length*1.05-(sq.goalies.length+1)*1.05)/2))),sh='<th class="l">Skaters</th><th>Pos</th><th>Age</th><th>GP</th><th>G</th><th>A</th><th>PTS</th>',photos=sq.goalies.concat(sq.skaters).filter(function(x){return x.p.photos.length;}).length;
  out+='<section id="roster"><div class="sh"><h2>Roster</h2><p>'+(n+sq.goalies.length)+' players, '+photos+' with a photo. '+(H.stats!==H.season?'Clubs, numbers and photos are from '+H.stats+' until the '+H.season+' rosters are out. ':'')+'Figures: '+H.stats+' regular season. '+T.ageKey+'</p></div><div class="r2"><div>'+
    table('<th class="l">Goalies</th><th>Age</th><th>GP</th><th>W-L</th><th>GAA</th><th>SV%</th>',sq.goalies.map(goalie))+table(sh,sq.skaters.slice(0,cut).map(skater))+'</div><div>'+table(sh,sq.skaters.slice(cut).map(skater))+
    (sq.staff.length?'<div class="kv">'+sq.staff.map(function(x){return '<div><span style="color:inherit"><b>'+esc(x.p.name)+'</b>'+T.say(x.p)+'</span><span>'+esc(T.title(x.r))+'</span></div>';}).join('')+'</div>':'')+'</div></div></section>';
}
$('main').innerHTML=out;
$('foot').innerHTML='<span>'+esc(c.name)+'</span><span>Results through '+H.date(H.S.through,true)+'</span>';
if(location.hash){var t=$(location.hash.slice(1));if(t)t.scrollIntoView();}
})();
