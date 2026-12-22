/* Roster sheet, made for A4. Three kinds of page:
   one game     /broadcast/rosters/stampede-v-admirals-1/   data-game. Without the number: data-home and data-away, and it shows the next of those games
   one club     /broadcast/red-devils/roster/               data-for
   any two      /broadcast/roster/?home=&away= */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,Q=H.qs,m=document.getElementById('main'),d=document.body,top=document.getElementById('mast');
d.classList.add('sheet-page');
var now=H.today(),pair=d.dataset.home?H.fixtures.filter(function(g){return g.sheet&&H.by[g.home].slug===d.dataset.home&&H.by[g.away].slug===d.dataset.away;}):[];
var game=d.dataset.game?H.fixtures.filter(function(g){return g.id===d.dataset.game;})[0]:pair.filter(function(g){return g.date>=now;})[0]||pair[pair.length-1];
var one=H.by[d.dataset.for||''],h=game?H.by[game.home]:H.by[Q.get('home')||''],a=game?H.by[game.away]:H.by[Q.get('away')||''],cl=one?[one]:h&&a?[h,a]:[];
var has=cl.length&&cl.every(function(c){return H.team(c.code).length;}),tag=H.stats!==H.season?'<span class="samp">Stand-in: '+H.stats+' rosters</span>':'',print='<button class="btn sl quiet" type="button" id="p">Print</button>';

/* the header: the club, or the two clubs of the game */
if(game){
  /* the other games of the same weekend are one press away */
  var set=T.sets(H.fixtures.filter(function(g){return g.home===game.home&&g.away===game.away;})).filter(function(s){return s.indexOf(game)>=0;})[0];
  top.innerHTML=H.gameMast({home:h,away:a,tab:game.league,meta:H.date(game.date,true)+(game.time?', '+game.time:'')+(game.venue?', '+game.venue:''),
    kit:'<div class="acts"><a class="btn sl" href="'+H.sheetPdf(game)+'" download="'+esc((h.nick+' v '+a.nick+', '+H.date(game.date)+' roster').replace(/\u00a0/g,' '))+'.pdf">Download PDF</a>'+print+H.btn('All rosters',H.page('rosters'),'quiet')+'</div>'+(set.length>1?'<div class="acts">'+set.map(function(g){return H.btn(H.date(g.date),H.sheet(g),'quiet',g===game?' aria-current="page"':'');}).join('')+'</div>':'')});
}else if(cl.length===2)top.innerHTML=H.gameMast({home:h,away:a,tab:'Roster',meta:'Home club first. Choose any two clubs under this.',kit:'<div class="acts">'+print+H.btn('All rosters',H.page('rosters'),'quiet')+'</div>'});
else if(one)top.innerHTML=H.mast({club:one,tab:'Roster',title:one.name,right:tag,kit:has?'<div class="acts"><a class="btn sl" href="'+H.clubPdf(one)+'" download>Download PDF</a>'+print+H.btn('Club page',H.page(one.slug),'quiet')+H.btn('All rosters',H.page('rosters'),'quiet')+'</div>':''});
else top.innerHTML=H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Roster sheet',sub:'<p class="sub">One club, or any two clubs, on one page.</p>',right:tag});

