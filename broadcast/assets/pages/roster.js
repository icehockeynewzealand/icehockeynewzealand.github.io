/* Roster sheet, made for A4: one club (/broadcast/<club>/roster/), a game (/broadcast/rosters/<home>-v-<away>/), or any two clubs (/broadcast/roster/?home=&away=). */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,Q=H.qs,m=document.getElementById('main'),d=document.body;
d.classList.add('sheet-page');
var one=H.by[d.dataset.for||''],fixed=!!d.dataset.home,a=H.by[d.dataset.away||Q.get('away')||''],h=H.by[d.dataset.home||Q.get('home')||''],cl=one?[one]:a&&h?[h,a]:[];
var o=function(cur){return '<option value="">Choose a club</option>'+H.clubs.filter(function(c){return H.team(c.code).length;}).map(function(c){return '<option value="'+c.slug+'"'+(cur===c?' selected':'')+'>'+esc(c.name)+'</option>';}).join('');};
var bar='<form class="wrap fl no-print" id="f" style="padding-top:22px"><label class="grow">Home, or one club<select name="h">'+o(cl[0])+'</select></label><label class="grow">Away<select name="a">'+o(cl[1])+'</select></label><button class="btn sl" type="button" id="p" style="--h:44px"'+(cl.length?'':' disabled')+'>Print or save as PDF</button></form>';
var pdf=cl.length?cl.length===1?(H.team(cl[0].code).length?H.rosterPdf(cl[0]):''):cl[0].lg===cl[1].lg?H.rosterPdf(cl[0],cl[1]):'':'';
var get=pdf?'<a class="btn sl" style="--h:44px" href="'+H.root+pdf+'" download>Download PDF</a>':'';
/* a game from the Rosters page: no menus, only the way back, the PDF and print */
if(fixed)bar='<nav class="wrap ros-bar no-print" aria-label="Roster"><a class="btn sl quiet" style="--h:44px" href="'+H.page('rosters')+'">All rosters</a>'+get+'<button class="btn sl quiet" type="button" id="p" style="--h:44px">Print</button></nav>';
else if(get)bar=bar.replace('</form>',get+'</form>');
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
document.title=cl.length?(cl.length===2?cl[0].name+' v '+cl[1].name:cl[0].name)+', roster sheet':'Roster sheet';
m.innerHTML=bar+(cl.length?'<div class="sheet'+(cl.length===2?' pair':'')+'"><div class="cols">'+cl.map(table).join('')+'</div><footer><span>'+(cl.length===2?esc(cl[0].name)+' v '+esc(cl[1].name):esc(cl[0].name))+'</span><span>'+(H.stats!==H.season?'Rosters and figures: '+H.stats+'. Regular season only.':'Figures: '+H.stats+' regular season.')+' Yellow marks the top three in points.</span></footer></div>':'<div class="wrap"><p class="note">Choose one club, or a home and an away club for a game.</p></div>');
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
document.getElementById('p').addEventListener('click',function(){window.print();});
})();
