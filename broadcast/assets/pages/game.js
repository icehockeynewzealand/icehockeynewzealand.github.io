(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
var id=H.qs.get('id'),g=(window.HK_GAMES||{games:[]}).games.filter(function(x){return x.id===id;})[0],b=((window.HK_BOX||{}).games||{})[id];
if(!g||!b){$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:'Box score',title:'Game not found'});$('main').innerHTML='<section><p class="note">There is no box score at this address. Choose a game from the list.</p><p style="margin-top:16px">'+H.btn('Open the games',H.page('games'))+'</p></section>';return;}
var a=H.by[g.away],h=H.by[g.home],l=H.leagues[g.league],nm=function(s){return s&&H.person[s]?H.person[s].name:'';};
document.title=h.name+' v '+a.name+', '+H.date(g.date,true);
var aw=g.awayGoals>g.homeGoals;
var P=['1','2','3','OT','SO'],per={};b.goals.forEach(function(x){per[x[1]]=1;});if(g.end==='OT')per.OT=1;
/* a two-game series that is level after game 2 gets an extra period. The game itself still ends in regulation. */
var series=g.end==='REG'&&!!per.OT;P=['1','2','3'].concat(g.end==='OT'||series?['OT']:[],g.end==='SO'?['OT','SO']:[]);
var cell=function(code,p){if(p==='SO')return (code===g.home)===(!aw)?1:0;return b.goals.filter(function(x){return x[0]===code&&(x[1]===p||(p==='OT'&&!/^[123]$/.test(x[1])&&x[1]!=='SO'));}).length;};
var tot={};tot[g.away]=g.awayGoals;tot[g.home]=g.homeGoals;
var STR={PP:'Power play',SH:'Short-handed',PS:'Penalty shot'};
var lines='<div class="tw"><table><thead><tr><th class="l">Goals by period</th>'+P.map(function(p){return '<th>'+(p==='OT'&&series?'Extra':p)+'</th>';}).join('')+'<th>Total</th><th>Shots</th><th class="hide-s">PP goals</th><th class="hide-s">PIM</th></tr></thead><tbody>'+[h,a].map(function(c){return '<tr><td class="l">'+T.clubCell(c)+'</td>'+P.map(function(p){return '<td>'+cell(c.code,p)+'</td>';}).join('')+'<td class="b">'+tot[c.code]+'</td><td>'+(b.shots[c.code]==null?'':b.shots[c.code])+'</td><td class="hide-s">'+(b.pp[c.code]==null?'':b.pp[c.code])+'</td><td class="hide-s">'+(b.pim[c.code]==null?'':b.pim[c.code])+'</td></tr>';}).join('')+'</tbody></table></div>';
var name=function(p){return /^\d$/.test(p)?['','First','Second','Third'][+p]+' period':p==='SO'?'Shootout':series?'Extra period':'Overtime';};
var run={};run[g.away]=0;run[g.home]=0;var last='';
var goals=b.goals.map(function(x){run[x[0]]++;var o='';if(x[1]!==last){last=x[1];o='<tr><th class="l" colspan="4">'+name(x[1])+'</th></tr>';}
  var as=[nm(x[4]),nm(x[5])].filter(Boolean),tags=[STR[x[6]],x[7]?'Empty net':''].filter(Boolean).join(', ');
  return o+'<tr><td>'+esc(x[2])+'</td><td><b>'+x[0]+'</b></td><td class="l nm">'+esc(nm(x[3])||'Not recorded')+'<small>'+(as.length?esc(as.join(', ')):'No assist')+(tags?'. '+tags:'')+'</small></td><td style="white-space:nowrap"><b>'+run[g.home]+'-'+run[g.away]+'</b></td></tr>';}).join('');
if(g.end==='SO')goals+='<tr><th class="l" colspan="4">Shootout</th></tr><tr><td></td><td><b>'+(aw?g.away:g.home)+'</b></td><td class="l nm">'+esc((aw?a:h).name)+' won the shootout</td><td><b>'+g.homeGoals+'-'+g.awayGoals+'</b></td></tr>';
last='';var pens=b.penalties.map(function(x){var o='';if(x[1]!==last){last=x[1];o='<tr><th class="l" colspan="4">'+name(x[1])+'</th></tr>';}
  return o+'<tr><td>'+esc(x[2])+'</td><td><b>'+x[0]+'</b></td><td class="l nm">'+esc(nm(x[3])||(x[4]==='bench'?'Bench':'Team'))+'<small>'+esc(x[5]||'')+'</small></td><td>'+(x[7]?'Penalty shot':(x[6]==null?'':x[6]+' min'))+'</td></tr>';}).join('');
var skt=function(c){return '<div><h3 class="sub3" style="margin-top:0">'+esc(c.name)+'</h3><div class="tw"><table><thead><tr><th>No</th><th class="l">Skaters</th><th>Pos</th><th>G</th><th>A</th><th>PTS</th><th>PIM</th></tr></thead><tbody>'+b.skaters[c.code].map(function(x){return '<tr><td class="no">'+(x[1]==null?'':x[1])+'</td><td class="l nm">'+(x[0]?'<a href="'+H.pw('','player='+x[0])+'">'+esc(nm(x[0]))+'</a>':'')+'</td><td>'+esc(x[2])+'</td><td>'+x[3]+'</td><td>'+x[4]+'</td><td><b>'+(x[3]+x[4])+'</b></td><td>'+x[5]+'</td></tr>';}).join('')+'</tbody></table></div><div class="tw" style="margin-top:12px"><table><thead><tr><th>No</th><th class="l">Goalies</th><th>Mins</th><th>Shots</th><th>Saves</th><th>GA</th><th></th></tr></thead><tbody>'+b.goalies[c.code].map(function(x){return '<tr><td class="no">'+(x[1]==null?'':x[1])+'</td><td class="l nm">'+(x[0]?'<a href="'+H.pw('','player='+x[0])+'">'+esc(nm(x[0]))+'</a>':'')+'</td><td>'+Math.floor(x[2]/60)+':'+('0'+x[2]%60).slice(-2)+'</td><td>'+x[3]+'</td><td>'+x[4]+'</td><td>'+x[5]+'</td><td>'+(x[6]?'<b>'+esc(x[6])+'</b>':'')+'</td></tr>';}).join('')+'</tbody></table></div></div>';};
$('mast').innerHTML=H.gameMast({home:h,away:a,tab:g.stage,meta:g.league+', '+H.date(g.date,true)+(g.venue?', '+g.venue:''),score:[g.homeGoals,g.awayGoals]});
$('main').innerHTML=(series?'<p class="note" style="text-align:center;margin-top:10px">The two-game series was level after three periods. The goal in the extra period decided the series.</p>':'')+(g.end!=='REG'?'<p class="note" style="text-align:center;margin-top:10px">'+(g.end==='OT'?'Decided in overtime':'Decided in a shootout')+'</p>':'')+
 '<section style="padding-top:28px">'+lines+'</section><section><div class="two"><div><div class="sh"><h2>Goals</h2></div><div class="tw"><table><tbody>'+(goals||'<tr><td class="l">No goals</td></tr>')+'</tbody></table></div></div><div><div class="sh"><h2>Penalties</h2></div><div class="tw"><table><tbody>'+(pens||'<tr><td class="l">No penalties</td></tr>')+'</tbody></table></div></div></div></section><section><div class="sh"><h2>Stat lines</h2></div><div class="two">'+skt(h)+skt(a)+'</div></section>';
$('foot').innerHTML='<span>Source: the NZIHL and NZWIHL statistics archive.</span>';
})();
