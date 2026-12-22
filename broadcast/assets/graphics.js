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
function photo(p,w,h){
  var src=H.photo(p.p),st='class="ph sl" style="'+s(h)+';width:'+w+'px;height:'+h+'px;background:'+p.c.half+'"';
  if(src)return '<div '+st+'><img src="'+src+'" alt=""></div>';
  var no=p.no?'#'+p.no:'',fs=Math.round(Math.min(h*.62,(w-h*K)*.9/(Math.max(1,no.length)*.62)));
  return '<div '+st+'><div class="nophoto" style="font-size:'+fs+'px">'+(no?esc(no):'<span style="opacity:.3">'+crest(p.c,Math.round(h*.5),Math.round(w*.7))+'</span>')+'</div></div>';
}
/* The player on Team leaders. The box is I3, the headshot background in the style guide (Photos): its light is made for a face 49 px wide, so it grows with the face. A player with no photo shows the crest. A cut-out stands on the bottom of its place and its head goes over the top edge by up to ov px */
function cutout(p,w,h,face,ov,cx){
  var m=(H.person[p.p]||{}).images,f=m&&m.l3,c=p.c,z=face/49,box='<div class="sl" style="'+s(h)+';position:absolute;inset:0;background:radial-gradient('+(48*z).toFixed(1)+'px '+(38*z).toFixed(1)+'px at 50% 26%,rgba(255,255,255,.238) 0%,rgba(255,255,255,.155) 25%,rgba(255,255,255,.084) 50%,rgba(255,255,255,.03) 75%,rgba(255,255,255,0) 100%),linear-gradient(180deg,#16191E,#0A0B0D)"></div>';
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
  var top=262+(FULL?8:0),h=n===5?118:n<5?140:Math.floor((676-(n-1)*12)/n),gap=12+(FULL?4:0),x0=900,cw=84,PW=Math.round(h/Math.cos(12*Math.PI/180)+h*K)-4,PX=1760-PW;
  var cols=[['GP','gp'],['W','w'],['OTW','otw'],['OTL','otl'],['L','l'],['GF','gf'],['GA','ga'],['DIFF',function(r){var d=r.gf-r.ga;return (d>0?'+':'')+d;}]];
  var o=MOVE+head(lg,'Standings',tab);
  o+=cols.map(function(c,i){return '<div class="lab" style="position:absolute;top:222px;left:'+(x0+i*cw+(i===7?20:0))+'px;width:'+cw+'px;text-align:center">'+c[0]+'</div>';}).join('')+'<div class="lab" style="position:absolute;top:222px;left:'+PX+'px;width:'+PW+'px;text-align:center">PTS</div>';
  rows.forEach(function(r,i){var c=by[r.team],y=top+i*(h+gap),nd=c.nudge;
    o+='<div class="sl" style="'+s(h)+';position:absolute;left:80px;top:'+y+'px;width:1680px;height:'+h+'px;background:'+(i===0?'#262C35':'var(--graph)')+'"></div>';
    o+='<div class="slr" style="'+s(h)+';position:absolute;left:80px;top:'+y+'px;width:110px;height:'+h+'px;background:var(--graph);display:flex;align-items:center;justify-content:center;padding-right:'+(h*K/2-8)+'px"><span class="num" style="font-size:'+h*.5+'px;color:'+(i+1>lg.spots?'var(--lab)':'#fff')+'">'+(i+1)+'</span></div>';
    o+=plate(c,80+110-h*K+8,y,210,h,'<div class="saCrest" style="height:'+h*.8+'px;display:flex;align-items:center;'+(nd?'transform:translate('+nd[0]+'px,'+nd[1]+'px)':'')+'">'+(PATCH&&c.relief?'<img class="crest" src="'+H.root+'assets/graphics/patch/'+c.slug+'.png" alt="" style="width:150px;height:'+Math.round(h*.7)+'px">':crest(c,h*.76,150))+'</div>','-10px 18px');
    o+='<div style="position:absolute;left:420px;top:'+y+'px;height:'+h+'px;display:flex;flex-direction:column;justify-content:center"><div style="font-size:'+h*.2+'px;font-weight:700;letter-spacing:.16em;color:'+(c.cityDark||c.onDark)+';text-transform:uppercase">'+esc(c.city)+'</div><div class="up fitx" data-w="460" style="font-size:'+h*.44+'px;font-weight:800;line-height:1;transform:skewX(-12deg);transform-origin:0 100%;margin-top:4px"><span'+(c.wild?' class="wild"':'')+'>'+esc(c.nick)+'</span></div></div>';
    o+=cols.map(function(cc,j){var v=typeof cc[1]==='function'?cc[1](r):r[cc[1]];return '<div class="num" style="position:absolute;top:'+y+'px;height:'+h+'px;left:'+(x0+j*cw+(j===7?20:0))+'px;width:'+cw+'px;display:flex;align-items:center;justify-content:center;font-size:'+h*.36+'px;color:'+(j>=5?'#C9CED6':'#fff')+';'+(j===5||j===6?'font-weight:400':j===0||j===7?'font-weight:500':'')+'">'+v+'</div>';}).join('');
    o+='<div class="sl" style="'+s(h)+';position:absolute;left:'+PX+'px;top:'+y+'px;width:'+PW+'px;height:'+h+'px;background:rgba(201,211,224,.42)"></div><div class="sl" style="'+s(h-4)+';position:absolute;left:'+(PX+2)+'px;top:'+(y+2)+'px;width:'+(PW-4)+'px;height:'+(h-4)+'px;background:#fff;box-shadow:inset 0 -10px 18px rgba(0,0,0,.12);color:#0B0D11;display:flex;align-items:center;justify-content:center"><span class="num" style="font-size:'+h*.5+'px;font-weight:900">'+r.pts+'</span></div>';
    if(lg.spots<n&&i===lg.spots-1)o+='<div class="cut" style="top:'+(y+h+gap/2)+'px"><span>PLAYOFF LINE</span></div>';
  });
  return o;
}
function rowBase(y,i,L0,RW,RKW,h,rank,fs,pad){
  return '<div class="sl" style="'+s(h)+';position:absolute;left:'+L0+'px;top:'+y+'px;width:'+RW+'px;height:'+h+'px;background:'+(i%2?'#1A1F26':'var(--graph)')+'"></div><div class="slr" style="'+s(h)+';position:absolute;left:'+L0+'px;top:'+y+'px;width:'+RKW+'px;height:'+h+'px;background:var(--graph);display:flex;align-items:center;justify-content:center;padding-right:'+pad+'px"><span class="num" style="font-size:'+fs+'px;color:#fff">'+rank+'</span></div>';
}
function nudge(c){return c.nudge?'transform:translate('+c.nudge[0]/2+'px,'+c.nudge[1]/2+'px)':'';}
function scorers(lg){
  var tab=YEAR+' · Regular season · Points';
  var a=H.S.skaters.filter(function(x){return x.part==='regular'&&by[x.team].lg===lg.code&&x.g+x.a>0;});a=leaders(a,10);
  if(!a.length)return none(lg,'Scoring leaders',tab,'No points scored yet');
  var Z=64/60,R=function(v){return Math.round(v*Z);};
  var top=258+(FULL?4:0),h=R(60),gap=6+(FULL?3:0),RW=R(1270),L0=Math.round((1840-RW)/2),RKW=R(96),TW=R(110),xT=L0+RKW,PW=R(96),xP=xT+TW,xN=xP+PW+R(24),NW=R(540),x0=L0+R(880),cw=R(90),PTW=R(110),xPts=L0+RW-PTW,cols=[['GP','gp'],['G','g'],['A','a']];
  var o=BACK+head(lg,'Scoring leaders',tab)+cols.map(function(c,i){return '<div class="lab" style="position:absolute;top:222px;left:'+(x0+i*cw)+'px;width:'+cw+'px;text-align:center">'+c[0]+'</div>';}).join('')+'<div class="lab" style="position:absolute;top:222px;left:'+xPts+'px;width:'+PTW+'px;text-align:center">PTS</div>';
  a.forEach(function(p,i){var y=top+i*(h+gap),TT=p.tied&&tiedText(p.tied),clubs=TT?p.tied.map(function(x){return x.c;}).filter(function(c,k,z){return z.indexOf(c)===k;}):[p.c];
    o+=rowBase(y,i,L0,RW,RKW,h,p.rk,R(30),R(10));
    /* a shared row has the crest of each club in it, with no tile and no photo */
    if(TT)o+='<div style="position:absolute;left:'+xT+'px;top:'+y+'px;width:'+(TW+PW)+'px;height:'+h+'px;display:flex;align-items:center;justify-content:center;gap:'+R(10)+'px">'+clubs.map(function(c){var w=Math.min(R(70),Math.floor((TW+PW-R(30))/clubs.length)-R(10));return crest(c,Math.min(R(44),w),w);}).join('')+'</div>';
    else o+=plate(p.c,xT,y,TW,h,'<div class="scCrest" style="display:flex;align-items:center;'+nudge(p.c)+'">'+crest(p.c,R(44),R(70))+'</div>','-6px 10px')+'<div style="position:absolute;left:'+xP+'px;top:'+y+'px">'+photo(p,PW,h)+'</div>';
    o+='<div class="fitx" data-w="'+NW+'" style="position:absolute;left:'+xN+'px;top:'+y+'px;height:'+h+'px;display:flex;align-items:center;gap:'+R(16)+'px;white-space:nowrap">'+(TT?tiedName(TT,R(36),'var(--lab)'):'<span class="up" style="font-size:'+R(22)+'px;font-weight:400;color:var(--lab);width:'+R(20)+'px;text-align:center">'+esc(p.pos)+'</span><span class="up" style="font-size:'+R(24)+'px;font-weight:600;color:#C9CED6;letter-spacing:.04em">'+esc(p.f)+'</span><span class="up sk" style="font-size:'+R(36)+'px;font-weight:800">'+esc(p.l)+'</span>')+'</div>';
    o+=cols.map(function(cc,j){return '<div class="num" style="position:absolute;top:'+y+'px;height:'+h+'px;left:'+(x0+j*cw)+'px;width:'+cw+'px;display:flex;align-items:center;justify-content:center;font-size:'+(j?R(32):gpSize(TT?TT.gp:p.gp,R(32)))+'px;'+(j===0?'font-weight:500':'')+'">'+(TT&&!j?TT.gp:p[cc[1]])+'</div>';}).join('');
    o+='<div class="sl" style="'+s(h)+';position:absolute;left:'+xPts+'px;top:'+y+'px;width:'+PTW+'px;height:'+h+'px;background:#2E353F;display:flex;align-items:center;justify-content:center"><span class="num" style="font-size:'+R(36)+'px;font-weight:900">'+p.pts+'</span></div>';
  });
  return o;
}
function goalies(lg){
  var tab=YEAR+' · Regular season · Save percentage';
  var a=H.S.goalies.filter(function(x){return x.part==='regular'&&by[x.team].lg===lg.code&&x.gp>=lg.minGP&&x.sa>0&&x.secs>0;}).map(person).map(function(g){g.svs=H.sv(g);g.gas=H.gaa(g);return g;}).sort(function(x,y){return parseFloat(y.svs)-parseFloat(x.svs)||x.gas-y.gas||y.gp-x.gp;}).slice(0,7);
  if(!a.length)return none(lg,'Goaltenders',tab,'No goalie has played '+lg.minGP+' games yet');
  var rk=ranks(a,function(x){return x.svs+'|'+x.gas;}),Z=88/60,R=function(v){return Math.round(v*Z);},F=function(v){return Math.round(v*1.28);};
  var top=258+(FULL?4:0),h=R(60),gap=8+(FULL?4:0),RKW=R(80),TW=R(100),PW=R(86),NW=540,NG=30,SVW=R(108),cols=[['GP','gp',96],['W','w',96],['L','l_',96],['SO','so',96],['GAA','gas',130]],CX=[],CW=0;
  cols.forEach(function(c){CX.push(CW);CW+=c[2];});
  var RW=RKW+TW+PW+R(18)+NW+NG+CW+20+SVW,L0=Math.round((1840-RW)/2),xT=L0+RKW,xP=xT+TW,xN=xP+PW+R(18),x0=xN+NW+NG,xSv=L0+RW-SVW;
  var o=BACK+head(lg,'Goaltenders',tab)+cols.map(function(c,i){return '<div class="lab" style="position:absolute;top:222px;left:'+(x0+CX[i])+'px;width:'+c[2]+'px;text-align:center">'+c[0]+'</div>';}).join('')+'<div class="lab" style="position:absolute;top:222px;left:'+xSv+'px;width:'+SVW+'px;text-align:center">SV%</div>';
  a.forEach(function(p,i){var y=top+i*(h+gap);
    o+=rowBase(y,i,L0,RW,RKW,h,rk[i],F(32),R(10))+plate(p.c,xT,y,TW,h,'<div class="scCrest" style="display:flex;align-items:center;'+nudge(p.c)+'">'+crest(p.c,R(42),R(66))+'</div>','-6px 10px')+'<div style="position:absolute;left:'+xP+'px;top:'+y+'px">'+photo(p,PW,h)+'</div>';
    o+='<div class="fitx" data-w="'+NW+'" style="position:absolute;left:'+xN+'px;top:'+y+'px;height:'+h+'px;display:flex;align-items:center;gap:'+F(16)+'px;white-space:nowrap"><span class="up" style="font-size:'+F(23)+'px;font-weight:400;color:var(--lab);width:'+F(20)+'px;text-align:center">G</span><span class="up" style="font-size:'+F(25)+'px;font-weight:600;color:#C9CED6;letter-spacing:.04em">'+esc(p.f)+'</span><span class="up sk" style="font-size:'+F(38)+'px;font-weight:800">'+esc(p.l)+'</span></div>';
    o+=cols.map(function(cc,j){return '<div class="num" style="position:absolute;top:'+y+'px;height:'+h+'px;left:'+(x0+CX[j])+'px;width:'+cc[2]+'px;display:flex;align-items:center;justify-content:center;font-size:'+F(34)+'px;'+(j===0?'font-weight:500':'')+'">'+p[cc[1]]+'</div>';}).join('');
    o+='<div class="sl" style="'+s(h)+';position:absolute;left:'+xSv+'px;top:'+y+'px;width:'+SVW+'px;height:'+h+'px;background:#2E353F;display:flex;align-items:center;justify-content:center"><span class="num" style="font-size:'+F(38)+'px;font-weight:900">'+p.svs+'</span></div>';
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
html=kind==='standings'?standings(lg):kind==='scoring-leaders'?scorers(lg):kind==='goaltenders'?goalies(lg):teamLeaders(club);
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
(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){fitText(st);document.body.setAttribute('data-ready','1');});
})();
