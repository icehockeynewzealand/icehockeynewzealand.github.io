/* The finished 2027 graphics: Standings, Scoring leaders, Goaltenders, Team leaders.
   Figures come from data/<season>/stats.js and photos from the player warehouse.
   A player with no photo in the warehouse shows the jersey number (or the club crest on Team leaders).
   Each one has its own address, such as graphics/standings/nzihl/ or graphics/team-leaders/red-devils/. Options: ?size=1920  ?crest=patch (Standings)  ?still=1 (no motion) */
(function(){
'use strict';
var H=window.HK,Q=H.qs,esc=H.esc,K=.2126,by=H.by;
/* Motion. The league graphics have slow bars behind them, all the same. On Team leaders the club watermark drifts along the slash. With ?still=1 nothing moves: that is what the PNG files are */
var STILL=!!Q.get('still'),BARS='<div class="bgfx"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',MOVE='<div class="bg bgm"></div>'+BARS,BACK=STILL?'<div class="bg"></div>':MOVE;
var FULL=Q.get('size')==='1920',PATCH=/^patch/.test(Q.get('crest')||'');
var EXTRA=FULL?35:0; /* 1920 x 1080 is 35 px taller at this scale: the rows take it up */
var s=function(h){return '--s:'+(h*K).toFixed(2)+'px';};
var crest=function(c,h,w){return '<img class="crest" src="'+H.crest(c)+'" alt="" style="height:'+h+'px;'+(w?'max-width:'+w+'px;':'')+'">';};
var ranks=function(a,key){var r=0,prev=null;return a.map(function(x,i){var v=key(x);if(v!==prev){r=i+1;prev=v;}return r;});};
/* The top n by points, then goals. Nothing else splits players (12 December 2026): the same points and goals is a tie, and they show in the order of the alphabet. If the last places cut a tie in two, everyone in that tie shares one row */
function leaders(a,n){
  a=a.map(person).sort(function(x,y){return y.pts-x.pts||y.g-x.g||x.l.localeCompare(y.l)||x.f.localeCompare(y.f);});
  var o=[],i=0;
  while(i<a.length&&o.length<n){var t=a.filter(function(x){return x.pts===a[i].pts&&x.g===a[i].g;});
    if(t.length<=n-o.length)t.forEach(function(x){x.rk=i+1;o.push(x);});else o.push({tied:t,rk:i+1,g:t[0].g,a:t[0].a,pts:t[0].pts,gp:'',c:t[0].c});
    i+=t.length;}
  return o;
}
/* a shared row has the last names, up to three if they fit, with their games played in the same order. More than that: "5 tied" */
function tiedText(t){
  var nm=t.map(function(x){return (t.some(function(y){return y!==x&&y.l===x.l;})?x.f.charAt(0)+'. ':'')+x.l;}),ok=t.length<4&&nm.join('').length<=26,same=t.every(function(x){return x.gp===t[0].gp;});
  return {names:ok?nm:null,text:t.length+' tied',gp:same?String(t[0].gp):ok?t.map(function(x){return x.gp;}).join('/'):'\u2013'};
}
var tiedName=function(T,fs,soft){return '<span class="up sk" style="font-size:'+fs+'px;font-weight:800">'+(T.names?T.names.map(esc).join('<span style="font-weight:400;padding:0 .3em;color:'+soft+'">/</span>'):esc(T.text))+'</span>';};
var gpSize=function(v,fs){v=String(v);return v.indexOf('/')<0?fs:Math.round(fs*(v.split('/').length>2?.68:.8));};
var YEAR=H.stats,SAMPLE=H.stats!==H.season;
var person=function(x){var p=H.person[x.p]||{},r=H.role(p,x.team)||{};return Object.assign({},x,{f:p.first||'',l:p.last||'',no:r.number,pos:r.position,c:by[x.team],pts:(x.g||0)+(x.a||0)});};
/* I3, the headshot background in the style guide (Photos). Its light is made for a face 49 px wide, so it grows with the face */
var i3=function(h,face){var z=face/49;return '<div class="sl" style="'+s(h)+';position:absolute;inset:0;background:radial-gradient('+(48*z).toFixed(1)+'px '+(38*z).toFixed(1)+'px at 50% 26%,rgba(255,255,255,.238) 0%,rgba(255,255,255,.155) 25%,rgba(255,255,255,.084) 50%,rgba(255,255,255,.03) 75%,rgba(255,255,255,0) 100%),linear-gradient(180deg,#16191E,#0A0B0D)"></div>';};
/* The player on I3. A player with no photo shows the crest on Team leaders. A cut-out stands on the bottom of its place and its head goes over the top edge by up to ov px */
function cutout(p,w,h,face,ov,cx){
  var m=(H.person[p.p]||{}).images,f=m&&m.l3,c=p.c,box=i3(h,face);
  var wrap=function(x){return '<div style="position:relative;width:'+w+'px;height:'+h+'px">'+box+x+'</div>';};
  if(!f){var src=c.relief?H.root+'assets/graphics/patch/'+c.slug+'.png':H.crest(c);return wrap('<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><img src="'+src+'" alt="" style="max-height:'+(h-8)+'px;max-width:'+(w-30)+'px"></div>');}
  /* the head goes over the edge by a tenth of the height or more, also with no hair: l3.top is where it starts in the file */
  var k=Math.max(face/126,h*1.1/(f.height-(f.top||0))),iw=f.width*k,ih=f.height*k,e=ov*K;
  return wrap('<div style="'+s(h)+';position:absolute;inset:0;clip-path:polygon(calc(var(--s) + '+(e-14)+'px) -'+ov+'px,calc(100% + '+(e+14)+'px) -'+ov+'px,calc(100% + 6px) 0,calc(100% - var(--s)) 100%,0 100%,calc(var(--s) - 6px) 0)"><img src="'+H.pwRoot+f.file+'" alt="" style="position:absolute;left:'+((w-iw)/2+(cx||0)).toFixed(1)+'px;top:'+(h-ih).toFixed(1)+'px;width:'+iw.toFixed(1)+'px;height:'+ih.toFixed(1)+'px;max-width:none"></div>');
}
function head(lg,title,tab){
  return '<div class="hd"><div class="mk slr" style="'+s(120)+'"><img src="'+H.crest(lg)+'" alt=""></div><div class="tt"><span class="tab sl" style="'+s(36)+'">'+esc(tab)+'</span><h1>'+esc(title)+'</h1></div><div class="rt">'+(SAMPLE?'<span class="si">Stand-in · '+YEAR+' data</span>':'')+'</div></div>';
}
function plate(c,x,y,w,h,inner,shade){
  return '<div style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px"><div class="sl" style="'+s(h)+';position:absolute;inset:0;background:rgba(201,211,224,.42)"></div><div class="sl" style="'+s(h-4)+';position:absolute;left:2px;top:2px;width:'+(w-4)+'px;height:'+(h-4)+'px;background:linear-gradient(180deg,rgba(0,0,0,.30),rgba(0,0,0,0) 24%),radial-gradient(ellipse 55% 65% at 50% 42%,rgba(255,255,255,.11),rgba(255,255,255,0) 72%),'+c.tile+';box-shadow:inset 0 '+shade+' rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center">'+inner+'</div></div>';
}
var none=function(lg,title,tab,msg){return BACK+head(lg,title,tab)+'<div class="sl" style="'+s(150)+';position:absolute;left:80px;top:420px;width:1680px;height:150px;background:var(--graph);display:flex;align-items:center;justify-content:center"><span class="sk up" style="font-size:44px;font-weight:800;letter-spacing:.04em;color:var(--ice)">'+esc(msg)+'</span></div>';};

function standings(lg){
  var rows=(H.S.standings||{})[lg.code]||[],n=rows.length,tab=YEAR+' · Regular season'+(H.S.regularFinal?' · Final':'');
  if(!n)return none(lg,'Standings',tab,'No games played yet');
  var gap=n>4?21:24,h=Math.floor((664-(n-1)*gap)/Math.max(n,4)),x0=862,cw=84,TW=214;gap+=FULL?6:0;
  var cols=[['GP','gp'],['W','w'],['OTW','otw'],['OTL','otl'],['L','l'],['GF','gf'],['GA','ga'],['DIFF',function(r){var d=r.gf-r.ga;return (d>0?'+':d<0?'\u2212':'')+Math.abs(d);}]];
  var X=function(i){return x0+i*cw+(i>4?14:0)+(i===7?18:0);};
  var o=MOVE+head(lg,'Standings',tab)+strip('Team',cols.map(function(c,i){return [c[0],X(i),cw];}).concat([['PTS',1590,170]]));
  rows.forEach(function(r,i){var c=by[r.team],y=308+i*(h+gap),nd=c.nudge,out=i+1>lg.spots,big=h>130?1.12:1;
    o+='<div class="rw" data-y="'+y+'" data-h="'+h+'" data-c="'+(c.cityDark||c.onDark)+'">'+base(y,h,i+1,Math.round(h*.46),out);
    var src=PATCH&&c.relief?'<img class="crest" src="'+H.root+'assets/graphics/patch/'+c.slug+'.png" alt="" style="width:150px;height:'+Math.round(h*.7)+'px">':crest(c,h*.78,150);
    /* the crest is over the tile, not in it: on Standings it comes from above, and on Standings 2 the tile comes in empty (see entrance). .fall cuts it to the inside of the tile */
    o+=plate(c,176,y,TW,h,'','-10px 18px')+'<div class="fall" style="'+s(h-4)+';--n:'+(n-1-i)+';position:absolute;left:178px;top:'+(y+2)+'px;width:'+(TW-4)+'px;height:'+(h-4)+'px"><div class="saCrest" style="height:100%;display:flex;align-items:center;justify-content:center;'+(nd?'transform:translate('+nd[0]+'px,'+nd[1]+'px)':'')+'">'+src+'</div></div>';
    o+='<div style="position:absolute;left:430px;top:'+y+'px;height:'+h+'px;display:flex;flex-direction:column;justify-content:center"><div style="font-size:'+Math.round(23*big)+'px;font-weight:700;letter-spacing:.16em;color:'+(c.cityDark||c.onDark)+';text-transform:uppercase">'+esc(c.city)+'</div><div class="up fitx" data-w="410" style="font-size:'+Math.round(54*big)+'px;font-weight:800;line-height:1;transform:skewX(-12deg);transform-origin:0 100%;margin-top:4px"><span'+(c.wild?' class="wild"':'')+'>'+esc(c.nick)+'</span></div></div>';
    o+=cols.map(function(cc,j){var v=typeof cc[1]==='function'?cc[1](r):r[cc[1]];return fig(X(j),y,cw,h,v,j>4?38:j?46:42,j>4?500:j?800:500,j>4?'#C9CED6':'#fff');}).join('')+key(1590,y,170,h,r.pts,62);
    o+='</div>';
    if(lg.spots<n&&i===lg.spots-1)o+='<div class="pl" style="position:absolute;left:80px;width:1680px;top:'+(y+h+gap/2-1)+'px;border-top:2px dashed rgba(228,231,235,.55)"></div><div class="pl" style="position:absolute;left:600px;width:220px;top:'+(y+h+gap/2-10)+'px;text-align:center"><span class="sk" style="background:#0B0D11;color:var(--ice);font-size:16px;font-weight:800;letter-spacing:.14em;padding:0 12px;line-height:20px">PLAYOFF LINE</span></div>';
  });
  return o;
}
/* The league graphics are on the grid of Team leaders: label strip at 244, first row at 308, last row ends at 972 */
function strip(left,cols){return '<div class="sl" style="'+s(44)+';position:absolute;left:80px;top:244px;width:1680px;height:44px;background:rgba(0,0,0,.40)"></div><div class="up sk" style="position:absolute;left:110px;top:244px;height:44px;line-height:44px;font-size:20px;font-weight:800;letter-spacing:.16em">'+esc(left)+'</div>'+cols.map(function(c){return '<div class="sk" style="position:absolute;left:'+c[1]+'px;top:244px;width:'+c[2]+'px;height:44px;line-height:44px;text-align:center;font-size:18px;font-weight:800;letter-spacing:.14em">'+c[0]+'</div>';}).join('');}
/* the figure that the list is sorted by, in the same white block on all three */
function key(x,y,w,h,v,fs){return '<div class="sl" style="'+s(h)+';position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;background:#fff;color:var(--base);box-shadow:inset 0 -10px 18px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center"><span class="num" style="font-size:'+fs+'px;font-weight:900">'+v+'</span></div>';}
function fig(x,y,w,h,v,fs,wt,col){return '<div class="num" style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;display:flex;align-items:center;justify-content:center;font-size:'+fs+'px;font-weight:'+wt+';color:'+(col||'#fff')+'">'+v+'</div>';}
function base(y,h,rank,fs,dim){return '<div class="sl" style="'+s(h)+';position:absolute;left:80px;top:'+y+'px;width:1680px;height:'+h+'px;background:#232932"></div>'+fig(104,y,60,h,rank,fs,800,dim?'var(--lab)':'#fff');}
/* a player in a league list, 76 px high at full size. With no photo it is type only: the number */
function face(p,w,h){var z=h/76;if(((H.person[p.p]||{}).images||{}).l3)return cutout(p,w,h,49.5*z,20*z);
  return '<div style="position:relative;width:'+w+'px;height:'+h+'px">'+i3(h,49.5*z)+'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:'+Math.round(h*.46)+'px;letter-spacing:-.03em">'+(p.no?'#'+esc(p.no):'')+'</div></div>';}
function nameLine(p,TT,x,y,h,w,z){return '<div class="fitx" data-w="'+w+'" style="position:absolute;left:'+x+'px;top:'+y+'px;height:'+h+'px;display:flex;align-items:center;gap:'+Math.round(14*z)+'px;white-space:nowrap">'+(TT?tiedName(TT,Math.round(38*z),'var(--lab)'):'<span class="up" style="font-size:'+Math.round(23*z)+'px;font-weight:400;color:var(--lab);width:'+Math.round(20*z)+'px;text-align:center">'+esc(p.pos||'G')+'</span><span class="up" style="font-size:'+Math.round(25*z)+'px;font-weight:600;color:#D3D7DD">'+esc(p.f)+'</span><span class="up sk" style="font-size:'+Math.round(38*z)+'px;font-weight:800">'+esc(p.l)+'</span>')+'</div>';}
function clubTile(c,x,y,w,h){return plate(c,x,y,w,h,'<div class="scCrest" style="display:flex;align-items:center;'+nudge(c)+'">'+crest(c,Math.round(h*.74),Math.round(w*.62))+'</div>','-6px 10px');}
function nudge(c){return c.nudge?'transform:translate('+c.nudge[0]/2+'px,'+c.nudge[1]/2+'px)':'';}
/* How Standings 2 comes on, last place first. Each row comes out from behind the label strip with an empty tile, down the 12 degree slash line, and stops on the one before it. Then each crest comes down the same line, large and leaning 12 degrees, and stands up straight as it lands. The colour of the club runs along the row, behind the text. The playoff line comes last. Everything is in ms */
var ROW={land:800,step:150},CREST={wait:820,step:200,time:440,size:3.4,from:430},CHASE=824;
function entrance(g){
  var old=g.querySelector('.fx'),fx=document.createElement('div'),b=g.getBoundingClientRect(),k=b.width/1840,rows=[].slice.call(g.querySelectorAll('.rw')),all=[],end=0;
  if(old)old.remove();g.querySelectorAll('.fxs').forEach(function(e){e.remove();});(g.moves||[]).forEach(function(a){a.cancel();});
  fx.className='fx';g.appendChild(fx);
  var go=function(el,frames,time,wait,ease,fill){all.push(el.animate(frames,{duration:time,delay:wait,easing:ease||'linear',fill:fill||'both'}));};
  rows.forEach(function(r,i){
    var n=rows.length-1-i,y=+r.dataset.y,h=+r.dataset.h,crest=r.querySelector('.fall'),im=crest.querySelector('img'),z=im.getBoundingClientRect(),w=z.width/k,ih=z.height/k,S=CREST.size,t=CREST.wait+n*CREST.step,land=t+CREST.time;
    var d=y+h-292,T=300+d*.32,top=function(v){return 'polygon(0 '+v+'px,2060px '+v+'px,2060px 1000px,0 1000px)';};
    go(r,[{transform:'translate('+(d*K).toFixed(1)+'px,-'+d+'px)',clipPath:top(292+d)},{transform:'none',clipPath:top(292)}],T,ROW.land+n*ROW.step-T,'cubic-bezier(.4,.05,.75,.85)');
    /* a copy at full size, so that it stays sharp, with a shadow that closes up as it comes down */
    var c=document.createElement('div');c.className='cr';c.style.cssText='left:'+((z.left-b.left)/k+w/2-w*S/2)+'px;top:'+((z.top-b.top)/k+ih/2-ih*S/2)+'px;width:'+w*S+'px;height:'+ih*S+'px;z-index:'+n;
    c.innerHTML='<img src="'+im.src+'" alt=""><img src="'+im.src+'" alt="">';fx.appendChild(c);
    go(c,[{transform:'translate('+(CREST.from*K+60)+'px,-'+CREST.from+'px) rotate(12deg)',opacity:0},{opacity:1,offset:.14},{transform:'scale('+1/S+')',opacity:1}],CREST.time,t,'cubic-bezier(.45,.05,.75,.75)');
    go(c.firstChild,[{translate:'-6% 34%',opacity:.15},{translate:'0 3%',opacity:.7}],CREST.time,t);
    go(crest,[{opacity:0},{opacity:1}],1,land);go(c,[{opacity:1},{opacity:0}],1,land+2,'','forwards');
    var st=document.createElement('div');st.className='sl fxs';st.style.cssText='--s:'+(h*K).toFixed(1)+'px;top:'+y+'px;height:'+h+'px';st.innerHTML='<i></i>';st.style.setProperty('--c',r.dataset.c);r.insertBefore(st,r.children[1]);
    go(st.firstChild,[{translate:'-800px 0'},{translate:'1700px 0'}],CHASE,land-90,'cubic-bezier(.25,.35,.45,1)');
    end=Math.max(end,land);
  });
  g.querySelectorAll('.pl').forEach(function(p){go(p,[{opacity:0},{opacity:1}],260,end-60);});
  g.moves=all;g.classList.add('on');
  Promise.all(all.map(function(a){return a.finished;})).then(function(){all.forEach(function(a){a.cancel();});fx.remove();g.querySelectorAll('.fxs').forEach(function(e){e.remove();});},function(){});   /* nothing is left behind: the page is the still picture again */
}

/* the ten or the seven with the most points */
function scorers(lg,N){
  var tab=YEAR+' · Regular season · Points',a=leaders(H.S.skaters.filter(function(x){return x.part==='regular'&&by[x.team].lg===lg.code&&x.g+x.a>0;}),N);
  if(!a.length)return none(lg,'Scoring leaders',tab,'No points scored yet');
  var P=(N===7?98:67.4)+(FULL?(N===7?4:3):0),h=N===7?76:54,z=h/76,TW=N===7?136:112,PW=N===7?106:84,xT=176,xP=xT+TW-h*K+8,xN=xP+PW+16,f=N===7?1.1:.92;
  var o=BACK+head(lg,'Scoring leaders',tab)+strip('Top '+N,[['GP',1100,110],['G',1230,110],['A',1360,110],['PTS',1562,190]]);
  a.forEach(function(p,i){var y=Math.round(308+i*P),TT=p.tied&&tiedText(p.tied),clubs=TT?p.tied.map(function(x){return x.c;}).filter(function(c,k,q){return q.indexOf(c)===k;}):[];
    o+=base(y,h,p.rk,Math.round(34*Math.max(z,.85)));
    if(TT)o+='<div style="position:absolute;left:'+xT+'px;top:'+y+'px;width:'+(TW+PW-10)+'px;height:'+h+'px;display:flex;align-items:center;justify-content:center;gap:10px">'+clubs.map(function(c){var w=Math.min(h*1.1,Math.floor((TW+PW-30)/clubs.length)-10);return crest(c,Math.min(h*.76,w),w);}).join('')+'</div>';
    else o+=clubTile(p.c,xT,y,TW,h)+'<div style="position:absolute;left:'+xP+'px;top:'+y+'px">'+face(p,PW,h)+'</div>';
    o+=nameLine(p,TT,xN,y,h,1080-xN,N===7?1.24:1)+fig(1100,y,110,h,TT?TT.gp:p.gp,gpSize(TT?TT.gp:p.gp,Math.round(36*f)),500)+fig(1230,y,110,h,p.g,Math.round(42*f),800)+fig(1360,y,110,h,p.a,Math.round(42*f),800)+key(1760-200,y,200,h,p.pts,Math.round(46*f));
  });
  return o;
}
function goalies(lg){
  var tab=YEAR+' · Regular season · Save percentage';
  var a=H.S.goalies.filter(function(x){return x.part==='regular'&&by[x.team].lg===lg.code&&x.gp>=lg.minGP&&x.sa>0&&x.secs>0;}).map(person).map(function(g){g.svs=H.sv(g);g.gas=H.gaa(g);return g;}).sort(function(x,y){return parseFloat(y.svs)-parseFloat(x.svs)||x.gas-y.gas||x.l.localeCompare(y.l);}).slice(0,7);
  if(!a.length)return none(lg,'Goaltenders',tab,'No goalie has played '+lg.minGP+' games yet');
  var rk=ranks(a,function(x){return x.svs+'|'+x.gas;}),P=98+(FULL?4:0),h=76,TW=136,PW=106,xT=176,xP=xT+TW-h*K+8,xN=xP+PW+16,C=[['GP','gp',1010,100],['W-L','wl',1120,150],['SO','so',1280,100],['GAA','gas',1390,150]];
  var o=BACK+head(lg,'Goaltenders',tab)+strip('Minimum '+lg.minGP+' games',C.map(function(c){return [c[0],c[2],c[3]];}).concat([['SV%',1562,190]]));
  a.forEach(function(p,i){var y=308+i*P;p.wl=p.w+'-'+p.l_;
    o+=base(y,h,rk[i],34)+clubTile(p.c,xT,y,TW,h)+'<div style="position:absolute;left:'+xP+'px;top:'+y+'px">'+face(p,PW,h)+'</div>'+nameLine(Object.assign({},p,{pos:'G'}),null,xN,y,h,1000-xN,1.24);
    o+=C.map(function(c){return fig(c[2],y,c[3],h,p[c[1]],c[1]==='gp'?40:44,c[1]==='gp'?500:800);}).join('')+key(1560,y,200,h,p.svs,50);
  });
  return o;
}
function teamLeaders(c){
  var tab=YEAR+' · Regular season',soft0='rgba(255,255,255,.75)',row=(c.row||c.bar)+'E2';
  var mx=function(x){return c.dark?'color-mix(in srgb,'+x+' '+Math.round(100-c.dark*100)+'%,#000)':x;};
  var o='<div style="position:absolute;inset:0;z-index:-1;background:'+(c.field||'radial-gradient(1300px 900px at 38% 58%,'+mx('color-mix(in srgb,'+c.half+' 78%,'+c.bar+')')+' 0%,'+mx(c.half)+' 60%,'+mx('color-mix(in srgb,'+c.half+' 70%,#000)')+' 100%)')+'"></div>';
  if(c.relief){var r=c.relief;o+='<div class="'+(STILL?'':'drift')+'" style="position:absolute;left:'+r.l+'px;top:'+r.t+'px;width:'+r.w+'px;height:'+r.h+'px;transform:rotate(12deg);mix-blend-mode:hard-light;opacity:'+r.op+';pointer-events:none"><img src="'+H.root+'assets/graphics/relief/'+c.slug+'.png" alt="" style="width:100%;height:100%;display:block"></div>';}
  o+='<div class="hd"><div class="mk slr" style="'+s(120)+';background:'+(c.light?c.tile:'rgba(0,0,0,.28)')+'"><img class="crest" src="'+H.crest(c)+'" alt=""></div><div class="tt"><span class="tab sl" style="'+s(36)+';background:'+c.acc+';color:'+c.onAcc+'">'+esc(tab)+'</span><h1>Team leaders</h1></div><div class="rt">'+(SAMPLE?'<span class="si" style="color:'+soft0+';border-color:rgba(255,255,255,.4)">Stand-in · '+YEAR+' data</span>':'')+'<div class="sub up" style="color:#fff">'+esc(c.name)+'</div></div></div>';
  var sk=H.S.skaters.filter(function(x){return x.team===c.code&&x.part==='regular'&&x.g+x.a>0;});sk=leaders(sk,7);
  var gl=H.S.goalies.filter(function(x){return x.team===c.code&&x.part==='regular'&&x.gp>0;}).map(person).sort(function(x,y){return y.gp-x.gp||y.secs-x.secs;}).slice(0,2);
  var LT=244,T0=308,RH=76,PITCH=98+(FULL?4:0),Z=RH/66,PW=106,END=7*PITCH-(PITCH-RH),GH=250,NY=GH-RH,FACE=NY/1.54,GW=Math.round(NY*1.04),MID=85,GY=[(END-2*GH-MID)/2,(END+MID)/2],cols=[['GP','gp',740],['G','g',840],['A','a',940]];
  o+='<div class="sl" style="'+s(44)+';position:absolute;left:80px;top:'+LT+'px;width:1140px;height:44px;background:rgba(0,0,0,.40)"></div><div class="sl" style="'+s(44)+';position:absolute;left:1260px;top:'+LT+'px;width:500px;height:44px;background:rgba(0,0,0,.40)"></div>';
  var hd=function(t,x,w){return '<div class="sk" style="position:absolute;left:'+x+'px;top:'+LT+'px;width:'+w+'px;height:44px;line-height:44px;text-align:center;font-size:18px;font-weight:800;letter-spacing:.14em">'+t+'</div>';};
  o+='<div class="up sk" style="position:absolute;left:110px;top:'+LT+'px;height:44px;line-height:44px;font-size:20px;font-weight:800;letter-spacing:.16em">Scoring</div>'+cols.map(function(q){return hd(q[0],q[2],100);}).join('')+hd('PTS',1070,120)+'<div class="up sk" style="position:absolute;left:1290px;top:'+LT+'px;height:44px;line-height:44px;font-size:20px;font-weight:800;letter-spacing:.16em">In goal</div>';
  if(!sk.length)o+='<div class="up sk" style="position:absolute;left:130px;top:'+(T0+16)+'px;font-size:30px;font-weight:800;color:'+soft0+'">No points scored yet</div>';
  if(!gl.length)o+='<div class="up sk" style="position:absolute;left:1300px;top:'+(T0+16)+'px;font-size:26px;font-weight:800;color:'+soft0+'">No goalie games yet</div>';
  sk.forEach(function(p,i){var y=T0+i*PITCH,t=p.rk===1,TT=p.tied&&tiedText(p.tied),ink=t?c.onAcc:'#fff',soft=t?c.onAcc:soft0,nm=function(x){return '<span class="up" style="'+x;};
    o+='<div class="sl" style="'+s(RH)+';position:absolute;left:80px;top:'+y+'px;width:1140px;height:'+RH+'px;background:'+(t?c.acc:row)+'"></div><div class="num" style="position:absolute;left:104px;top:'+y+'px;width:56px;height:'+RH+'px;display:flex;align-items:center;justify-content:center;font-size:28px;color:'+ink+'">'+p.rk+'</div>';
    o+='<div style="position:absolute;left:168px;top:'+y+'px">'+cutout(p,PW,RH,43*Z,18*Z)+'</div>';
    o+='<div class="fitx" data-w="446" style="position:absolute;left:296px;top:'+y+'px;height:'+RH+'px;display:flex;align-items:center;gap:12px;white-space:nowrap;color:'+ink+'">'+(TT?tiedName(TT,32,soft):'<span class="num" style="font-size:32px;font-weight:400;color:'+soft+'">'+esc(p.no)+'</span>'+nm('font-size:20px;font-weight:400;color:'+soft+'">')+esc(p.pos)+'</span>'+nm('font-size:21px;font-weight:600;color:'+soft+'">')+esc(p.f)+'</span><span class="up sk" style="font-size:32px;font-weight:800;color:'+ink+'">'+esc(p.l)+'</span>')+'</div>';
    o+=cols.map(function(q,j){return '<div class="num" style="position:absolute;left:'+q[2]+'px;top:'+y+'px;width:100px;height:'+RH+'px;display:flex;align-items:center;justify-content:center;'+(j===0?'font-size:'+gpSize(TT?TT.gp:p.gp,32)+'px;font-weight:500;':'font-size:42px;')+'color:'+ink+'">'+(TT&&!j?TT.gp:p[q[1]])+'</div>';}).join('')+'<div class="num" style="position:absolute;left:1070px;top:'+y+'px;width:120px;height:'+RH+'px;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:'+ink+'">'+p.pts+'</div>';
  });
  gl.forEach(function(p,k){var y=T0+GY[k];
    o+='<div class="sl" style="'+s(GH)+';position:absolute;left:1260px;top:'+y+'px;width:500px;height:'+GH+'px;background:'+row+'"></div>';
    /* the goalie stands on the name strip, which is as high as a row */
    var gx=1260+RH*K+28,sx=gx+GW+10;
    o+='<div class="sl" style="'+s(RH)+';position:absolute;left:1260px;top:'+(y+NY)+'px;width:'+(500-NY*K).toFixed(1)+'px;height:'+RH+'px;background:rgba(0,0,0,.34)"></div><div style="position:absolute;left:'+gx.toFixed(1)+'px;top:'+y+'px">'+cutout(p,GW,NY,FACE,Math.round(FACE*.5))+'</div>';
    o+='<div style="position:absolute;left:'+sx.toFixed(1)+'px;top:'+y+'px;width:'+(1728-sx).toFixed(1)+'px;height:'+NY+'px;display:grid;grid-template-columns:1fr 1fr;row-gap:'+6+'px;align-content:center">'+[['GP',p.gp],['W-L',p.w+'-'+p.l_],['SV%',H.sv(p)],['GAA',H.gaa(p)]].map(function(t,j){return '<div style="transform:translateX('+((.5-(j>>1))*K*73).toFixed(1)+'px)"><div class="sk" style="font-size:16px;font-weight:800;letter-spacing:.14em;color:'+soft0+'">'+t[0]+'</div><div class="num" style="font-size:'+40+'px;line-height:1.05;font-weight:700">'+t[1]+'</div></div>';}).join('')+'</div>';
    o+='<div class="fitx" data-w="380" style="position:absolute;left:1300px;top:'+(y+NY)+'px;height:'+RH+'px;display:flex;align-items:center;gap:12px;white-space:nowrap"><span class="num" style="font-size:32px;font-weight:400;color:'+soft0+'">'+esc(p.no)+'</span><span class="up" style="font-size:20px;font-weight:400;color:'+soft0+'">G</span><span class="up" style="font-size:21px;font-weight:600;color:'+soft0+'">'+esc(p.f)+'</span><span class="up sk" style="font-size:32px;font-weight:800">'+esc(p.l)+'</span></div>';
  });
  return o;
}
/* goalie losses arrive as "l", which person() uses for the last name: keep both */
var keep=person;person=function(x){var y=keep(x);y.l_=x.l;return y;};

function fitText(root){root.querySelectorAll('.fitx').forEach(function(el){var w=+el.dataset.w,sw;el.style.whiteSpace='nowrap';if(el.style.display==='flex'){sw=el.scrollWidth;if(sw>w){el.style.transformOrigin='0 50%';el.style.transform='scale('+w/sw+')';}return;}if(!el.style.display)el.style.display='inline-block';var fs=parseFloat(getComputedStyle(el).fontSize),n=0;while(el.scrollWidth>w&&n<30){fs*=.94;el.style.fontSize=fs+'px';n++;}});}
var kind=document.body.dataset.graphic,who=document.body.dataset.for,W=FULL?1920:1840,HT=FULL?1080:1000,html;
var lg=H.leagues[who],club=by[who];
html=kind==='standings'||kind==='standings-2'?standings(lg):kind==='scoring-leaders'?scorers(lg,10):kind==='scoring-leaders-7'?scorers(lg,7):kind==='goaltenders'?goalies(lg):teamLeaders(club);
document.title=H.GRAPHIC[kind]+', '+(kind==='team-leaders'?club.name:lg.code);
if(Q.get('still'))document.body.classList.add('still');
var st=document.createElement('div');st.className='stage'+(FULL?'':' r');st.innerHTML='<div class="g'+(FULL?' full':'')+'">'+html+'</div>';document.body.appendChild(st);
function size(){var k=Math.min(innerWidth/W,innerHeight/HT);
  st.style.cssText='width:'+W*k+'px;height:'+HT*k+'px;left:'+(innerWidth-W*k)/2+'px;top:'+(innerHeight-HT*k)/2+'px;'+(FULL?'':'border-radius:'+20*k+'px');
  st.firstChild.style.transform='scale('+k*W/1840+')';
  /* in a browser source of the right shape the surround stays transparent */
  document.body.classList.toggle('window',Math.abs(innerWidth/innerHeight-W/HT)>.02);
}
addEventListener('resize',size);size();fitText(st);
(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){fitText(st);document.body.setAttribute('data-ready','1');
  /* Standings and Standings 2 come on when every picture is there, or after three seconds. They do so again when a page around this one says "play", or when the page comes back into view */
  var g=st.firstChild,two=kind==='standings-2',on=(two||kind==='standings')&&!Q.get('still')&&g.animate&&!(two&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  if(!on){g.classList.add('on');return;}
  var play=two?function(){entrance(g);}:function(){st.classList.remove('go');void st.offsetWidth;st.classList.add('go');};
  Promise.race([new Promise(function(r){setTimeout(r,3000);}),Promise.all([].map.call(document.images,function(i){return i.decode?i.decode().catch(function(){}):0;}))]).then(play);
  addEventListener('message',function(e){if(e.data==='play')play();});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)play();});
});
})();
