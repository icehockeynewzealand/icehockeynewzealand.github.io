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
  sub:'<p class="sub">'+(st?ORD[i+1]+' in the '+H.stats+' regular season: <span class="nw">'+st.w+'-'+st.otw+'-'+st.otl+'-'+st.l+',</span> '+st.pts+'\u00a0points':'Development team. Exhibition games only.')+(c.rink?' · <span class="nw">'+esc(c.rink)+'</span>':'')+'</p>',right:c.dev?'':H.sampleTag,
  kit:'<div class="acts">'+(has?'<a class="btn sl" href="'+H.clubPdf(c)+'" download>Roster PDF</a>'+H.btn('Roster on screen',H.page(c.slug+'/roster'),'quiet')+H.btn('Player photos',H.pw(c.slug),'quiet'):'')+'<a class="btn sl quiet" href="'+H.root+crest+'" download><span>Team Logo PNG'+H.mark('still')+'</span></a><a class="btn sl quiet" href="'+H.root+'packs/crest-loops/'+c.slug+'.zip" download><span>DVD Screensaver'+H.mark('motion')+'</span></a></div><div class="chips">'+chips+'</div>'});

/* graphics, schedule, results. Both lists run from the first game of the season to the last */
var gs=(window.HK_GAMES||{games:[]}).games.filter(function(g){return g.home===c.code||g.away===c.code;}),fx=H.fixtures.filter(function(g){return g.home===c.code||g.away===c.code;});
var part=function(id,t,sets,two){return sets.length?'<div id="'+id+'"><div class="sh"><h2>'+t+'</h2></div><div class="srs'+(two?' c2 down" style="--n:'+Math.ceil(sets.length/2):'')+'">'+sets.map(function(s){return T.clubSet(s,c.code);}).join('')+'</div></div>':'';};
var sched=part('schedule',H.season+' schedule',T.sets(fx)),results=function(two){return part('results',H.stats+' results',T.sets(gs),two);};
var figs=st?'<div id="graphics"><div class="sh"><h2>Graphics</h2></div><div class="figs'+(c.relief?' two':'')+'">'+H.figure('standings',lg.key,'Standings')+(c.relief?H.figure('team-leaders',c.slug,'Team leaders'):'')+'</div></div>':'';
/* two equal halves all the way down, in line with the roster. A club with one graphic has the schedule next to it, and its results in two columns */
var half=function(a,b){return '<div class="duo half">'+a+b+'</div>';};
var out='<section class="first" id="games">'+(!st?results(true):c.relief?figs+half(sched,results()):half(figs,sched)+results(true))+'</section>';

/* roster, in two columns of about the same height */
var nil='<span class="nil">\u2013</span>',L=function(p){return H.line(H.S.skaters,p.slug,c.code,'regular');},G=function(p){return H.line(H.S.goalies,p.slug,c.code,'regular');},age=function(p){return p.age==null?nil:p.age;};
var cells=function(a){return a.map(function(x,i){return '<td'+(i===a.length-1?' class="b"':i===1&&a.length===4&&/-/.test(x)?' class="nw"':'')+'>'+x+'</td>';}).join('');};
var who=function(x){return '<td class="no">'+(x.r.number==null||x.r.number===''?nil:esc(x.r.number))+'</td><td class="hide-s fc">'+T.face(x.p,c)+'</td><td class="l nm"><a href="'+T.pageLink(x.p)+'">'+esc(x.p.name)+'</a>'+T.say(x.p)+'</td>';};
var goalie=function(x){var g=G(x.p);return '<tr>'+who(x)+'<td>'+age(x.p)+'</td>'+cells(g?[g.gp,g.w+'-'+g.l,H.gaa(g),H.sv(g)]:[0,nil,nil,nil])+'</tr>';};
var skater=function(x){var s=L(x.p);return '<tr>'+who(x)+'<td>'+esc(x.r.position)+'</td><td>'+age(x.p)+'</td>'+cells(s?[s.gp,s.g,s.a,s.g+s.a]:[0,nil,nil,nil])+'</tr>';};
/* the widths are set here, so the columns stand in line from one table to the next */
var table=function(k,head,body){return '<div class="tw '+k+'"><table><thead><tr><th class="no">No</th><th class="hide-s fc"></th>'+head+'</tr></thead><tbody>'+body.join('')+'</tbody></table></div>';};
var staff=function(l){return '<div class="tw st2"><table><thead><tr><th class="l">Staff</th><th></th></tr></thead><tbody>'+l.map(function(x){return '<tr><td class="l nm">'+esc(x.p.name)+T.say(x.p)+'</td><td class="rl">'+esc(T.title(x.r))+'</td></tr>';}).join('')+'</tbody></table></div>';};
if(!has)out+='<section id="roster"><div class="sh"><h2>Roster</h2></div><p class="note">There is no roster for this club yet.</p></section>';
else{
  var n=sq.skaters.length,cut=Math.max(1,Math.min(n,Math.ceil((n+sq.staff.length*1.05-(sq.goalies.length+1)*1.05)/2))),sh='<th class="l">Skaters</th><th class="ps">Pos</th><th class="ag">Age</th><th>GP</th><th>G</th><th>A</th><th class="z">PTS</th>',photos=sq.goalies.concat(sq.skaters).filter(function(x){return x.p.photos.length;}).length;
  out+='<section id="roster"><div class="sh"><h2>Roster</h2><p>'+(n+sq.goalies.length)+' players'+(photos?', '+photos+' with a photo':'')+'. Figures: '+H.stats+' regular season.'+(H.stats!==H.season?' The '+H.season+' rosters are not out yet, so clubs'+(photos?', numbers and photos':' and numbers')+' are from '+H.stats+'.':'')+'</p></div><div class="r2"><div>'+
    table('gl','<th class="l">Goalies</th><th class="ag">Age</th><th>GP</th><th class="w">W-L</th><th class="w">GAA</th><th class="z">SV%</th>',sq.goalies.map(goalie))+table('sk',sh,sq.skaters.slice(0,cut).map(skater))+'</div><div>'+table('sk more',sh,sq.skaters.slice(cut).map(skater))+
    (sq.staff.length?staff(sq.staff):'')+'</div></div><p class="note key">* Under 18. '+nil+' No figure yet.</p></section>';
}
$('main').innerHTML=out;
$('foot').innerHTML='<span>'+esc(c.name)+'</span><span>Results through '+H.date(H.S.through,true)+'</span>';
if(location.hash){var t=$(location.hash.slice(1));if(t)t.scrollIntoView();}
})();
