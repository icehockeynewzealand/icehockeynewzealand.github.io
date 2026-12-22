/* The portal: the next games, the league graphics, and one row of files for each club. */
(function(){
'use strict';
var H=window.HK,T=H.T,esc=H.esc,$=function(i){return document.getElementById(i);};
$('mast').innerHTML=H.mast({two:true,marks:H.marks,tab:H.season+' season',title:'Broadcast assets',sub:'<p class="sub">Graphics, rosters, player photos and figures for the NZIHL and NZWIHL.</p>',right:'<div class="clock" id="clock"></div>'+H.sampleTag});
function tick(){try{$('clock').innerHTML=esc(new Intl.DateTimeFormat('en-NZ',{timeZone:'Pacific/Auckland',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date()))+'<small>'+esc(H.date(H.today(),true))+', New Zealand time</small>';}catch(e){}}
tick();setInterval(tick,10000);

/* game day: the next weekend with games */
var n=T.next(H.fixtures,2),started=H.fixtures.some(function(g){return g.date<H.today();});
$('gameday').innerHTML='<div class="sh"><h2>Game day</h2><p>'+(n.first?(started?'The next games start on '+H.date(n.first)+'.':'The '+H.season+' season opens on '+H.date(n.first)+'.')+' Press a date for the roster of that game.':'There are no more games on the '+H.season+' schedule.')+'</p><div class="acts">'+H.btn('All rosters',H.page('rosters'),'quiet')+H.btn(H.season+' schedule',H.page('schedule'),'quiet')+H.btn(H.stats+' results',H.page('games'),'quiet')+'</div></div>'+(n.sets.length?'<div class="srs c2 big">'+n.sets.map(function(s){return T.setRow(s);}).join('')+'</div>':'');

/* league graphics */
var L=[['nzihl','NZIHL'],['nzwihl','NZWIHL']];
$('graphics').innerHTML='<div class="sh"><h2>League graphics</h2><p>The buttons copy a link. The two sizes are still pictures: 1920 × 1080 covers the whole screen, and 1840 × 1000 sits over game video, with round corners. The live page is a web source, and it moves.</p></div>'+
  L.map(function(l){return '<h3 class="sub3">'+l[1]+'</h3><div class="g3 gfx">'+['standings','scoring-leaders','goaltenders'].map(function(k){return H.figure(k,l[0],H.GRAPHIC[k]);}).join('')+'</div>';}).join('');

/* club kit: every file for a club in one row. data-l is the label on a tablet or phone, where the column headings are gone */
var file=function(t,u,lab,c){return '<a class="cp" data-l="'+lab+'" href="'+u+'" download aria-label="'+esc(c.name)+', '+lab+'">'+t+'</a>';},link=function(u,lab,c,said){return '<button class="cp" type="button" data-l="'+lab+'" data-copy="'+esc(u)+'" data-said="'+esc(said)+'" aria-label="'+esc(c.name)+', '+lab+'">Copy link</button>';};
$('clubs').innerHTML='<div class="sh"><h2>Club kit</h2><p>Every file for a club in one row. Press a colour to copy its code.</p></div><div class="tw kitt"><table><thead><tr><th class="l">Club</th><th>Roster</th><th>Photos</th><th>Team leaders'+H.mark('still')+'</th><th>Crest'+H.mark('still')+'</th><th>Crest link'+H.mark('still')+'</th><th>Loops'+H.mark('motion')+'</th><th class="l">Colours</th></tr></thead><tbody>'+H.clubs.map(function(c){
  var f=H.team(c.code).length>0,cu='assets/crests/full/'+c.slug+'.png',seen={};
  return '<tr><td class="l">'+T.clubCell(c)+'</td><td>'+(f?file('PDF',H.clubPdf(c),'Roster PDF',c):'')+'</td><td>'+(f?'<a class="cp" data-l="Photos" href="'+H.pw(c.slug)+'" aria-label="'+esc(c.name)+', photos">Open</a>':'')+'</td><td>'+(c.relief?link(H.abs(H.png('team-leaders',c.slug,1920)),'Team leaders link, still',c,'Team leaders, '+c.name+': 1920 × 1080 link copied'):c.dev?'':'<span class="none">Later</span>')+'</td><td>'+file('PNG',H.root+cu,'Crest PNG, still',c)+'</td><td>'+link(H.abs(cu),'Crest link, still',c,c.name+' crest link copied')+'</td><td>'+file('ZIP',H.root+'packs/crest-loops/'+c.slug+'.zip','Loops ZIP, motion',c)+'</td><td class="l"><span class="sw">'+
    c.cols.filter(function(x){return seen[x[1]]?false:(seen[x[1]]=1);}).map(function(x){return '<button type="button" style="--c:'+x[1]+'" data-hex="'+x[1]+'" title="'+x[0]+' '+x[1]+'" aria-label="'+esc(c.name)+', '+x[0]+' '+x[1]+'"></button>';}).join('')+'</span></td></tr>';}).join('')+'</tbody></table></div>';

/* players, guide, marks */
var ph=H.people.filter(function(p){return p.photos.length;}).length;
$('more').innerHTML='<div class="g3"><div class="card"><div><h3>Player Warehouse</h3><p>'+H.people.length+' people, '+ph+' with a photo.</p></div><form class="srch" action="'+H.pw('')+'"><input type="search" name="q" autocomplete="off" aria-label="Find a player or coach" placeholder="Name or number"><button class="btn sl">Find</button></form></div><div class="card"><div><h3>2027 Broadcast Style Guide</h3><p>How every graphic looks, with a live preview for each club.</p></div><div class="acts">'+H.btn('Open the style guide',H.page('style-guide'))+'</div></div><div class="card"><div><h3>League marks and typeface</h3><p>White marks on a clear background, and Clarity City.</p></div><div class="acts">'+L.map(function(l){return '<a class="btn sl quiet" href="'+H.root+'assets/crests/full/'+l[0]+'.png" download>'+l[1]+' mark</a>';}).join('')+'<a class="btn sl quiet" href="'+H.root+'assets/fonts/clarity-city.zip" download>Clarity City</a></div></div></div>';
$('foot').innerHTML='<span>NZIHL and NZWIHL broadcast assets</span><span>Results through '+H.date(H.S.through,true)+'</span>';
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}
})();