var o=function(cur){return '<option value="">Choose a club</option>'+H.clubs.filter(function(c){return H.team(c.code).length;}).map(function(c){return '<option value="'+c.slug+'"'+(cur===c?' selected':'')+'>'+esc(c.name)+'</option>';}).join('');};
var bar=game?'':'<form class="wrap fl no-print" id="f" style="padding-top:22px"><label class="grow">Home, or one club<select name="h">'+o(cl[0])+'</select></label><label class="grow">Away<select name="a">'+o(cl[1])+'</select></label></form>';
function table(c){
  var s=T.squad(c.code),L=function(p){return H.line(H.S.skaters,p.slug,c.code,'regular');},G=function(p){return H.line(H.S.goalies,p.slug,c.code,'regular');};
  var pts=s.skaters.map(function(x){var l=L(x.p);return l?l.g+l.a:0;}).sort(function(x,y){return y-x;}),third=Math.max(1,pts[2]||1);
  var name=function(p,all){return '<b>'+esc(p.last.toUpperCase())+'</b> '+esc(p.first)+(p.say?'<i>'+esc(p.say)+(p.say_note?' ('+esc(p.say_note)+')':'')+'</i>':'');};
  var row=function(x){var l=L(x.p),t=l?l.g+l.a:0;return '<tr'+(l&&t>=third?' class="top"':'')+'><td class="n">'+esc(x.r.number)+'</td><td class="p">'+esc(x.r.position)+'</td><td class="w">'+name(x.p)+'</td><td>'+(x.p.age==null?'':x.p.age)+'</td><td>'+l.gp+'</td><td>'+l.g+'</td><td>'+l.a+'</td><td><b>'+t+'</b></td></tr>';};
  var on=s.skaters.filter(function(x){return L(x.p);}),off=s.skaters.filter(function(x){return !L(x.p);}),gon=s.goalies;
  var staff=s.staff.filter(function(x){return x.r.role==='coach';});
  return '<section class="sh1" style="--c:'+c.bar+';--t:'+c.tile+'"><header><span class="cr slr"><img src="'+H.crest(c)+'" alt=""></span><h2>'+esc(c.name)+'</h2></header>'+
   (staff.length?'<p class="st">'+staff.map(function(x){return '<b>'+esc(x.p.name)+'</b> '+esc(x.r.title);}).join(', ')+'</p>':'')+
   '<table><thead><tr><th>No</th><th></th><th class="w">Goalies</th><th>Age</th><th>GP</th><th>W-L</th><th>GAA</th><th>SV%</th></tr></thead><tbody>'+gon.map(function(x){var g=G(x.p);return '<tr><td class="n">'+esc(x.r.number)+'</td><td class="p">G</td><td class="w">'+name(x.p)+'</td><td>'+(x.p.age==null?'':x.p.age)+'</td>'+(g?'<td>'+g.gp+'</td><td>'+g.w+'-'+g.l+'</td><td>'+H.gaa(g)+'</td><td>'+H.sv(g)+'</td>':'<td>0</td><td></td><td></td><td></td>')+'</tr>';}).join('')+'</tbody></table>'+
   '<table><thead><tr><th>No</th><th></th><th class="w">Skaters</th><th>Age</th><th>GP</th><th>G</th><th>A</th><th>PTS</th></tr></thead><tbody>'+on.map(row).join('')+(off.length?'<tr class="off"><td colspan="8" class="w">No '+H.stats+' regular season games</td></tr>'+off.map(function(x){return '<tr class="dim"><td class="n">'+esc(x.r.number)+'</td><td class="p">'+esc(x.r.position)+'</td><td class="w">'+name(x.p)+'</td><td>'+(x.p.age==null?'':x.p.age)+'</td><td></td><td></td><td></td><td></td></tr>';}).join(''):'')+'</tbody></table></section>';
}
var names=cl.map(function(c){return c.name;}).join(' v ');
if(names)document.title=names+(game?', '+H.date(game.date,true):'')+', roster';
m.innerHTML=bar+(has?'<div class="sheet'+(cl.length===2?' pair':'')+'">'+(game?'<p class="wh"><b>'+H.date(game.date,true)+'</b>'+(game.time?', '+esc(game.time):'')+(game.venue?', '+esc(game.venue):'')+'</p>':'')+'<div class="cols">'+cl.map(table).join('')+'</div><footer><span>'+esc(names)+'</span><span>'+(H.stats!==H.season?'Rosters and figures: '+H.stats+'. Regular season only.':'Figures: '+H.stats+' regular season'+(H.S.through?', through '+H.date(H.S.through):'')+'.')+' Yellow: top three in points. * under 18.</span></footer></div>':'<div class="wrap"><p class="note">'+(one?'There is no roster for this club yet.':'Choose one club, or a home and an away club.')+'</p></div>');
/* measure at A4 size, and make the type smaller until it fits one page */
function fit(){
  var sh=m.querySelector('.sheet');if(!sh)return;
  var t=sh.cloneNode(true);t.classList.add('test');d.appendChild(t);
  var mm=t.offsetWidth/210,k=1;t.style.setProperty('--k',k);
  while(t.offsetHeight>294*mm&&k>.7){k=Math.round((k-.01)*100)/100;t.style.setProperty('--k',k);}
  t.remove();sh.style.setProperty('--k',k);sh.setAttribute('data-k',k);
}
(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);
var f=document.getElementById('f');
if(f)f.addEventListener('change',function(){var x=f.h.value,y=f.a.value;if(!x&&y){x=y;y='';}location.href=y&&y!==x?H.page('roster','home='+x+'&away='+y):x?H.page(x+'/roster'):H.page('roster');});
if(f)f.addEventListener('submit',function(e){e.preventDefault();});
var p=document.getElementById('p');if(p)p.addEventListener('click',function(){window.print();});
})();
