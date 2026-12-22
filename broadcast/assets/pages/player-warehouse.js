/* The Player Warehouse: /pw27/, and one address for each club, such as /pw27/red-devils/ */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);},Q=H.qs;
var start=document.body.dataset.for||'',plain=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();};
var players=function(c){return H.team(c.code).filter(function(p){return H.role(p,c.code);});},some=function(l){return l.filter(function(p){return p.photos.length;}).length;},bar=function(c,inner){return '<div class="club-h slr" style="--bar:'+c.bar+';--half:'+c.panel+'">'+H.tile(c)+inner+'</div>';};
/* the header is the club's when one club is chosen */
function head(c){var l=c?players(c):0;
  $('mast').innerHTML=c?H.mast({club:c,tab:'Player Warehouse',title:c.name,sub:'<p class="sub">'+(l.length?l.length+' players, '+some(l)+' with a photo':'There is no roster for this club yet')+'</p>',right:H.sampleTag,kit:'<div class="acts">'+H.btn('Club page',H.page(c.slug),'')+(l.length?H.btn('Roster on screen',H.page(c.slug+'/roster'),'quiet'):'')+H.btn('All clubs',H.pw(''),'quiet')+'</div>'}):
    H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Player Warehouse',sub:'<p class="sub">'+H.people.length+' people, '+some(H.people)+' with a photo.</p>',right:H.sampleTag});}
$('foot').innerHTML='<span>'+esc((window.HK_PLAYERS||{}).basis||'')+'</span><span>Figures through '+H.date(H.S.through,true)+'</span>';

/* players */
$('main').innerHTML='<section style="padding-top:30px"><form class="fl" id="f"><label class="grow">Name or number<input type="search" name="q" autocomplete="off" value="'+esc(Q.get('q')||'')+'"></label><label class="grow">Club<select name="team">'+T.clubOpts(start)+'</select></label><label>Role<select name="role">'+[['','Everyone'],['F','Forwards'],['D','Defence'],['G','Goalies'],['coach','Coaches']].concat(H.announcers?[['announcer','Announcers']]:[]).map(function(x){return T.opt(x[0],x[1],Q.get('role')||'');}).join('')+'</select></label><label>Photo<select name="photo">'+[['','Any'],['yes','Has a photo'],['no','No photo yet']].map(function(x){return T.opt(x[0],x[1],Q.get('photo')||'');}).join('')+'</select></label></form><p class="count" id="n" role="status"></p><div id="t"></div></section>';
function statLine(p,code){var r=H.role(p,code);if(!r)return'';
  var g=r.position==='G'?H.line(H.S.goalies,p.slug,code,'regular'):null;if(g)return g.w+'-'+g.l+', '+H.gaa(g)+' GAA, '+H.sv(g);
  if(r.position==='G')return'';
  var s=H.line(H.S.skaters,p.slug,code,'regular');return s?s.gp+' GP, '+s.g+' G, '+s.a+' A, '+(s.g+s.a)+' PTS':'';}
function pic(p,c,no,big){var h=p.images&&p.images.headshot,u=h?H.pwRoot+h.file:H.photo(p.slug);return '<span class="'+(big?'big':'pic')+' slr" style="--c:'+(u?'#2B323C':no?c.panel:c.tile)+'">'+(u?'<img src="'+u+'" alt="'+(big?'Photo of '+esc(p.name):'')+'" loading="lazy" decoding="async">':no?'#'+no:'<img class="crest" src="'+H.crest(c)+'" alt="">')+'</span>';}
function what(r){return r.role==='player'?[r.number?'#'+r.number:'',H.POS[r.position]||'Player'].filter(Boolean).join(' '):T.title(r);}
function card(p,r,c){var ln=r.role==='player'?statLine(p,c.code):'';
  return '<button class="pc" type="button" data-p="'+esc(p.slug)+'">'+pic(p,c,r.role==='player'?r.number:null)+'<span class="tx"><b>'+esc(p.name)+'</b><span class="m">'+esc(what(r))+(p.age!=null?', age '+p.age:'')+'</span>'+(ln?'<span class="s">'+ln+'</span>':'')+'</span></button>';}
var f=$('f'),shown;
function draw(){
  var q=plain(f.q.value.trim()),t=f.team.value,ro=f.role.value,ph=f.photo.value,lg=H.leagues[t.toUpperCase()],one=lg?null:H.by[t],n={},out='';
  if(shown!==(one||null)){shown=one||null;head(shown);}
  H.clubs.filter(function(c){return !t||(lg?c.lg===lg.code:c===one);}).forEach(function(c){
    var s=T.squad(c.code),l=s.goalies.concat(s.skaters),miss=0,all=l.length;l.forEach(function(x){if(!x.p.photos.length)miss++;});
    l.sort(function(a,b){return T.num(a.r)-T.num(b.r)||a.p.last.localeCompare(b.p.last);});
    l=l.concat(s.staff).filter(function(x){
      return (!q||plain(x.p.name).indexOf(q)>=0||(/^#?\d+$/.test(q)&&x.r.number===q.replace('#','')))&&(!ro||x.r.position===ro||x.r.role===ro)&&(!ph||(x.p.photos.length>0)===(ph==='yes'));});
    if(!l.length)return;l.forEach(function(x){n[x.p.slug]=1;});
    out+=(one?'':bar(c,'<h3><a href="'+H.pw(c.slug)+'">'+esc(c.name)+'</a></h3><p>'+all+' players<br>'+(all-miss)+' with a photo</p>'))+'<div class="people">'+l.map(function(x){return card(x.p,x.r,c);}).join('')+'</div>';
  });
  /* nothing chosen: the list of clubs, not all of the people */
  if(!t&&!q&&!ro&&!ph){
    $('n').textContent='Choose a club, or type a name or number to look in all of them.';
    $('t').innerHTML=Object.keys(H.leagues).map(function(k){return '<h2 class="sub3">'+k+'</h2><div class="idx">'+H.clubs.filter(function(c){return c.lg===k&&players(c).length;}).map(function(c){var l=players(c);return '<a href="'+H.pw(c.slug)+'">'+bar(c,'<h3>'+esc(c.name)+'</h3><p>'+l.length+' players<br>'+some(l)+' with a photo</p>')+'</a>';}).join('')+'</div>';}).join('');
    T.setUrl(H.pw(''),{});return;}
  var k=Object.keys(n).length;$('n').textContent=k+(k===1?' person':' people')+'. Figures: '+H.stats+' regular season. '+T.ageKey;
  $('t').innerHTML=out||'<p class="note">Nobody matches. Change the name or the filters.</p>';
  T.setUrl(H.pw(t),{q:f.q.value.trim(),role:ro,photo:ph});
}
f.addEventListener('input',draw);f.addEventListener('submit',function(e){e.preventDefault();});

/* pop-up: every picture of a player, in this order: headshot, photos, banner cut-out, lower third cut-out */
function shots(p){var m=p.images||{},l=[];function add(f,label,cut){if(f)l.push({f:f,label:label,cut:cut});}
  add(m.headshot,'Headshot');p.photos.forEach(function(f,i){var y=f.season,k=p.photos.slice(0,i+1).filter(function(q){return q.season===y;}).length;add(f,(y?y+' photo':'Photo')+(k>1?' '+k:''));});add(m.banner,'Banner cut-out',true);add(m.l3,'Lower third cut-out',true);return l;}
function shot(x,p){var f=x.f,u=H.pwRoot+f.file,n=f.file.split('/').pop();
  return '<li><a class="im'+(x.cut?' cut':'')+'" href="'+esc(u)+'" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="'+esc(u)+'" width="'+f.width+'" height="'+f.height+'" alt=""></a><p class="lb"><b>'+x.label+'</b><span>'+f.width+' × '+f.height+' px'+'</span></p><p class="fn"><a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(n)+'</a></p><p class="acts">'+
    H.cbtn('Copy link',H.pwAbs(f.file),n+': link copied','').replace('<button ','<button aria-label="Copy link to '+esc(n)+'" ')+'<a class="btn sl quiet" href="'+esc(u)+'" download="'+esc(n)+'" aria-label="Download '+esc(n)+'">Download</a></p></li>';}
/* pictures in a row, by the width of the window. When it does not all fit, the pop-up is a full page (class full), and that page scrolls */
function fit(){if(!dlg||!dlg.open||!dlg.classList.contains('px'))return;var n=+dlg.dataset.n,r=Math.ceil(n/Math.max(1,Math.floor((innerWidth-50)/190)));
  dlg.classList.remove('full');dlg.style.setProperty('--r',r);dlg.style.setProperty('--n',Math.ceil(n/r));
  if(innerWidth<=760||innerHeight<560||dlg.scrollHeight>dlg.clientHeight+1)dlg.classList.add('full');}
addEventListener('resize',fit);
var dlg;
function open(slug){
  var p=H.person[slug];if(!p)return;
  if(!dlg){dlg=document.createElement('dialog');dlg.setAttribute('aria-labelledby','dn');document.body.appendChild(dlg);dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.x'))dlg.close();});}
  var r0=p.roles[0],c0=H.by[r0.team],ss=shots(p),n=ss.length,tb='';
  var sk=[],gl=[];['regular','playoffs'].forEach(function(part){p.roles.forEach(function(r){if(r.role!=='player')return;var lab=H.PART[part]+(p.roles.filter(function(x){return x.role==='player';}).length>1?', '+r.team:'');
    if(r.position==='G'){var g=H.line(H.S.goalies,slug,r.team,part);if(g)gl.push('<tr><td class="l">'+lab+'</td><td>'+g.gp+'</td><td>'+g.w+'-'+g.l+'</td><td>'+H.sv(g)+'</td><td>'+H.gaa(g)+'</td><td>'+g.so+'</td></tr>');}
    else{var s=H.line(H.S.skaters,slug,r.team,part);if(s)sk.push('<tr><td class="l">'+lab+'</td><td>'+s.gp+'</td><td>'+s.g+'</td><td>'+s.a+'</td><td><b>'+(s.g+s.a)+'</b></td><td>'+s.pim+'</td></tr>');}});});
  if(gl.length)tb+='<table><thead><tr><th class="l">'+H.stats+'</th><th>GP</th><th>W-L</th><th>SV%</th><th>GAA</th><th>SO</th></tr></thead><tbody>'+gl.join('')+'</tbody></table>';
  if(sk.length)tb+='<table><thead><tr><th class="l">'+H.stats+'</th><th>GP</th><th>G</th><th>A</th><th>PTS</th><th>PIM</th></tr></thead><tbody>'+sk.join('')+'</tbody></table>';
  var name='<h2 id="dn" tabindex="-1" autofocus>'+esc(p.name)+'</h2>'+(p.say?'<p class="say">'+esc(p.say)+(p.say_note?' ('+esc(p.say_note)+')':'')+'</p>':''),
    about='<div class="roles">'+p.roles.map(function(r){return '<div><a href="'+H.page(H.by[r.team].slug)+'">'+esc(H.by[r.team].name)+'</a>, '+esc(what(r))+'</div>';}).join('')+(p.age!=null?'<div>Age '+p.age+'</div>':'')+'</div>',
    link='<div class="acts">'+H.cbtn('Copy player link',H.pwAbs('?player='+slug),'Player link copied')+'</div>',
    x='<button class="x" type="button" aria-label="Close"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2.6"/></svg></button>';
  dlg.className=n?'px':'';dlg.dataset.n=n;dlg.style.setProperty('--t',sk.length+gl.length+(sk.length?1:0)+(gl.length?1:0));
  dlg.innerHTML=n?'<div class="px-h" style="--bar:'+c0.bar+';--half:'+c0.panel+'">'+H.tile(c0)+'<div>'+name+'</div>'+x+'</div><ul class="px-g">'+ss.map(function(q){return shot(q,p);}).join('')+'</ul><div class="px-f"><div>'+about+link+'</div>'+(tb?'<div>'+tb+'</div>':'')+'</div>'
    :'<div class="dl">'+pic(p,c0,r0.role==='player'?r0.number:null,true)+'<div class="tx">'+name+about+tb+link+'<p class="fine">No photo yet.</p></div></div>'+x;
  dlg.showModal();dlg.scrollTop=0;fit();
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-p]');if(b)open(b.dataset.p);});
draw();
if(Q.get('player'))open(Q.get('player'));
})();
