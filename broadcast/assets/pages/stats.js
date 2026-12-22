/* Stats: every player with a stat line, to sort and filter. The league graphics show only the leaders. The two leagues are never in one list. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);},Q=H.qs,S=H.S,SHOW=30;
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:H.stats+' season',title:'Stats',sub:'<p class="sub">Every player with a stat line in the NZIHL and NZWIHL.</p>',right:H.sampleTag});
$('foot').innerHTML='<span>Source: the NZIHL and NZWIHL statistics archive.</span><span>Games through '+H.date(S.through,true)+'</span>';
/* columns: heading, value to sort, text to show, lower is better */
var pct=function(g){return g.sa?g.sv/g.sa:-1;},avg=function(g){return g.secs?g.ga*3600/g.secs:1e9;},n=function(k){return function(x){return x[k];};};
var COL={
 skaters:{gp:['GP',n('gp')],g:['G',n('g')],a:['A',n('a')],pts:['PTS',function(x){return x.g+x.a;}],pim:['PIM',n('pim')]},
 goalies:{gp:['GP',n('gp')],w:['W',n('w')],l:['L',n('l')],so:['SO',n('so')],sv:['Saves',n('sv')],gaa:['GAA',avg,H.gaa,1],svp:['SV%',pct,H.sv]}
};
var FIRST={skaters:'pts',goalies:'svp'},sort=Q.get('sort'),all=false,sel=function(name,lab,o,cur){return '<label>'+lab+'<select name="'+name+'">'+o.map(function(x){return T.opt(x[0],x[1],cur||'');}).join('')+'</select></label>';};
$('main').innerHTML=T.tabs('stats')+'<section style="padding-top:26px"><form class="fl" id="f"><label class="grow">Name<input type="search" name="q" autocomplete="off" value="'+esc(Q.get('q')||'')+'"></label><label class="grow">Club<select name="team">'+T.clubOpts(Q.get('club')||'nzihl',true)+'</select></label>'+sel('show','Show',[['','Skaters'],['goalies','Goalies']],Q.get('show'))+sel('part','Games',[['','Regular season'],['playoffs','Playoffs']],Q.get('part'))+'</form><p class="count" id="n" role="status"></p><div id="t"></div></section>';
var f=$('f'),plain=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();};
function draw(){
  var kind=f.show.value||'skaters',part=f.part.value||'regular',v=f.team.value,q=plain(f.q.value.trim()),C=COL[kind];if(!C[sort])sort=FIRST[kind];
  var c=C[sort],down=c[3]?1:-1,text=function(k,x){return C[k][2]?C[k][2](x):C[k][1](x);};
  /* a goalie with one or two games would lead the averages, so those lists have the same minimum as the league graphic */
  var min=kind==='goalies'&&part==='regular'&&(sort==='gaa'||sort==='svp')&&!q;
  var l=S[kind].filter(function(x){return x.part===part&&T.hit(v,x);});
  l.sort(function(a,b){return (c[1](a)-c[1](b))*down||(kind==='skaters'?(b.g+b.a)-(a.g+a.a)||b.g-a.g||a.gp-b.gp:pct(b)-pct(a))||H.person[a.p].last.localeCompare(H.person[b.p].last);});
  if(min)l=l.filter(function(x){return x.gp>=H.leagues[H.by[x.team].lg].minGP;});
  /* a tie is a tie only when the second figure is the same too: goals after points, GAA after save percentage */
  var tie=function(x){return text(sort,x)+(sort==='pts'?'|'+x.g:sort==='svp'?'|'+H.gaa(x):'');};
  var rank=l.map(function(x){return l.findIndex(function(y){return tie(y)===tie(x);})+1;}),rows=l.map(function(x,i){return [x,rank[i]];}).filter(function(r){return !q||plain(H.person[r[0].p].name).indexOf(q)>=0;});
  var few=!all&&!q&&rows.length>SHOW+5?rows.slice(0,SHOW):rows;
  $('n').textContent=rows.length+(kind==='goalies'?(rows.length===1?' goalie':' goalies'):(rows.length===1?' skater':' skaters'))+'. '+H.stats+' '+H.PART[part].toLowerCase()+(min?'. At least '+(H.leagues[v.toUpperCase()]||H.leagues[H.by[v].lg]).minGP+' games':'')+'. Press a heading to sort.';
  $('t').innerHTML=rows.length?'<div class="tw"><table class="st"><thead><tr><th></th><th class="hide-s"></th><th class="l">Player</th>'+(kind==='skaters'?'<th class="hide-s">Pos</th>':'')+Object.keys(C).map(function(k){return '<th class="so'+(/^(pim|l|so|sv)$/.test(k)&&k!==sort?' hide-s':'')+'"'+(k===sort?' aria-sort="'+(C[k][3]?'ascending':'descending')+'"':'')+'><button type="button" data-sort="'+k+'">'+C[k][0]+'</button></th>';}).join('')+'</tr></thead><tbody>'+few.map(function(r,i){
    var x=r[0],p=H.person[x.p],t=H.by[x.team],ro=H.role(p,x.team)||{};
    return '<tr><td class="no">'+(i&&few[i-1][1]===r[1]?'':r[1])+'</td><td class="hide-s fc">'+T.face(p,t,ro.number)+'</td><td class="l nm"><a href="'+T.pageLink(p)+'">'+esc(p.name)+'</a><small><span class="hide-s">'+esc(t.name)+'</span><span class="show-s">'+t.code+'</span></small></td>'+(kind==='skaters'?'<td class="hide-s">'+esc(ro.position||'')+'</td>':'')+Object.keys(C).map(function(k){return '<td class="'+(k===sort?'b':/^(pim|l|so|sv)$/.test(k)?'hide-s':'')+'">'+text(k,x)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>'+(few.length<rows.length?'<div class="acts" style="margin-top:12px"><button class="btn sl" type="button" id="all">Show all '+rows.length+'</button></div>':''):'<p class="note">Nobody matches. Change the name or the filters.</p>';
  T.setUrl(H.page('stats'),{q:f.q.value.trim(),club:v==='nzihl'?'':v,show:f.show.value,part:f.part.value,sort:sort===FIRST[kind]?'':sort});
}
f.addEventListener('input',function(){all=false;draw();});f.addEventListener('submit',function(e){e.preventDefault();});
$('t').addEventListener('click',function(e){var b=e.target.closest('[data-sort]');if(b){sort=b.dataset.sort;draw();$('t').querySelector('[data-sort="'+sort+'"]').focus();}if(e.target.closest('#all')){all=true;draw();}});
draw();
})();
