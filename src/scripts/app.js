
{
/* motor isométrico: cada pieza tiene su volumen sólido y su malla digital */
const G=(id,type,stops,a)=>`<${type}Gradient id="${id}" ${a||''}>${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</${type}Gradient>`;
const R=(id,stops,a)=>G(id,'radial',stops,a||'cx=".4" cy=".35" r=".75"');
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const sh=(c,k)=>'#'+hx(c).map(x=>k<1?x*k:x+(255-x)*(k-1)).map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');
const P=(x,y,z)=>[(x-y)*.866,(x+y)*.5-z];
const f1=n=>Math.round(n*10)/10;
const pp=(x,y,z)=>{const p=P(x,y,z);return f1(p[0])+' '+f1(p[1])};
let PI_=0,TZ=0;const GRD=new Set();
const nx_=()=>Math.min(PI_++,20);
const circ=(r,n=32,a0=0,a1=360)=>{const o=[],full=a1-a0>=360,m=full?n:Math.max(2,Math.round(n*(a1-a0)/360));for(let i=0;i<(full?m:m+1);i++){const a=(a0+(a1-a0)*i/m)*Math.PI/180;o.push([r*Math.cos(a),r*Math.sin(a)])}return o};
const sector=(r,a0,a1,n=40)=>[[0,0],...circ(r,n,a0,a1)];
const rrect=(w,d,r)=>{const a=w/2,b=d/2;if(!r)return [[-a,-b],[a,-b],[a,b],[-a,b]];const o=[];[[a-r,b-r,0],[-a+r,b-r,90],[-a+r,-b+r,180],[a-r,-b+r,270]].forEach(([cx,cy,s])=>{for(let i=0;i<=4;i++){const t=(s+i*22.5)*Math.PI/180;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}});return o};
const wob=(r,k,amp,n=56)=>{const o=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;const q=r+amp*Math.sin(k*t);o.push([q*Math.cos(t),q*Math.sin(t)])}return o};
const wrap=(sol,wir)=>`<g class="pr" style="--i:${nx_()}"><g class="sol">${sol}</g>${wir?`<path class="wir" pathLength="1" d="${wir}"/>`:''}</g>`;
function pr(poly,o){
 const {x=0,y=0,z=0,h=0,c,ts=1,bs=1,rot=0}=o,top=o.top||sh(c,1.14);
 const cr=Math.cos(rot*Math.PI/180),sr=Math.sin(rot*Math.PI/180),L=poly.map(([a,b])=>[a*cr-b*sr,a*sr+b*cr]),n=L.length;
 let A=0;L.forEach((p,i)=>{const q=L[(i+1)%n];A+=p[0]*q[1]-q[0]*p[1]});const s=A>0?1:-1;
 const B=L.map(([a,b])=>P(x+a*bs,y+b*bs,z)),T=L.map(([a,b])=>P(x+a*ts,y+b*ts,z+h)),q=p=>f1(p[0])+' '+f1(p[1]);
 TZ=Math.max(TZ,z+h);
 const fs=[];
 if(h>0)for(let i=0;i<n;i++){const j=(i+1)%n;let ux=(L[j][1]-L[i][1])*s,uy=-(L[j][0]-L[i][0])*s;const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;if(ux+uy<=.02)continue;fs.push({i,j,k:.8+.17*(uy*.92-ux*.38),d:B[i][1]+B[j][1]})}
 fs.sort((a,b)=>a.d-b.d);
 const side=fs.map(f=>{const col=sh(c,f.k);return `<path d="M${q(B[f.i])}L${q(B[f.j])}L${q(T[f.j])}L${q(T[f.i])}Z" fill="${col}" stroke="${col}" stroke-width=".6" stroke-linejoin="round"/>`}).join('');
 const td='M'+T.map(q).join('L')+'Z';
 let gl='';if(o.gl){const xs=T.map(p=>p[0]),ys=T.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);gl=`<ellipse cx="${f1(x0+(x1-x0)*.4)}" cy="${f1(y0+(y1-y0)*.38)}" rx="${f1((x1-x0)*.24)}" ry="${f1((y1-y0)*.17)}" fill="url(#hl)" opacity="${o.gl}"/>`}
 const st=n>10?Math.ceil(n/8):1;let w=td;fs.forEach((f,ix)=>{if(f.i%st===0||ix===0)w+=`M${q(B[f.i])}L${q(T[f.i])}`;w+=`M${q(B[f.i])}L${q(B[f.j])}`});if(fs.length){const lf=fs[fs.length-1];w+=`M${q(B[lf.j])}L${q(T[lf.j])}`}
 return wrap(`${side}<path d="${td}" fill="${top}"${o.op?` opacity="${o.op}"`:''}/>${gl}${o.ex||''}`,o.nowire?'':w);
}
const cy=(x,y,z,r,h,c,o={})=>pr(circ(r,o.n||32),{x,y,z,h,c,...o});
const bx=(x,y,z,w,d,h,c,o={})=>pr(rrect(w,d,o.r||0),{x,y,z,h,c,...o});
const gid=c=>{GRD.add(c);return 'sg'+c.slice(1)};
function sp(x,y,z,r,c){const [a,b]=P(x,y,z);TZ=Math.max(TZ,z+r);return wrap(`<circle cx="${f1(a)}" cy="${f1(b)}" r="${r}" fill="url(#${gid(c)})"/>`,`M${f1(a-r)} ${f1(b)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0M${f1(a-r)} ${f1(b)}a${r} ${f1(r*.4)} 0 0 0 ${2*r} 0`)}
function dm(x,y,z,r,h,c){const [a,b]=P(x,y,z),rx=f1(r*1.2247),ry=f1(r*.7071),H=f1(Math.hypot(h,r*.7071));TZ=Math.max(TZ,z+h);const d=`M${f1(a-rx)} ${f1(b)}A${rx} ${ry} 0 0 0 ${f1(a+rx)} ${f1(b)}A${rx} ${H} 0 0 0 ${f1(a-rx)} ${f1(b)}Z`;return wrap(`<path d="${d}" fill="url(#${gid(c)})"/>`,d+`M${f1(a-rx)} ${f1(b)}A${rx} ${ry} 0 0 1 ${f1(a+rx)} ${f1(b)}`)}
const fl=(x,y,z,svg)=>{const [a,b]=P(x,y,z);return `<g transform="matrix(.866 .5 -.866 .5 ${f1(a)} ${f1(b)})">${svg}</g>`};
const fL=(x,y,z,svg)=>{const [a,b]=P(x,y,z);return `<g transform="matrix(.866 .5 0 1 ${f1(a)} ${f1(b)})">${svg}</g>`};
const fR=(x,y,z,svg)=>{const [a,b]=P(x,y,z);return `<g transform="matrix(.866 -.5 0 1 ${f1(a)} ${f1(b)})">${svg}</g>`};
const deco=svg=>wrap(svg,'');
const arcF=(x,y,z,r)=>{const [a,b]=P(x,y,z),rx=f1(r*1.2247),ry=f1(r*.7071);return `M${f1(a-rx)} ${f1(b)}A${rx} ${ry} 0 0 0 ${f1(a+rx)} ${f1(b)}`};
const byD=a=>a.sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]));
const leaf=(x,y,r,c)=>`<path d="M0 0q6-6 13 0q-7 6-13 0z" fill="${c||'#3f7f33'}" transform="translate(${x} ${y}) rotate(${r})"/>`;

/* superficies */
const ST={board:8,round:7,plate:6,slate:6,tray:8,coaster:4,none:0};
const SURF={
 board:()=>bx(0,0,0,156,112,8,'#7e5029',{r:10,top:'url(#wood)'})+deco(fl(0,0,8,'<path d="M-66-30q40-6 132 2M-70 4q60-8 140 0M-60 34q50-4 120 2" fill="none" stroke="#8f5a2c" stroke-width="2" opacity=".5"/>')),
 round:()=>cy(0,0,0,78,7,'#7e5029',{top:'url(#wood)',n:40}),
 plate:()=>cy(0,0,0,76,6,'#c9c2b4',{top:'url(#cer)',n:40})+deco(fl(0,0,6,'<circle r="58" fill="none" stroke="#e2ddd2" stroke-width="2.5"/>')),
 slate:()=>bx(0,0,0,164,114,6,'#25282a',{top:'url(#slate)'}),
 tray:()=>bx(0,0,0,176,118,8,'#9f2c21',{r:6,top:'#bd3a2b'})+deco(fl(0,0,8.2,'<rect x="-78" y="-50" width="156" height="100" fill="url(#chk)" opacity=".95"/>')),
 coaster:()=>cy(0,0,0,54,4,'#c9b792',{top:'#efe3c9'})+deco(fl(0,0,4.1,'<circle r="44" fill="none" style="stroke:var(--biz)" stroke-width="3"/>')),
 none:()=>''
};

/* comidas */
const A={
pizza:z=>{
 const cut=[-22,26],main=r=>[[0,0],...circ(r,44,cut[1],cut[0]+360)],sl=r=>sector(r,cut[0],cut[1],8),ox=12.5,oy=.5;
 let s=pr(main(66),{z,h:9,c:'#c4813f',top:'#e3aa63'})+pr(main(58),{z:z+9,h:1.4,c:'#9a2914',top:'#b3341d'})+pr(main(55),{z:z+10.4,h:2.4,c:'#e5a338',top:'#f7c75b',gl:.55});
 byD([[60,40],[110,30],[160,42],[208,26],[255,40],[300,34],[150,12],[240,12]].map(([a,r])=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)])).forEach(([x,y])=>s+=cy(x,y,z+12.8,8.5,2.2,'#8f2614',{top:'#c64a2f',n:18,gl:.4}));
 s+=deco(fl(0,0,z+15,leaf(-30,-8,30)+leaf(14,28,-40)+leaf(-6,-38,110)+leaf(30,-20,200)));
 s+=pr(sl(66),{x:ox,y:oy,z:z+3,h:9,c:'#c4813f',top:'#e3aa63'})+pr(sl(58),{x:ox,y:oy,z:z+12,h:1.4,c:'#9a2914',top:'#b3341d'})+pr(sl(55),{x:ox,y:oy,z:z+13.4,h:2.4,c:'#e5a338',top:'#f7c75b',gl:.6});
 s+=cy(ox+36,oy+1,z+15.8,8.5,2.2,'#8f2614',{top:'#c64a2f',n:18,gl:.4});
 return s},
completo:z=>{
 let s=bx(0,0,z,150,46,15,'#c98443',{r:20,top:'#e2a862',gl:.35})+bx(0,0,z+11,166,18,12,'#a2371d',{r:9,top:'#cc5a36',gl:.6})+pr(rrect(132,28,13),{z:z+23,h:5,c:'#6a9a37',top:'#97c455'});
 byD([-56,-38,-20,-2,16,34,52].map((x,i)=>[x,(i%2?5:-5)])).forEach(([x,y],i)=>s+=bx(x,y,z+28,8,8,6,'#b1271a',{top:'#e5503e',rot:i*27}));
 s+=deco(fl(0,0,z+35,'<path d="M-60 0l10-7 10 7 10-7 10 7 10-7 10 7 10-7 10 7 10-7 10 7 10-7 10 7" fill="none" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'));
 TZ=Math.max(TZ,z+36);return s},
burger:z=>{
 let s=cy(0,0,z,46,11,'#c27b3b',{top:'#dfa15a'})+cy(0,0,z+11,50,12,'#4f2814',{top:'#6c3b1e',gl:.3})+bx(0,0,z+23,84,84,2.4,'#eda52a',{rot:20,top:'#ffcd50'})+cy(0,0,z+25.4,40,4,'#bf3226',{top:'#e3584a'})+pr(wob(51,9,5),{z:z+29.4,h:4,c:'#4f8b2d',top:'#86c052'});
 s+=dm(0,0,z+33.4,46,34,'#d48a43');
 const [a,b]=P(0,0,z+33.4);s+=deco([[-26,-14],[-8,-24],[12,-20],[28,-10],[-16,-4],[4,-8],[20,0],[-30,4]].map(([x,y],i)=>`<ellipse cx="${f1(a+x)}" cy="${f1(b+y-12)}" rx="3" ry="1.6" fill="#fbf1d6" transform="rotate(${i*23-40} ${f1(a+x)} ${f1(b+y-12)})"/>`).join(''));
 return s},
empanada:z=>{
 let s=cy(48,-52,z,17,10,'#e8e2d6',{top:'#9b2617',n:24})+deco(fl(48,-52,z+10.2,'<g fill="#5f9b3c"><circle cx="-6" cy="2" r="2.2"/><circle cx="5" cy="-4" r="2.2"/></g><g fill="#fff3e2"><circle cx="2" cy="5" r="2"/><circle cx="-3" cy="-6" r="2"/></g>'));
 const emp=(x,y,k)=>{const pg=circ(46*k,28,70,250),cr=[...Array(13)].map((_,i)=>{const a=(74+i*14)*Math.PI/180;return [x+45*k*Math.cos(a),y+45*k*Math.sin(a)]}),bk=cr.filter(([px,py])=>px+py<x+y),fr=cr.filter(([px,py])=>px+py>=x+y);let t='';byD(bk).forEach(([px,py])=>t+=sp(px,py,z+4.5*k,5.6*k,'#d99a4e'));t+=pr(pg,{x,y,z,h:9*k,c:'#c07c39',top:'#dca15a',ts:.96})+pr(pg,{x,y,z:z+9*k,h:8*k,c:'#cd8a42',top:'#e2a95f',bs:.96,ts:.76})+pr(pg,{x,y,z:z+17*k,h:7*k,c:'#d99a4f',top:'#efbd72',bs:.76,ts:.38,gl:.8});byD(fr).forEach(([px,py])=>t+=sp(px,py,z+4.5*k,5.6*k,'#e0a255'));return t};
 return s+emp(-30,-36,.74)+emp(16,12,1)},
sushi:z=>{
 let s=cy(54,-34,z,14,4,'#e9e4da',{top:'#2a1407',n:22});
 const mk=(x,y)=>cy(x,y,z,15,16,'#17221c',{top:'#22332a',n:26})+cy(x,y,z+16,12.4,.8,'#e6e1d6',{top:'#fbf8f1',n:22,nowire:1})+cy(x,y,z+16.8,5,1.4,'#e0602f',{top:'#ff8a5c',n:16,nowire:1})+bx(x+7,y-1,z+16.8,3,6,1.4,'#5d8e2c',{nowire:1});
 byD([[-36,-16],[2,-16],[-36,22],[2,22]]).forEach(([x,y])=>s+=mk(x,y));
 s+=bx(52,12,z,34,16,9,'#e6e2d7',{r:7,top:'#f8f5ee'})+bx(52,12,z+9,38,19,4.5,'#d95f33',{r:8,top:'#ff8e5c',gl:.6,ex:''});
 s+=deco(fl(52,12,z+13.6,'<path d="M-12-7l4 14M-4-8l4 16M4-8l4 16M12-7l3 13" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>'));
 s+=bx(-4,50,z,124,3.6,3.6,'#c99659',{rot:-6})+bx(2,56,z,124,3.6,3.6,'#b9864b',{rot:-6});
 return s},
papas:z=>{
 let s=pr(rrect(58,46,4),{x:-6,y:-8,z,h:52,c:'#c4321f',top:'#3d0f09',ts:1.2});
 byD([[-30,-28,58,10],[-16,-30,66,-6],[-2,-28,54,20],[12,-30,62,4],[-34,-14,50,-12],[-20,-14,70,8],[-6,-16,60,-18],[8,-14,56,14],[18,-18,48,-4],[-28,0,46,16],[-12,0,58,-8],[4,-2,52,6],[16,2,44,-14]]).forEach(([x,y,h,r])=>s+=bx(x,y,z+46,6,6,h-24,'#e8a92f',{top:'#ffe08a',rot:r}));
 s+=deco(fL(-30,22,z+38,'<rect width="44" height="20" rx="3" style="fill:var(--biz)"/><text x="22" y="14.5" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" font-weight="700" fill="#fff">PV</text>'));
 s+=cy(56,42,z,13,9,'#ece6da',{top:'#c22a1a',n:22});
 return s},
cono:z=>{
 let s=cy(0,0,z,18,14,'#e3dccf',{top:'#3a2a20',n:28});
 s+=pr(circ(22,30),{z:z+12,h:58,c:'#cf9149',top:'#e3ad6a',bs:.12});
 s+=deco(`<path fill="none" stroke="#9e6127" stroke-width="1.5" opacity=".8" d="${[24,36,48,60].map(t=>arcF(0,0,z+t,2.6+19.4*(t-12)/58)).join('')}${[-30,5,40,75,110].map(a=>{const r=a*Math.PI/180,[x1,y1]=P(0,0,z+14),[x2,y2]=P(22*Math.cos(r),22*Math.sin(r),z+68);return `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`}).join('')}"/>`);
 s+=sp(0,0,z+82,23,'#e59a52');
 const [a,b]=P(0,0,z+82);s+=deco(`<path d="M${f1(a-18)} ${f1(b+12)}q4 14 8 2q3 10 7 0q5 16 9 2q3 8 6-2" fill="#e59a52"/>`);
 s+=sp(0,0,z+110,20,'#6a3b22');
 const [c,d]=P(0,0,z+110);s+=deco([[-10,-10,'#fff',30],[6,-14,'#ee9e70',-10],[-2,-2,'#9db68f',-20],[10,-2,'#fff',40],[-14,2,'#ee9e70',10],[2,-18,'#f4c9d6',60]].map(([x,y,col,r])=>`<rect x="${f1(c+x)}" y="${f1(d+y)}" width="7" height="2.6" rx="1.3" fill="${col}" transform="rotate(${r} ${f1(c+x)} ${f1(d+y)})"/>`).join(''));
 return s},
cafe:z=>{
 const X=-12,Y=-14,H=46,k=z0=>.78+.22*z0/H;
 let s=pr(circ(22,34),{x:X,y:Y,z,h:H,c:'#efebe2',top:'#ffffff',bs:.78,gl:.3});
 s+=pr(circ(22.8,34),{x:X,y:Y,z:z+13,h:17,c:'#b98a56',top:'none',bs:k(13),ts:k(30),nowire:1})+pr(circ(23,34),{x:X,y:Y,z:z+19,h:4,c:'#7a4b2a',top:'none',bs:k(19),ts:k(23),nowire:1});
 s+=cy(X,Y,z+H,23.6,3,'#e6e1d6',{top:'#f6f3ec',n:34})+pr(circ(21,34),{x:X,y:Y,z:z+H+3,h:4,c:'#ebe6dc',top:'#f9f7f2',ts:.86})+deco(fl(X,Y,z+H+7,'<rect x="6" y="-3" width="8" height="4" rx="2" fill="#3b2213"/>'));
 s+=cy(-34,38,z,15,4.5,'#b9783a',{top:'#d39a55',n:26})+deco(fl(-34,38,z+4.6,'<g fill="#3b2213"><circle cx="-5" cy="-3" r="2"/><circle cx="4" cy="-6" r="1.8"/><circle cx="6" cy="4" r="2"/><circle cx="-3" cy="6" r="1.7"/></g>'));
 s+=cy(-4,50,z,15,4.5,'#b9783a',{top:'#d39a55',n:26})+deco(fl(-4,50,z+4.6,'<g fill="#3b2213"><circle cx="-6" cy="2" r="2"/><circle cx="3" cy="-5" r="1.8"/><circle cx="5" cy="5" r="1.9"/><circle cx="-1" cy="-1" r="1.5"/></g>'));
 return s},
torta:z=>{
 const ax=36,ay=21,w=r=>sector(r,180,240,14);let zz=z,s='';
 s+=bx(42,-44,z,62,6,2,'#a9adb2',{rot:-30,top:'#d4d7db'});
 [[13,'#dcae67','#e8c27f'],[4,'#f3e9d7','#fbf4e6'],[4,'#bb2c40','#d84a5c'],[13,'#dcae67','#e8c27f'],[6,'#f6dcdf','#fff4f5']].forEach(([h,c,t],i)=>{s+=pr(w(72),{x:ax,y:ay,z:zz,h,c,top:t,gl:i===4?.5:0});zz+=h});
 s+=deco(fl(ax,ay,zz+.2,'<path d="M-60-20q6 6 12 0t12 0t12 0t12 0" transform="rotate(210)" fill="none" stroke="#c9364b" stroke-width="2.5" stroke-linecap="round"/>'));
 s+=dm(-8,-5,zz,11,9,'#fff7f2')+sp(-8,-5,zz+14,8.5,'#d1263a');
 const [a,b]=P(-8,-5,zz+22);s+=deco(`<path d="M${f1(a)} ${f1(b)}l-6-5 6 1 1-6 3 6 6-1-5 5z" fill="#3f8a3a"/>`);
 return s},
schop:z=>{
 const [h1x,h1y]=P(20,-20,z+60),[h2x,h2y]=P(18,-18,z+16);
 let s=deco(`<path d="M${f1(h1x)} ${f1(h1y)}C${f1(h1x+30)} ${f1(h1y-4)} ${f1(h2x+30)} ${f1(h2y+4)} ${f1(h2x)} ${f1(h2y)}" fill="none" stroke="#d9cfb8" stroke-width="9" stroke-linecap="round" opacity=".9"/>`);
 s+=pr(circ(27,34),{z,h:72,c:'#d38410',top:'#f0c45c',bs:.84});
 const [a,b]=P(0,0,z+36);s+=deco(`<rect x="${f1(a-24)}" y="${f1(b-30)}" width="5" height="58" rx="2.5" fill="#fff" opacity=".28"/><g fill="#fff3c8" opacity=".85">${[[-6,22],[8,8],[14,26],[-12,0],[4,-14],[12,-24],[-4,-28]].map(([x,y])=>`<circle cx="${f1(a+x)}" cy="${f1(b+y)}" r="2.2"/>`).join('')}</g>`);
 s+=cy(0,0,z+72,28,7,'#efe2c4',{top:'#fff9ec',n:32})+dm(0,0,z+79,27,11,'#fff6e4');
 return s},
pan:z=>{
 /* panera: paño de lino, baguettes cruzadas, marraquetas, un pan amasado y hallullas apiladas */
 const el=(rx,ry,n=30)=>circ(1,n).map(([u,v])=>[u*rx,v*ry]),Q=(x,y,zz)=>P(x,y,zz);
 let s=pr(el(64,46,40),{x:-4,y:-2,z,h:1.4,c:'#e3d6bd',top:'#f4ecdc',rot:-10,nowire:1});
 s+=deco(fl(-4,-2,z+1.5,'<g transform="rotate(-10)" fill="none" stroke="#c2563e" stroke-width="2.2" opacity=".55"><path d="M-58-14h116M-60-8h120M-58 14h116M-60 20h120"/></g>'));
 const sc=(x,y,zz,ang,len,n)=>{let d='';const c=Math.cos(ang*Math.PI/180),si=Math.sin(ang*Math.PI/180);for(let i=0;i<n;i++){const t=(i-(n-1)/2)/(n)*len*1.7,[x1,y1]=Q(x+c*(t-5)-si*4,y+si*(t-5)+c*4,zz),[x2,y2]=Q(x+c*(t+5)+si*4,y+si*(t+5)-c*4,zz);d+=`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`}return deco(`<path d="${d}" fill="none" stroke="#f6d79a" stroke-width="2.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#a75f22" stroke-width="1" stroke-linecap="round" transform="translate(0 1.3)" opacity=".7"/>`)};
 const bag=(x,y,ang)=>pr(el(50,9.5,30),{x,y,z:z+1.4,h:15,c:'#bf7330',top:'#dc994a',ts:.56,rot:ang,gl:.45})+sc(x,y,z+16.4,ang,40,4);
 s+=bag(-8,-38,4)+bag(-12,-17,4);
 const marr=(x,y)=>{let m=dm(x-9,y-5,z+1.4,13,15,'#cf853b')+dm(x+9,y+5,z+1.4,13,15,'#d99247');const [a,b]=Q(x,y,z+15);return m+deco(`<path d="M${f1(a-15)} ${f1(b-1)}q15 -8 30 1" fill="none" stroke="#8d4f1d" stroke-width="2.6" stroke-linecap="round"/><g fill="#fbf1dc" opacity=".85"><circle cx="${f1(a-10)}" cy="${f1(b-8)}" r="1.3"/><circle cx="${f1(a+9)}" cy="${f1(b-6)}" r="1.1"/><circle cx="${f1(a+2)}" cy="${f1(b+4)}" r="1"/></g>`)};
  s+=dm(-38,26,z+1.4,21,20,'#b8763a');
 {const [a,b]=Q(-38,26,z+21);s+=deco(`<g fill="none" stroke="#f3e6cc" stroke-width="2.4" stroke-linecap="round" opacity=".9"><path d="M${f1(a-9)} ${f1(b-2)}l18 4M${f1(a+2)} ${f1(b-7)}l-4 10"/></g><g fill="#fffaf0" opacity=".55"><circle cx="${f1(a-14)}" cy="${f1(b-5)}" r="1.6"/><circle cx="${f1(a+12)}" cy="${f1(b-1)}" r="1.4"/><circle cx="${f1(a+5)}" cy="${f1(b+6)}" r="1.2"/><circle cx="${f1(a-6)}" cy="${f1(b+5)}" r="1.1"/></g>`)}
 s+=marr(2,30);
 [[50,4,0],[53,1,6],[49,5,12]].forEach(([x,y,dz],i)=>{s+=cy(x,y,z+1.4+dz,17,6,'#cf9452',{top:'#efcd92',n:30,gl:i===2?.35:0})});
 s+=deco(fl(49,5,z+19.6,'<g fill="#b47838"><circle cx="-6" cy="-4" r="1.3"/><circle cx="0" cy="-6" r="1.3"/><circle cx="6" cy="-4" r="1.3"/><circle cx="-6" cy="3" r="1.3"/><circle cx="0" cy="1" r="1.3"/><circle cx="6" cy="3" r="1.3"/></g>'));
 s+=deco(`<g fill="#fffaf0" opacity=".7">${[[-60,30],[-8,40],[52,4],[58,-40],[-64,-36],[14,48]].map(([x,y])=>{const [a,b]=Q(x,y,z+1.6);return `<circle cx="${f1(a)}" cy="${f1(b)}" r="1.5"/>`}).join('')}</g>`);
 return s}
};

const F={
pizza:{n:'Pizza',a:'La pizza',el:'la pizza',biz:'bistro',t:'Mesa 12',tn:'El garzón toma el pedido en la mesa 12.',pr:'El horno',tot:'$12.900',pay:'Débito',ing:['Harina','Mozzarella','Salsa'],lv:[[82,79],[64,55],[70,66]],hot:1,surf:'round'},
completo:{n:'Completo',a:'El completo',el:'el completo',biz:'comida',t:'Mostrador',tn:'Queda en el mostrador, con su número.',pr:'La plancha',tot:'$3.900',pay:'Crédito',ing:['Pan','Vienesa','Palta'],lv:[[74,72],[60,58],[48,41]],hot:1,surf:'tray'},
burger:{n:'Hamburguesa',a:'La hamburguesa',el:'la hamburguesa',biz:'pos',t:'Para llevar',tn:'Sale como pedido para llevar, con su número.',pr:'La plancha',tot:'$7.490',pay:'Débito',ing:['Carne','Pan','Queso'],lv:[[68,61],[72,70],[58,54]],hot:1,surf:'tray'},
empanada:{n:'Empanada',a:'La empanada',el:'la empanada',biz:'grande',t:'Mesa 7',tn:'Queda a nombre de la mesa 7.',pr:'La cocina',tot:'$3.200',pay:'Efectivo',ing:['Masa','Pino','Cebolla'],lv:[[70,67],[64,58],[52,47]],hot:1,surf:'plate'},
sushi:{n:'Sushi',a:'El sushi',el:'el sushi',biz:'sushi',t:'Delivery',tn:'Sale por delivery, con la dirección del cliente.',pr:'La barra',tot:'$14.900',pay:'Crédito',ing:['Arroz','Salmón','Nori'],lv:[[76,70],[62,51],[58,55]],hot:0,surf:'slate'},
papas:{pl:1,n:'Papas fritas',a:'Las papas',el:'las papas',biz:'truck',t:'Ventanilla',tn:'Queda en la ventanilla, con su número.',pr:'La freidora',tot:'$3.500',pay:'Débito',ing:['Papas','Aceite','Sal'],lv:[[80,72],[66,63],[50,49]],hot:1,surf:'tray'},
cono:{n:'Helado',a:'El helado',el:'el helado',biz:'heladeria',t:'Vitrina',tn:'Queda en la vitrina, con su número.',pr:'El mesón de helados',tot:'$4.200',pay:'Débito',ing:['Leche','Lúcuma','Cacao'],lv:[[66,60],[52,44],[58,54]],hot:0,surf:'none'},
cafe:{n:'Café',a:'El café',el:'el café',biz:'cafe',t:'Para llevar',tn:'Sale para llevar, con el nombre en el vaso.',pr:'La barra de café',tot:'$5.800',pay:'Débito',ing:['Café','Leche','Galletas'],lv:[[70,68],[62,56],[44,40]],hot:1,surf:'board'},
torta:{n:'Torta',a:'La torta',el:'la torta',biz:'cafeteria',t:'Mesa 5',tn:'Queda a nombre de la mesa 5.',pr:'La vitrina de pastelería',tot:'$4.600',pay:'Crédito',ing:['Harina','Crema','Frutillas'],lv:[[72,70],[60,52],[46,40]],hot:0,surf:'plate'},
schop:{n:'Schop',a:'El schop',el:'el schop',biz:'pub',t:'Barra',tn:'Queda en la barra, a nombre del cliente.',pr:'La barra',tot:'$3.900',pay:'Crédito',ing:['Barril','Vasos','Limón'],lv:[[80,77],[66,65],[44,42]],hot:0,surf:'coaster'},
pan:{n:'Pan',a:'El pan',el:'el pan',biz:'minimarket',t:'Caja 2',tn:'Queda en la caja 2, leído con el lector de código.',pr:'La panadería',tot:'$1.900',pay:'Efectivo',ing:['Harina','Levadura','Sal'],lv:[[78,76],[52,51],[66,65]],hot:1,surf:'board'}
};
const BIZ={
 bistro:{name:'Bistro La Tranquera',mono:'LT',rubro:'Restaurante',un:'un restaurante',c:'#7a2e2a',f:"'Playfair Display',serif",demo:1},
 grande:{name:'Hotel Puerto Azul',mono:'PA',rubro:'Hotel y restaurante',un:'un hotel con restaurante',c:'#1f4e79',f:"'Bebas Neue',sans-serif",demo:1},
 comida:{name:'Sanguchería Chillán',mono:'SC',rubro:'Sanguchería',un:'una sanguchería',c:'#b83224',f:"'Alfa Slab One',serif",demo:1},
 pos:{name:'Kiosco Express San Miguel',mono:'KE',rubro:'Comida rápida',un:'un local de comida rápida',c:'#a86d10',f:"'Bebas Neue',sans-serif",demo:1},
 sushi:{name:'Sushi Pacífico',mono:'SP',rubro:'Sushi y delivery',un:'un sushi con delivery',c:'#a8322d',f:"'Righteous',sans-serif",demo:0},
 truck:{name:'Carro Papas del Valle',mono:'PV',rubro:'Food truck',un:'un carro de comida',c:'#d0501c',f:"'Kaushan Script',cursive",demo:0},
 heladeria:{name:'Heladería Glacé Andino',mono:'GA',rubro:'Heladería',un:'una heladería',c:'#b8486f',f:"'Pacifico',cursive",demo:1},
 cafe:{name:'Café de la Plaza',mono:'CP',rubro:'Cafetería',un:'una cafetería',c:'#5b3a29',f:"'DM Serif Display',serif",demo:0},
 cafeteria:{name:'Pastelería Dulce Amanecer',mono:'DA',rubro:'Pastelería',un:'una pastelería',c:'#9c4f6a',f:"'Pacifico',cursive",demo:1},
 pub:{name:'Pub La Oficina',mono:'LO',rubro:'Pub y bar',un:'un pub',c:'#7f3a12',f:"'Rye',serif",demo:1},
 minimarket:{name:'Mini Market Don Pepe',mono:'DP',rubro:'Minimarket',un:'un minimarket',c:'#2e6b34',f:"'Righteous',sans-serif",demo:1}
};
const ORDER=['pizza','completo','burger','empanada','sushi','papas','cono','cafe','torta','schop','pan'];

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const STEPS=[
 {l:'Vender',m:'Punto de venta táctil',t:'Botones grandes, combos y modificadores. Se cobra en segundos.',s:'Vendido'},
 {l:'Atender',m:'Mesas y salón',t:'Cada pedido tiene su cuenta y su estado, a la vista de todos.',s:'A nombre'},
 {l:'Preparar',m:'Cocina y KDS',t:'La comanda llega sola a la pantalla de preparación, con su tiempo.',s:'En preparación'},
 {l:'Cobrar',m:'Caja y arqueo',t:'Cada pago entra al turno. Al cerrar, el arqueo ya está hecho.',s:'Pagado'},
 {l:'Documentar',m:'Facturación electrónica',t:'La boleta o factura sale al SII desde la misma venta.',s:'Boleta OK'},
 {l:'Abastecer',m:'Inventario y recetas',t:'Cada producto tiene receta. Venderlo descuenta sus insumos.',s:'Descontado'},
 {l:'Cerrar',m:'Informes y finanzas',t:'Ventas por hora, producto y turno, listas al cierre.',s:'Cerrado'}
];
/* Forma de /public/landing-stats/ y del plan de /public/landing-config/: en el sitio real llegan de la API. */
const STATS={available:true,businesses:24,branches:31,orders_processed:48210,orders_last_30_days:6120,kitchen_tickets:36904,since:'2026-03-01',
 modules:[{module:'pos',label:'Punto de venta táctil',branches:31},{module:'billing',label:'Facturación electrónica',branches:27},{module:'cash',label:'Caja y arqueo',branches:26},{module:'kds',label:'Cocina y KDS',branches:22},{module:'tables',label:'Mesas y salón',branches:17},{module:'stock',label:'Inventario y recetas',branches:15}]};
const PLAN={plan_id:'frig',display_name:'Plan Frig',description:'La gestión completa, con un precio por negocio y no por módulo.',price_uf:null,features:STEPS.map(s=>s.m),integration_uf:null};
let RLK={},INK=1,introOn=false,introDone=true,introA=0,lastIn=0,goT=0,gT0=0,wA=0,tsT=0;
let gen=true,food='pizza',step=0,sec=-1,tk=184,picked=false,cyc=0,lastV=0,note='';
/* módulos que cada negocio usa de partida: Vender siempre va; el resto se prende o se apaga */
const MODS={bistro:[0,1,2,3,4,5,6],grande:[0,1,2,3,4,5,6],comida:[0,1,2,3,4,6],pos:[0,3,4,5,6],sushi:[0,1,2,3,4,5,6],truck:[0,3,6],heladeria:[0,1,3,4,5,6],cafe:[0,1,2,3,4,6],cafeteria:[0,1,3,4,5,6],pub:[0,1,3,4,5,6],minimarket:[0,1,3,4,5,6]};
const modOn={};
const mset=()=>{const k=gen?'gen':F[food].biz;if(!modOn[k])modOn[k]=new Set(MODS[k]||[0,1,2,3,4,5,6]);return modOn[k]};
const isOn=i=>i===0||mset().has(i);
const vis=()=>{let v=step;while(v>0&&!isOn(v))v--;return v};
const nextOn=i=>{for(let j=i+1;j<7;j++)if(isOn(j))return j;return -1};
/* cómo se atiende según el negocio */
const KIND=t=>/^Mesa/.test(t)?'mesa':t==='Delivery'?'delivery':t==='Barra'?'barra':/^Caja/.test(t)?'caja':'numero';
const ATN={mesa:{m:'Mesas y salón',t:'Cada mesa tiene su cuenta y su estado, a la vista de todos.'},delivery:{m:'Delivery y despacho',t:'El pedido guarda la dirección y avisa cuando sale con el repartidor.'},numero:{m:'Pedidos con número',t:'Cada pedido recibe su número y se llama por pantalla cuando está listo.'},barra:{m:'Barra y cuentas abiertas',t:'La cuenta queda abierta a nombre del cliente y suma cada ronda.'},caja:{m:'Cajas y lector de código',t:'Cada caja lee el código de barras y suma sin teclear.'}};
const stepInfo=i=>{const s=STEPS[i];if(i!==1)return s;const a=ATN[KIND(F[food].t)];return {...s,m:a.m,t:a.t}};
try{const f=localStorage.getItem('frig-food');if(F[f]){food=f;picked=true}}catch(e){}
const stage=$('#stage'),scenes=[...stage.children],N=10,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#track').innerHTML=['inicio'].concat(STEPS.map((_,i)=>'paso-'+(i+1))).concat(['clientes','el-plan']).map(id=>`<div class="snap" id="${id}"></div>`).join('');
$('#foods').innerHTML=ORDER.map(k=>`<button type="button" data-food="${k}" style="--c:${BIZ[F[k].biz].c}"><i></i>${F[k].n}</button>`).join('');
$('#rail').innerHTML=STEPS.map((s,i)=>`<button type="button" data-go="${i+1}">${i+1}<span> ${s.l}</span></button>`).join('')+'<div class="tok"><span></span></div>';
const symSrc=$('.brand img').src,wm=$('.brand svg').outerHTML;
const B=()=>BIZ[F[food].biz];
function theme(){const b=B(),r=document.documentElement.style;r.setProperty('--biz',b.c);r.setProperty('--bizf',b.f);r.setProperty('--glow',b.c);r.setProperty('--hc',gen?FRIGC:b.c);const h=$('#hb-name');if(h)h.textContent=`${F[food].n} en ${b.name}`;if(typeof heroOn==='function'&&$('#hbg .hf'))heroOn()}
const SECH=['#inicio','#paso-1','#indicadores','#el-plan'];
function navSync(s,p){const seg=$('.seg');if(!seg)return;try{if(s>=0&&SECH[s]&&location.hash!==SECH[s]&&history.replaceState)history.replaceState(null,'',SECH[s])}catch(e){}let cur=null;seg.querySelectorAll('a').forEach(a=>{const on=+a.dataset.sec===s;if(on){a.setAttribute('aria-current','true');cur=a}else a.removeAttribute('aria-current')});const k=seg.querySelector('s');if(cur){k.style.width=cur.offsetWidth+'px';k.style.transform=`translateX(${cur.offsetLeft}px)`;k.style.opacity=1}else k.style.opacity=0;$('header').style.setProperty('--hp',Math.max(0,Math.min(1,p/(N-1))).toFixed(3))}
function restart(el){if(!el)return;el.classList.remove('live');void el.offsetWidth;el.classList.add('live')}
/* portada: caso general (identidad de Frig) o el rubro que eligió la persona */
const FRIGC='#e0703f';
const CASES={gen:{u:'cualquier local de comida',l:'General',m:'Todo incluido: prendes lo que usas'},bistro:{u:'un restaurante',l:'Restaurante',m:'Salón con mesas, cocina y bodega'},pub:{u:'un bar',l:'Bar',m:'Barra con cuentas abiertas, sin cocina'},grande:{u:'un hotel',l:'Hotel',m:'Salón, cocina y bodega completos'},cafe:{u:'una cafetería',l:'Cafetería',m:'Barra, mesas y cocina'},pos:{u:'un punto de venta',l:'Punto de venta',m:'Venta rápida en caja, sin mesas'},sushi:{u:'un delivery',l:'Delivery',m:'Despacho a domicilio y cocina con recetas'},truck:{u:'un food truck',l:'Food truck',m:'Venta, caja y cierre del día'},comida:{u:'una sanguchería',l:'Sanguchería',m:'Mesón y cocina, sin bodega'},cafeteria:{u:'una pastelería',l:'Pastelería',m:'Vitrina con bodega, sin cocina'},heladeria:{u:'una heladería',l:'Heladería',m:'Mesón con bodega, sin cocina'},minimarket:{u:'un minimarket',l:'Minimarket',m:'Caja e inventario por producto'}};
const CK=Object.keys(CASES),foodOf=bz=>ORDER.find(k=>F[k].biz===bz);
const ML=['Venta','Atención','Cocina','Caja','Boletas','Inventario','Informes'];
const MI=['<rect x="3" y="2.5" width="10" height="7" rx="1.2"/><path d="M5 13.5h6M8 9.5v4"/>','<path d="M2 6h12M4 6v7M12 6v7M6.5 6V3.5h3V6"/>','<path d="M3 7h10v3.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM1.5 7h13M6 4.5c0-1 1-1 1-2M9.5 4.5c0-1 1-1 1-2"/>','<rect x="2" y="7" width="12" height="6.5" rx="1"/><path d="M4.5 7V3.5h7V7M6.5 10.2h3"/>','<path d="M4 1.5h8v13l-2-1.3-2 1.3-2-1.3-2 1.3zM6 5h4M6 8h4"/>','<path d="M2.5 5 8 2l5.5 3v6.5L8 14.5l-5.5-3zM2.5 5 8 8l5.5-3M8 8v6.5"/>','<path d="M2.5 13.5h11M4.5 13.5V9M8 13.5V4M11.5 13.5V7"/>'];
const mic=i=>`<svg viewBox="0 0 16 16" aria-hidden="true">${MI[i]}</svg>`;
const modsOf=bz=>[...(modOn[bz]||new Set(MODS[bz]||[0,1,2,3,4,5,6]))].sort((a,b)=>a-b);
var lastTk=null;
/* el papel anterior se corta y cae; el nuevo sale impreso */
function tkCut(htk){
 const sl=htk.parentNode;if(!sl||!htk.offsetHeight||!htk.cloneNode)return;
 const c=htk.cloneNode(true);c.removeAttribute('id');c.classList.remove('rpA','rpB');c.classList.add('tkold');c.setAttribute('aria-hidden','true');
 c.style.cssText=`position:absolute;left:${htk.offsetLeft}px;top:${htk.offsetTop}px;width:${htk.offsetWidth}px;height:${htk.offsetHeight}px;min-height:0;margin:0`;
 sl.appendChild(c);setTimeout(()=>c.remove(),1300);
 const nx=htk.classList.contains('rpA')?'rpB':'rpA';htk.classList.remove('rpA','rpB');htk.style.transform='';void htk.offsetWidth;htk.classList.add(nx);
}
function tkHTML(gen,d,b,no){return gen?`<div class="feed"><img class="sym" src="${symSrc}" alt="">${wm}<p class="c gk">Gestión gastronómica</p><div class="rule"></div><div class="row"><span>Ticket #0001</span><span>Bienvenida</span></div><div class="row" style="margin-top:6px"><span>7 módulos</span><span>1 plan</span></div><div class="row k"><span>Todo incluido</span><span>19:40</span></div><div class="rule"></div><p class="c"><span class="stamp">Listo para ti</span></p><div class="rule"></div><p class="c gl">Restaurantes, bares, hoteles y más</p></div>`
  :`<div class="feed"><div class="bizhead"><span class="mono">${esc(b.mono)}</span><div><div class="bizname">${esc(b.name)}</div><div class="bizrub">${esc(b.rubro)}</div></div></div><div class="rule"></div><div class="row rt"><span>Ticket #${no}</span><span>${esc(d.t)}</span></div><div class="row" style="margin-top:6px"><span>1 × ${esc(d.n)}</span><span>${esc(d.tot)}</span></div><div class="row k"><span>${esc(d.pay)}</span><span>19:40</span></div><div class="rule"></div><p class="c"><span class="stamp">Pedido tomado</span></p><div class="rule"></div><div class="by"><span>Gestionado con</span>${wm}</div></div>`}
/* alto fijo de la comanda: se mide la más alta de todas para que nada se mueva al cambiar */
let tkMax=0,tkX=0,harmH=0;
function tkLock(htk){if(!htk.style)return;htk.style.minHeight=tkMax?(tkMax+tkX)+'px':''}
/* impresora con comanda y pantalla KDS del mismo porte: mismo ancho por CSS y mismo alto aquí */
function harm(reset){const pr=$('.hright .printer'),md=$('#model'),ht=$('#htk');if(!pr||!md||!md.querySelector||!ht||!ht.style)return;const sc=md.querySelector('.kscr');if(!sc||!sc.style)return;
 if(reset)harmH=0;sc.style.minHeight='';tkX=0;tkLock(ht);
 const ph=Number(pr.offsetHeight)+10,mh=Number(md.offsetHeight);if(!(ph>10&&mh>0))return;
 harmH=Math.max(harmH,ph,mh);
 if(harmH>mh)sc.style.minHeight=(Number(sc.offsetHeight)+harmH-mh)+'px';
 if(harmH>ph){tkX=Math.round(harmH-ph);tkLock(ht)}}
function measureTk(){
 const htk=$('#htk');if(!htk||!htk.cloneNode||!htk.parentNode||!htk.offsetWidth)return;
 const c=htk.cloneNode(false);c.removeAttribute('id');c.style.cssText='position:absolute;visibility:hidden;left:0;top:0;min-height:0;animation:none;width:'+htk.offsetWidth+'px';htk.parentNode.appendChild(c);
 let m=0;CK.forEach(k=>{const g=k==='gen',fk=g?food:foodOf(k),d=F[fk],b=BIZ[d.biz];c.classList.toggle('gen',g);c.style.setProperty('--bizf',b.f);c.style.setProperty('--biz',b.c);c.innerHTML=tkHTML(g,d,b,'0000');m=Math.max(m,c.offsetHeight)});
 c.remove();if(m){tkMax=Math.ceil(m);tkLock(htk);harm(true);fit(true)}
}
function hero(){
 const d=F[food],b=B(),bz=gen?'gen':d.biz,cs=CASES[bz],on=modsOf(bz),no=String(tk).padStart(4,'0');
 $('#hero-h').textContent=gen?'Frig, gestión gastronómica':`Frig para ${cs.u}`;
 $('#hero-go .hst2').textContent=gen?'Baja y entra a ver cómo funciona':`Baja y entra a ${b.name}`;
 const htk=$('#htk');if(typeof lastTk!=='undefined'&&lastTk!==null&&lastTk!==bz+food&&htk.innerHTML)tkCut(htk);lastTk=bz+food;
 htk.classList.toggle('gen',gen);
 htk.innerHTML=tkHTML(gen,d,b,no);tkLock(htk);
 [...$('#htk .feed').children].forEach((c,i)=>c.style.animationDelay=(0.9+i*0.08)+'s');
 model();shelfSync();heroScene();
}
let kdsT=null,kdsT2=null,kch=1;
function model(){
 const bz=gen?'gen':F[food].biz,cs=CASES[bz],on=modsOf(bz),fk=gen?null:foodOf(bz);
 const sub=i=>i===1&&fk?ATN[KIND(F[fk].t)].m:STEPS[i].m;
 const html=`<div class="khd"><span class="kdot"></span><span class="mk">KDS · Modelo de negocio</span><span class="kclk">19:40</span></div><p class="mt">${esc(cs.l)}</p><p class="mn"><b>${on.length}</b> de 7 módulos activos</p><ul>${ML.map((l,i)=>{const o=on.includes(i);return `<li class="${o?'on':''}" data-m="${i}" style="--k:${i}"><div class="kh">${mic(i)}<b>${l}</b><em>${o?'Sí':'—'}</em></div><small>${esc(sub(i))}</small></li>`}).join('')}</ul><p class="mm">${esc(cs.m)}</p>`;
 const mdl=$('#model'),kin=mdl.innerHTML&&mdl.querySelector?mdl.querySelector('.kin'):null,kc=gen?FRIGC:BIZ[bz].c;
 /* la pantalla guarda su color y lo cambia recién en medio del cambio de canal */
 if(!kin){if(mdl.style)mdl.style.setProperty('--hc',kc);mdl.innerHTML=`<div class="kds"><div class="kbz"><div class="kscr"><div class="kin">${html}</div><i class="knz"></i><span class="kosd"></span></div><span class="kled"></span></div><div class="kst"></div></div>`;setTimeout(()=>harm(),60);return}
 mdl.classList.add('msw');kch=kch%98+1;
 const sc=mdl.querySelector('.kscr'),osd=mdl.querySelector('.kosd');
 if(osd)osd.textContent='CH '+String(kch+1).padStart(2,'0');
 clearTimeout(kdsT);clearTimeout(kdsT2);const D=reduce?0:850;
 kdsT2=setTimeout(()=>{if(sc&&sc.classList){const nx=sc.classList.contains('chA')?'chB':'chA';sc.classList.remove('chA','chB');void sc.offsetWidth;sc.classList.add(nx)}},D);
 kdsT=setTimeout(()=>{kin.innerHTML=html;if(mdl.style)mdl.style.setProperty('--hc',kc);harm()},D+(reduce?0:290));
}
function shelfSync(){const cur=gen?'gen':F[food].biz;$('#shelf').querySelectorAll('[data-case]').forEach(e=>{e.setAttribute('aria-pressed',String(e.dataset.case===cur));const on=modsOf(e.dataset.case);e.querySelectorAll('.md i').forEach((d,i)=>d.classList.toggle('on',on.includes(i)))});shelfFirst()}
/* el negocio elegido pasa al principio de la lista; los demás se corren con una animación suave */
function shelfFirst(){const sh=$('#shelf');if(!sh||!sh.querySelector||!sh.insertBefore)return;const cur=sh.querySelector('[aria-pressed="true"]');if(!cur||sh.firstElementChild===cur)return;
 const els=[...sh.children],r0=new Map(els.map(e=>[e,e.getBoundingClientRect().left]));sh.insertBefore(cur,sh.firstElementChild);if(typeof hideTip==='function')hideTip();if(reduce)return;
 els.forEach(e=>{const dx=r0.get(e)-e.getBoundingClientRect().left;if(!dx||!isFinite(dx))return;e.style.transition='none';e.style.transform=`translateX(${dx.toFixed(1)}px)`;void e.offsetWidth;e.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)';e.style.transform='';setTimeout(()=>{e.style.transition=''},600)})}
function pickCase(k){
 if(!CASES[k])return;const y0=window.scrollY||0,c0=Math.round(pos()),inOp=c0>=1&&c0<=7,keep=()=>{if(inOp){setTimeout(()=>go(1,true),60);return}requestAnimationFrame(()=>{if(Math.abs((window.scrollY||0)-y0)>2)window.scrollTo(0,y0)})};
 if(k==='gen'){if(gen)return;gen=true;theme();hero();card(true);shelfSync();keep();return}
 const f=foodOf(k);if(!f)return;gen=false;
 if(f!==food)setFood(f,true);else{tk++;theme();hero();card(true)}
 keep()}
/* cartelera: una estructura isométrica por rubro, todas sobre la misma base de Frig */
function caseArt(k){
 const W=s=>s.replace(/<path class="wir"[^>]*\/>/g,''),o=[],Z=7,c=CASES[k],col=k==='gen'?FRIGC:BIZ[k].c;
 const B_=(x,y,z,w,d,h,cl,op={})=>o.push(bx(x,y,z,w,d,h,cl,op)),C_=(x,y,z,r,h,cl,op={})=>o.push(cy(x,y,z,r,h,cl,{n:20,...op}));
 /* caras: izquierda (y=cy+d/2) y derecha (x=cx+w/2), con origen arriba */
 const FL=(x,y,w,d,z,h,svg)=>o.push(fL(x-w/2,y+d/2,z+h,svg)),FR=(x,y,w,d,z,h,svg)=>o.push(fR(x+w/2,y+d/2,z+h,svg));
 const awn=(n,w,hh,a,b2)=>{let r='';const sw=w/n;for(let i=0;i<n;i++)r+=`<path d="M${f1(i*sw)} 0h${f1(sw)}v${hh}q${f1(-sw/2)} ${f1(sw*.6)} ${f1(-sw)} 0z" fill="${i%2?b2:a}"/>`;return r};
 const win=(x,y,w,h,cl='#9ed3f0')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cl}"/><rect x="${x}" y="${y}" width="${w}" height="${f1(h*.35)}" fill="#fff" opacity=".35"/>`;
 B_(0,0,0,72,72,Z,'#2b2e28',{top:'#353931'});
 o.push(fl(-36,36,Z,`<rect x="0" y="-2.4" width="72" height="2.4" fill="${col}" opacity=".9"/>`));
 if(k==='gen'){
  B_(-4,-4,Z,40,30,16,'#262922',{top:'#30342c'});B_(-14,-4,Z+16,4,26,22,'#1b1e19');
  FR(-14,-4,4,26,Z+16,22,`<rect x="2" y="2" width="22" height="16" rx="1.5" fill="${col}" opacity=".9"/><rect x="4" y="4" width="10" height="2" fill="#fff" opacity=".8"/><rect x="4" y="8" width="16" height="2" fill="#fff" opacity=".5"/><rect x="4" y="12" width="12" height="2" fill="#fff" opacity=".5"/>`);
  B_(8,-4,Z+16,3,14,16,'#f6f2e8',{top:'#ffffff'});
  FR(8,-4,3,14,Z+16,16,'<path d="M2 3h10M2 6h7M2 9h9" stroke="#8a8d86" stroke-width=".8"/>');
  FL(-4,-4,40,30,Z,16,`<rect x="4" y="5" width="18" height="2.4" rx="1" fill="${col}"/><circle cx="34" cy="6" r="1.6" fill="#7ee08a"/>`);
  B_(22,20,Z,14,14,5,'#f6f2e8');B_(22,20,Z+5,10,10,4,col);
 }else if(k==='bistro'){
  B_(-4,-6,Z,48,40,30,'#efe4d0',{top:'#f6efe2'});B_(-4,-6,Z+30,52,44,4,col);
  FL(-4,-6,48,40,Z,30,`${awn(8,48,7,col,'#fbf6ec')}<rect x="6" y="12" width="9" height="18" fill="#4a2a1d"/>${win(20,12,10,9)}${win(34,12,10,9)}`);
  FR(-4,-6,48,40,Z,30,`${awn(7,40,7,col,'#fbf6ec')}${win(6,12,11,9)}${win(23,12,11,9)}`);
  C_(28,26,Z,1.2,8,'#3a3a36');C_(28,26,Z+8,7,1.2,'#fbf6ec');
  C_(16,30,Z,1.2,8,'#3a3a36');C_(16,30,Z+8,6,1.2,'#fbf6ec');
 }else if(k==='pub'){
  B_(-10,-16,Z,52,8,36,'#3a2416');
  FL(-10,-16,52,8,Z,36,[6,13,20,27,34,41].map((x,i)=>`<rect x="${x}" y="${i%2?6:8}" width="3.5" height="${i%2?10:8}" rx="1" fill="${['#3f7d3a','#c7902b','#7b2e2a','#d8c9a5','#2e4f78','#c7902b'][i]}"/>`).join('')+'<rect x="2" y="17" width="48" height="1.6" fill="#7f3a12"/>'+[8,16,24,32,40].map((x,i)=>`<rect x="${x}" y="${i%2?21:22}" width="3.5" height="${i%2?9:8}" rx="1" fill="${['#c7902b','#3f7d3a','#d8c9a5','#7b2e2a','#3f7d3a'][i]}"/>`).join(''));
  B_(-6,6,Z,50,14,20,'#5a3419',{top:'#7a4a26'});
  FL(-6,6,50,14,Z,20,`<rect x="0" y="2" width="50" height="2" fill="${col}"/><path d="M6 8v10M18 8v10M30 8v10M42 8v10" stroke="#3d2210" stroke-width="1.4"/>`);
  C_(24,-10,Z,9,15,'#8a5a30',{top:'#a06a3a'});o.push(fL(15,-10,Z+11,`<rect x="0" y="0" width="18" height="1.6" fill="#3a2416"/><rect x="0" y="7" width="18" height="1.6" fill="#3a2416"/>`));
  [-20,-4,12].forEach(x=>{C_(x,24,Z,1,9,'#2b2b28');C_(x,24,Z+9,4,1.6,col)});
 }else if(k==='grande'){
  B_(-12,-12,Z,34,34,60,'#e6edf4',{top:'#f2f6fa'});B_(-12,-12,Z+60,30,30,3,col);
  const gw=(n)=>{let r='';for(let yy=0;yy<5;yy++)for(let xx=0;xx<n;xx++)r+=win(4+xx*8.5,5+yy*10,5,6,'#7fb3dc');return r};
  FL(-12,-12,34,34,Z,60,gw(4));FR(-12,-12,34,34,Z,60,gw(4));
  B_(12,18,Z,40,24,16,'#f4efe6',{top:'#faf7f1'});
  FL(12,18,40,24,Z,16,`${awn(8,40,5,col,'#ffffff')}<rect x="4" y="8" width="7" height="8" fill="#2a3d52"/>${win(15,8,9,6)}${win(28,8,9,6)}`);
  FR(12,18,40,24,Z,16,`${awn(5,24,5,col,'#ffffff')}${win(5,8,13,6)}`);
 }else if(k==='cafe'){
  B_(-4,-4,Z,44,36,26,'#f1e7d6',{top:'#f7f0e4'});B_(-4,-4,Z+26,48,40,3,col);
  FL(-4,-4,44,36,Z,26,`${awn(7,44,6,col,'#f1e7d6')}${win(5,10,22,11,'#e6c9a0')}<rect x="31" y="10" width="8" height="16" fill="#3b2418"/>`);
  FR(-4,-4,44,36,Z,26,`${awn(6,36,6,col,'#f1e7d6')}${win(6,10,24,9,'#e6c9a0')}`);
  C_(-4,-4,Z+29,8,12,'#fbf8f1',{top:'#6b4226'});
  o.push(`<g fill="none" stroke="#fbf8f1" stroke-width="1.4" stroke-linecap="round" opacity=".8"><path d="${'M'+pp(-6,-6,Z+44)}c-3 -4 3 -6 0 -10"/><path d="${'M'+pp(-1,-1,Z+44)}c-3 -4 3 -6 0 -10"/></g>`);
 }else if(k==='pos'){
  B_(0,4,Z,56,26,22,'#b98552',{top:'#d6a46c'});
  FL(0,4,56,26,Z,22,`<rect x="0" y="3" width="56" height="2" fill="${col}"/><rect x="6" y="9" width="44" height="9" rx="1" fill="#8e5f33"/>`);
  B_(-8,0,Z+22,16,12,4,'#22251f');B_(-14,0,Z+26,3,12,14,'#1b1e19');
  FR(-14,0,3,12,Z+26,14,`<rect x="1.4" y="1.6" width="9" height="9" rx="1" fill="${col}"/><rect x="3" y="3.4" width="5" height="1.6" fill="#fff" opacity=".8"/>`);
  B_(14,2,Z+22,10,8,3,'#22251f');B_(14,2,Z+25,6,1.6,10,'#f6f2e8');
  B_(-22,-22,Z,14,14,30,'#3a3e37');FL(-22,-22,14,14,Z,30,`<rect x="2" y="3" width="10" height="7" fill="${col}" opacity=".85"/>`);
 }else if(k==='sushi'){
  B_(-6,-8,Z,44,38,28,'#2a2b29',{top:'#363734'});B_(-6,-8,Z+28,50,44,4,'#1b1c1a');
  FL(-6,-8,44,38,Z,28,`${[0,1,2,3,4].map(i=>`<rect x="${4+i*7.2}" y="3" width="6.4" height="11" fill="${col}"/>`).join('')}<circle cx="21.5" cy="8" r="3" fill="#fbf6ec"/><rect x="6" y="16" width="16" height="12" fill="#e9d9b8" opacity=".9"/>`);
  FR(-6,-8,44,38,Z,28,`${win(6,8,12,8,'#e9d9b8')}${win(22,8,10,8,'#e9d9b8')}`);
  B_(22,22,Z,16,16,14,col,{top:sh(col,1.2)});FL(22,22,16,16,Z,14,`<rect x="3" y="4" width="10" height="3" fill="#fbf6ec"/>`);FR(22,22,16,16,Z,14,`<circle cx="8" cy="7" r="3" fill="#fbf6ec"/>`);
 }else if(k==='truck'){
  B_(0,0,Z+8,62,28,30,col,{top:sh(col,1.25)});B_(26,0,Z+8,10,28,22,sh(col,.8));
  FL(0,0,62,28,Z+8,30,`<rect x="10" y="6" width="28" height="13" fill="#2a1a12"/><rect x="8" y="2" width="32" height="4" fill="#fbf6ec"/><rect x="10" y="19" width="28" height="2" fill="#f6c445"/><rect x="48" y="6" width="9" height="9" fill="#9ed3f0"/>`);
  FR(0,0,62,28,Z+8,30,`<rect x="6" y="6" width="16" height="9" fill="#9ed3f0"/>`);
  o.push(fL(-31,14,Z+8,`<circle cx="12" cy="0" r="6" fill="#1b1e19"/><circle cx="12" cy="0" r="2.4" fill="#8a8d86"/><circle cx="50" cy="0" r="6" fill="#1b1e19"/><circle cx="50" cy="0" r="2.4" fill="#8a8d86"/>`));
 }else if(k==='comida'){
  B_(-2,-2,Z,50,34,22,'#f3e6cf',{top:'#f9f0de'});B_(-2,-2,Z+22,54,38,3,col);
  FL(-2,-2,50,34,Z,22,`${awn(8,50,6,col,'#f3e6cf')}<rect x="4" y="11" width="42" height="11" fill="#d7b98a"/><rect x="4" y="11" width="42" height="2" fill="#a47b45"/>`);
  FR(-2,-2,50,34,Z,22,`${awn(6,34,6,col,'#f3e6cf')}${win(6,10,22,8,'#f6d9a8')}`);
  B_(-2,-2,Z+25,32,3,14,'#1b1e19');FL(-2,-2,32,3,Z+25,14,`<path d="M5 9q11-9 22 0z" fill="#e0a64a"/><rect x="5" y="9" width="22" height="2" fill="#6aa83a"/><rect x="5" y="11" width="22" height="2" fill="#8c4a2a"/>`);
 }else if(k==='cafeteria'){
  B_(0,6,Z,56,24,14,col,{top:sh(col,1.2)});
  o.push(`<g opacity=".55">${bx(0,6,Z+14,52,20,16,'#cfe8f2',{top:'#e8f6fb'})}</g>`);
  C_(-12,6,Z+14,7,5,'#f3c6d3',{top:'#fbe3ea'});C_(-12,6,Z+19,7,1.6,'#ffffff');C_(10,6,Z+14,6,7,'#6b4226',{top:'#8a5634'});C_(10,6,Z+21,1.5,2,'#c8402e');
  o.push(`<g opacity=".35">${bx(0,6,Z+14,52,20,16,'#cfe8f2',{top:'#ffffff',op:.4})}</g>`);
  FL(0,6,56,24,Z,14,`<rect x="4" y="4" width="48" height="2" fill="#fbf6ec" opacity=".8"/>`);
  B_(-14,-22,Z,30,12,30,'#f3e6ea');FL(-14,-22,30,12,Z,30,`${awn(5,30,6,col,'#fbf6ec')}${win(4,12,22,8,'#f9d7e1')}`);
 }else if(k==='heladeria'){
  B_(0,6,Z+6,40,24,18,'#f8d6e0',{top:'#fde9ef'});
  FL(0,6,40,24,Z+6,18,`<rect x="0" y="3" width="40" height="3" fill="${col}"/><circle cx="20" cy="11" r="4" fill="${col}" opacity=".7"/>`);
  o.push(fL(-20,18,Z+6,`<circle cx="7" cy="0" r="5" fill="#1b1e19"/><circle cx="33" cy="0" r="5" fill="#1b1e19"/>`));
  C_(-12,6,Z+24,1,24,'#d8d4cb');
  const sec=[];for(let i=0;i<8;i++)sec.push(i);sec.sort((a,b)=>Math.sin((a+.5)*Math.PI/4)+Math.cos((a+.5)*Math.PI/4)-(Math.sin((b+.5)*Math.PI/4)+Math.cos((b+.5)*Math.PI/4)));
  sec.forEach(i=>o.push(pr(sector(24,i*45,i*45+45,6),{x:-12,y:6,z:Z+44,h:7,ts:0,c:i%2?'#fbf6ec':col,top:i%2?'#fbf6ec':col})));
  o.push(`<g>${pr(circ(5,14),{x:14,y:6,z:Z+24,h:9,bs:.15,ts:1,c:'#d9a05b'})}</g>`);C_(14,6,Z+33,5,4,'#a8e0c6',{top:'#c6f0dc'});
 }else if(k==='minimarket'){
  B_(-4,-6,Z,52,40,28,'#eef2ea',{top:'#f6f8f3'});B_(-4,-6,Z+28,56,44,3,col);
  FL(-4,-6,52,40,Z,28,`${awn(9,52,6,col,'#ffffff')}<rect x="4" y="10" width="30" height="16" fill="#cfe3d1"/>${[0,1,2].map(r=>`<rect x="5" y="${13+r*5}" width="28" height="1.2" fill="#8aa08c"/>`+[0,1,2,3,4,5].map(c=>`<rect x="${6+c*4.5}" y="${10.5+r*5}" width="3" height="2.4" fill="${['#c8402e','#f6c445','#3f7d3a','#2e4f78','#e0703f','#9c4f6a'][(c+r)%6]}"/>`).join('')).join('')}<rect x="38" y="10" width="9" height="18" fill="#9ed3f0"/>`);
  FR(-4,-6,52,40,Z,28,`${awn(7,40,6,col,'#ffffff')}${win(6,10,26,9)}`);
  B_(26,22,Z,14,12,7,'#b98552');[[23,20],[29,22],[25,25]].forEach(([x,y],i)=>C_(x,y,Z+7,2.6,2.4,['#e3402b','#f6c445','#7fbf4d'][i]));
 }
 return W(o.join(''));
}
/* escena grande del rubro elegido: el local con su letrero y, delante, los equipos de los módulos que usa */
const DEVN=(i,bz)=>{if(i===1){const f=bz==='gen'?null:foodOf(bz),kd=f?KIND(F[f].t):'mesa';return kd==='numero'?'Pantalla de llamados':kd==='delivery'?'Tablet de despacho':kd==='caja'?'Tablet de pedidos':'Tablet del garzón'}return ['Pantalla táctil','','Pantalla de cocina','Caja y lector de tarjetas','Impresora de boletas','Pistola escáner','Informes en el celular'][i]};
const DSLOT=[[-44,12],[44,-18],[-40,-20],[2,12],[-22,16],[30,20],[18,-24]];
function devArt(i,col,bz,sl,z0){
 const o=[],B_=(x,y,z,w,d,h,c,op={})=>o.push(bx(x,y,z,w,d,h,c,op)),C_=(x,y,z,r,h,c,op={})=>o.push(cy(x,y,z,r,h,c,{n:18,...op}));
 const FL=(x,y,w,d,z,h,svg)=>o.push(fL(x-w/2,y+d/2,z+h,svg)),FR=(x,y,w,d,z,h,svg)=>o.push(fR(x+w/2,y+d/2,z+h,svg));
 const [x,y]=sl||DSLOT[i],z=z0==null?8:z0;let top=z;
 if(i===0){B_(x,y,z,16,14,4,'#22251f');B_(x,y,z+4,4,4,6,'#2a2d27');B_(x-3,y,z+10,3,20,16,'#1b1e19');
  FR(x-3,y,3,20,z+10,16,`<rect x="1.5" y="1.5" width="17" height="13" rx="1" fill="#f7f3ea"/><rect class="tp" style="--j:0" x="3" y="3" width="6" height="4" fill="${col}"/><rect class="tp" style="--j:1" x="10" y="3" width="6" height="4" fill="${col}" opacity=".6"/><rect class="tp" style="--j:2" x="3" y="8" width="6" height="4" fill="${col}" opacity=".6"/><rect class="tp" style="--j:3" x="10" y="8" width="6" height="4" fill="#7ee08a"/><circle class="tap" cx="13" cy="10" r="2.2" fill="#fff"/>`);top=z+26}
 else if(i===1){const f=bz==='gen'?null:foodOf(bz),kd=f?KIND(F[f].t):'mesa';
  if(kd==='numero'){C_(x,y,z,1.4,22,'#3a3e37');B_(x,y,z+22,4,22,14,'#1b1e19');FR(x,y,4,22,z+22,14,`<rect x="1.5" y="1.5" width="19" height="11" rx="1" fill="#141613"/>${['42','43','44'].map((n,j)=>`<text class="cn" style="--j:${j}" x="11" y="10.6" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="700" font-size="9" fill="${col}">${n}</text>`).join('')}`);top=z+36}
  else{B_(x,y,z,10,8,3,'#2a2d27');B_(x-2,y,z+3,2,16,13,'#1b1e19',{rot:0});FR(x-2,y,2,16,z+3,13,`<rect x="1.2" y="1.2" width="13.6" height="10.6" rx="1" fill="#f7f3ea"/><rect x="2.5" y="2.5" width="4" height="3.5" fill="#cfd2cb"/><rect x="7.5" y="2.5" width="4" height="3.5" fill="#cfd2cb"/><rect x="2.5" y="7" width="4" height="3.5" fill="#cfd2cb"/><rect x="7.5" y="7" width="4" height="3.5" fill="#cfd2cb"/><rect class="tsel" x="2.5" y="2.5" width="4" height="3.5" fill="${col}"/>`);top=z+16}}
 else if(i===2){C_(x,y,z,1.6,26,'#3a3e37');B_(x,y,z+26,5,40,24,'#1b1e19');
  FR(x,y,5,40,z+26,24,`<rect x="1.5" y="1.5" width="37" height="21" rx="1" fill="#141613"/><svg x="1.5" y="1.5" width="37" height="21" viewBox="1.5 1.5 37 21" overflow="hidden"><g class="kq">${[0,1,2,3].map(j=>`<g class="kt" style="--j:${j}"><rect x="${3+j*12}" y="3.5" width="10.5" height="17" rx="1" fill="${['#f6c445',col,'#7ee08a','#f6c445'][j]}" opacity=".9"/><rect x="${4.5+j*12}" y="7" width="7" height="1.4" fill="#141613" opacity=".55"/><rect x="${4.5+j*12}" y="10" width="5" height="1.4" fill="#141613" opacity=".55"/><rect x="${4.5+j*12}" y="13" width="6" height="1.4" fill="#141613" opacity=".55"/><rect class="kb" x="${3+j*12}" y="17.6" width="10.5" height="2.9" fill="#141613" opacity=".25"/></g>`).join('')}</g></svg>`);top=z+50}
 else if(i===3){B_(x,y,z,22,20,7,'#2b2e28',{top:'#3a3e37'});FL(x,y,22,20,z,7,'<rect x="7" y="2.5" width="8" height="1.4" rx=".7" fill="#8a8d86"/>');
  o.push(`<g class="drw">${bx(x,y+11,z+1,16,2,4,'#20231e',{top:'#2f332c'})}${fL(x-8,y+12,z+5,'<rect x="5" y="1.2" width="6" height="1.2" rx=".6" fill="#8a8d86"/>')}</g>`);
  B_(x+4,y-3,z+7,7,10,2,'#1b1e19');B_(x+4,y-3,z+9,6,8,1,'#3a3e37');o.push(fl(x+1,y+1,z+10,`<rect class="okl" x="0" y="0" width="5" height="3" fill="#7ee08a"/>`));o.push(`<g class="crd">${bx(x+4,y+3,z+10,5,1,7,'#e8e4da',{top:'#f6f3ec'})}</g>`);top=z+12}
 else if(i===4){B_(x,y,z,14,14,9,'#2a2d27',{top:'#34382f'});o.push(`<g class="ppr">${bx(x,y-1,z+9,1.4,9,13,'#fbf8f1',{top:'#ffffff'})}${fR(x+.7,y+3.5,z+22,'<path d="M1.5 3h6M1.5 5.5h4M1.5 8h5.5" stroke="#8a8d86" stroke-width=".7"/>')}</g>`);
  o.push(fl(x+3,y-5,z+9.1,'<circle class="okl" cx="1" cy="1" r="1" fill="#7ee08a"/>'));top=z+22}
 else if(i===5){B_(x,y,z,4,5,11,'#2a2d27',{top:'#3a3e37',rot:15});B_(x-3,y-1,z+11,12,6,6,'#1b1e19',{top:'#2a2d27'});B_(x-8,y-1,z+12,3,5,4,col,{top:sh(col,1.25)});o.push(fl(x-1,y,z+17.1,'<circle class="okl" cx="1" cy="1" r="1.1" fill="#7ee08a"/>'));
  const [a1,b1]=P(x-10,y-1,z+14),[a2,b2]=P(x-12,y+9,z+3);o.push(`<path class="laser" d="M${f1(a1)} ${f1(b1)}L${f1(a2)} ${f1(b2)}" stroke="#ff3b2f" stroke-width="1.2" opacity=".85"/>`);
  o.push(`<g class="sbx">${bx(x-12,y+9,z,10,8,6,'#c99a5b',{top:'#ddb27a'})}${fl(x-17,y+13,z+6,'<g fill="#1b1e19">'+[0,1.5,2.4,4,5,6.6,7.5].map((v,j)=>`<rect x="${v+1}" y="2" width="${j%2?.6:1}" height="4"/>`).join('')+'</g>')}</g>`);top=z+17}
 else{B_(x,y,z,18,12,1.6,'#c9ccc6',{top:'#e2e4df'});B_(x-5,y,z+1.6,1.4,12,13,'#2a2d27',{top:'#3a3e37'});
  FR(x-5,y,1.4,12,z+1.6,13,`<rect x="1" y="1" width="10" height="11" fill="#141613"/>${[[3,3],[5.5,6],[8,4]].map(([bx_,h],j)=>`<rect class="bar" style="--j:${j}" x="${bx_-.8}" y="${10-h}" width="1.6" height="${h}" fill="${col}"/>`).join('')}<path class="spk" d="M2 4.5 4 3.5 6 4 9.5 2" stroke="#7ee08a" stroke-width=".6" fill="none" pathLength="1"/>`);top=z+15}
 return {s:o.join('').replace(/<path class="wir"[^>]*\/>/g,''),x,y,top};
}
/* local abierto (maqueta sin pared frontal): equipos adentro y el pedido recorriéndolo */
const FDUR=7.2,RW=85,RD=60,RH=52;
/* posición de cada equipo [x,y,z de apoyo] y punto de servicio en el piso */
const RSLOT={0:[-30,7,11],1:[-5,42,10],2:[-56,-46,0],3:[2,7,11],4:[15,7,11],5:[46,-38,0],6:[56,32,10]};

/* v3.61 planimetría de procesos: una maqueta isométrica limpia; cada paso parte como plano (línea punteada) y se construye al llegar */
const PSLOT={0:[-41.3,47.3,6],1:[5.7,66.1,6],2:[-15.9,14.9,6],3:[34.5,34.5,6],4:[14.9,-15.9,6],5:[65.9,5.9,6],6:[45.9,-42.7,6]},PCY=0,ISC=1.92;

/* v3.63 equipos minimalistas para la maqueta: volúmenes claros, una pantalla oscura y un solo acento de color */
function pdev(i,col,x,y,z){const o=[],W_=t=>t.replace(/<path class="wir"[^>]*\/>/g,''),L='#e4dfd5',LT='#fbfaf6',D='#2b2e28',
 B=(x,y,z,w,d,h,c,t)=>o.push(W_(bx(x,y,z,w,d,h,c||L,{top:t||LT}))),SR=(x,y,w,d,z,h,svg)=>o.push(fR(x+w/2,y+d/2,z+h,svg));let top=z;
 if(i===0){B(x+2,y,z,12,12,2.5);B(x+2,y,z+2.5,3,3,5);B(x-1,y,z+7.5,2,18,13,D,'#3a3e37');SR(x-1,y,2,18,z+7.5,13,`<rect x="1.4" y="1.4" width="15.2" height="10.2" rx="1" fill="#f7f4ee"/><rect x="3" y="3" width="5.4" height="3.2" rx=".6" fill="${col}"/><rect x="9.6" y="3" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/><rect x="3" y="7.4" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/><rect x="9.6" y="7.4" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/>`);top=z+20}
 else if(i===1){B(x+1,y,z,9,9,1.6);B(x-1,y,z+1.6,1.6,13,10,D,'#3a3e37');SR(x-1,y,1.6,13,z+1.6,10,`<rect x="1.2" y="1.2" width="10.6" height="7.6" rx=".8" fill="#f7f4ee"/><circle cx="4.2" cy="5" r="1.8" fill="${col}"/><rect x="7" y="3.6" width="3.6" height="1" rx=".5" fill="#cfc8bb"/><rect x="7" y="5.6" width="2.6" height="1" rx=".5" fill="#cfc8bb"/>`);top=z+12}
 else if(i===2){o.push(W_(cy(x,y,z,1.2,22,L,{top:LT,n:14})));B(x,y,z+22,3,28,16,D,'#3a3e37');SR(x,y,3,28,z+22,16,`<rect x="1.4" y="1.4" width="25.2" height="13.2" rx="1" fill="#f7f4ee"/>${[0,1,2].map(j=>`<rect x="${3+j*8}" y="3" width="6.4" height="10" rx=".8" fill="${j?'#e4ded3':col}"/><rect x="${4+j*8}" y="5" width="4.4" height=".9" rx=".45" fill="${j?'#c6bfb2':'#fff'}"/><rect x="${4+j*8}" y="7" width="3" height=".9" rx=".45" fill="${j?'#c6bfb2':'#fff'}"/>`).join('')}`);top=z+38}
 else if(i===3){B(x,y,z,18,16,6);o.push(fL(x-9,y+8,z+6,'<rect x="6" y="2.4" width="6" height="1" rx=".5" fill="#bdb6a8"/>'));B(x+3,y-2,z+6,6,8,2,D,'#3a3e37');o.push(fl(x+.4,y-5.6,z+8.05,`<rect x="0" y="0" width="5" height="3" rx=".6" fill="${col}"/>`));top=z+8}
 else if(i===4){B(x,y,z,12,12,7);B(x,y-1,z+7,1.2,8,9,'#fffefb','#ffffff');o.push(fR(x+.6,y+3,z+16,'<path d="M1.6 2.4h5M1.6 4.4h3.6M1.6 6.4h4.4" stroke="#bdb6a8" stroke-width=".6" stroke-linecap="round"/>'));o.push(fl(x+3,y-5,z+7.05,`<circle cx="1" cy="1" r="1" fill="${col}"/>`));top=z+16}
 else if(i===5){B(x-4,y+3,z,8,8,7);B(x+5,y+3,z,8,8,7);B(x,y-4,z,8,8,7);B(x+.5,y-.5,z+7,8,8,7,col,sh(col,1.25));top=z+14}
 else{B(x+2,y,z,14,12,1.6);B(x-2,y,z+1.6,1.4,13,11,D,'#3a3e37');SR(x-2,y,1.4,13,z+1.6,11,`<rect x="1.2" y="1.2" width="10.6" height="8.6" rx=".8" fill="#f7f4ee"/>${[[3,3],[5.4,5],[7.8,4],[10.2,7]].map(([u,h],j)=>`<rect x="${u-.9}" y="${8.4-h}" width="1.8" height="${h}" rx=".4" fill="${j===3?col:'#d6cfc2'}"/>`).join('')}`);top=z+12}
 return {s:o.join(''),x,y,top}}
function pscene(bz,col,on){
 const W_=s=>s.replace(/<path class="wir"[^>]*\/>/g,''),pts=a=>'M'+a.map(([x,y,z])=>{const [u,v]=P(x,y,z||0);return f1(u)+' '+f1(v)}).join('L');
 const xs=Object.values(PSLOT).map(p=>p[0]),ys=Object.values(PSLOT).map(p=>p[1]),m=12,x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,y0=Math.min(...ys)-m,y1=Math.max(...ys)+m;
 const sh_=(o,op)=>`<path d="${pts([[x0+o,y0+o,-4],[x1+o,y0+o,-4],[x1+o,y1+o,-4],[x0+o,y1+o,-4]])}Z" fill="#1b1e19" fill-opacity="${op}"/>`;
 let base=sh_(5,.045)+W_(bx((x0+x1)/2,(y0+y1)/2,-3,x1-x0,y1-y0,3,'#e6e0d5',{top:'#faf8f3'}));
 {const [c1,c2]=P((x0+x1)/2,(y0+y1)/2,0);base+=`<defs><radialGradient id="pglow" gradientUnits="userSpaceOnUse" cx="${f1(c1)}" cy="${f1(c2-20)}" r="140"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><path d="${pts([[x0,y0],[x1,y0],[x1,y1],[x0,y1]])}Z" fill="url(#pglow)"/>`}
 let gd='';for(let x=Math.ceil((x0+4)/8)*8;x<=x1-4;x+=8)for(let y=Math.ceil((y0+4)/8)*8;y<=y1-4;y+=8){const [u,v]=P(x,y,0);gd+=`M${f1(u)} ${f1(v)}h0`}
 base+=`<path d="${gd}" fill="none" stroke="#d6cec0" stroke-width=".85" stroke-linecap="round"/><path d="${pts([[x0+2.5,y0+2.5],[x1-2.5,y0+2.5],[x1-2.5,y1-2.5],[x0+2.5,y1-2.5]])}Z" fill="none" stroke="#ddd5c7" stroke-width=".4"/><path d="${pts([[x0,y1,0],[x0,y0,0],[x1,y0,0]])}" fill="none" stroke="#fff" stroke-width=".7" stroke-opacity=".9"/>`;
 let con='';for(let i=1;i<7;i++){const [ax,ay]=PSLOT[i-1],[qx,qy]=PSLOT[i],dx=qx-ax,dy=qy-ay,T=14;let a,dir;
  if(Math.abs(dx)>=Math.abs(dy)){const sg=Math.sign(dx),xm=(ax+qx)/2;a=[[ax+sg*T,ay],[xm,ay],[xm,qy],[qx-sg*T,qy]];dir=[sg,0]}else{const sg=Math.sign(dy),ym=(ay+qy)/2;a=[[ax,ay+sg*T],[ax,ym],[qx,ym],[qx,qy-sg*T]];dir=[0,sg]}
  const d=pts(a.map(([x,y])=>[x,y,.3])),E=a[3],pp=[dir[1],dir[0]],ar=[[E[0],E[1]],[E[0]-dir[0]*4.4+pp[0]*2.8,E[1]-dir[1]*4.4+pp[1]*2.8],[E[0]-dir[0]*4.4-pp[0]*2.8,E[1]-dir[1]*4.4-pp[1]*2.8]];
  con+=`<path d="${d}" fill="none" stroke="#c9c0b0" stroke-width=".6" stroke-dasharray="1.4 1.8" stroke-linecap="round"/><g class="pcon" data-z="${i}"><path class="pln" d="${d}" pathLength="1" fill="none" stroke="${col}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path class="parr" d="${pts(ar.map(([x,y])=>[x,y,.3]))}Z" fill="${col}"/></g>`}
 let fp='';for(let i=0;i<7;i++){const [x,y]=PSLOT[i],a=12;fp+=`<g class="pfp${on.includes(i)?'':' off'}" data-z="${i}"><path d="${pts([[x-a,y-a],[x+a,y-a],[x+a,y+a],[x-a,y+a]])}Z" fill="none" stroke="#b5ac9c" stroke-width=".55" stroke-dasharray="1.6 1.6" stroke-linecap="round"/>${fl(x-a+5,y+a+2.4,0,`<text x="0" y="3.8" font-family="IBM Plex Mono,monospace" font-size="4.6" font-weight="600" fill="#7c7f76" letter-spacing=".3">${esc(STEPS[i].l.toUpperCase())}</text>`)}</g>`}
 const st=[0,1,2,3,4,5,6].map(i=>{const [x,y,z]=PSLOT[i],dv=pdev(i,col,x,y,z),a=12,o=on.includes(i);
  const slab=`<path class="pcs" d="${pts([[x-a+2,y-a+2,0],[x+a+4,y-a+2,0],[x+a+4,y+a+4,0],[x-a+2,y+a+4,0]])}Z" fill="#1b1e19" fill-opacity=".07"/>`+W_(bx(x,y,0,a*2,a*2,z,'#e3ddd2',{top:'#fffefb'}))+`<path d="${pts([[x-a,y+a,z],[x-a,y-a,z],[x+a,y-a,z]])}" fill="none" stroke="#fff" stroke-width=".9"/><path d="${pts([[x-a+3,y-a+3,z],[x+a-3,y-a+3,z],[x+a-3,y+a-3,z],[x-a+3,y+a-3,z]])}Z" fill="none" stroke="${o?col:'#c4bdb0'}" stroke-width=".55" stroke-opacity=".7"/>`;
  return {k:x+y,s:`<g class="pst${o?'':' off'}" data-z="${i}"><g class="pslab">${slab}</g><g class="rdv pdev${o?'':' off'}" data-m="${i}">${(()=>{const [u,v]=P(x,y,z);return `<g transform="translate(${f1(u)} ${f1(v)}) scale(1.28) translate(${f1(-u)} ${f1(-v)})">${dv.s}</g>`})()}</g></g>`}}).sort((p,q)=>p.k-q.k);
 return `<g class="pbase">${base}</g><g class="pcons">${con}</g><g class="pfps">${fp}</g>${st.map(t=>t.s).join('')}`}
const RSVC={0:[-30,24],1:[-5,30],2:[-56,-24],3:[2,-9],4:[15,-9],5:[46,-21],6:[56,15]};
function roomFlow(on,col,tok){
 const pts=[[-78,32]],mk=[];let [cx,cy]=pts[0];
 const go=(x,y)=>{if(x!==cx){pts.push([x,cy]);cx=x}if(y!==cy){pts.push([x,y]);cy=y}};
 on.forEach(i=>{const [tx,ty]=RSVC[i];const front=v=>v>16,back=v=>v<0;
  if((front(cy)&&back(ty))||(back(cy)&&front(ty))){const ax=Math.abs(cx+tx)/2<0&&false?0:((cx+tx)/2< -10?-50:30);go(ax,cy);go(ax,ty)}
  go(tx,ty);mk.push([i,pts.length-1])});
 const sp=pts.map(([x,y])=>P(x,y,.4));
 const L=[0];for(let k=1;k<sp.length;k++)L.push(L[k-1]+Math.hypot(sp[k][0]-sp[k-1][0],sp[k][1]-sp[k-1][1]));
 const tot=L[L.length-1]||1,per=FDUR/3,dl={},lk={};mk.forEach(([i,k])=>{lk[i]=L[k]/tot});
 mk.forEach(([i,k])=>{const t=L[k]/tot*FDUR;dl[i]=(-(per-(t%per))%per).toFixed(2)});
 /* esquinas redondeadas para que las líneas fluyan */
 const r=7;let d=`M${f1(sp[0][0])} ${f1(sp[0][1])}`;
 for(let k=1;k<sp.length;k++){const [x,y]=sp[k];if(k===sp.length-1){d+=`L${f1(x)} ${f1(y)}`;break}
  const [px,py]=sp[k-1],[nx,ny]=sp[k+1],l1=Math.hypot(x-px,y-py),l2=Math.hypot(nx-x,ny-y),q=Math.min(r,l1/2,l2/2);
  d+=`L${f1(x-(x-px)/l1*q)} ${f1(y-(y-py)/l1*q)}Q${f1(x)} ${f1(y)} ${f1(x+(nx-x)/l2*q)} ${f1(y+(ny-y)/l2*q)}`}
 const pk=[0,1,2].map(j=>`<g class="hpk${tok?' hpp':''}">${tok?`<g transform="translate(0 1.2)">${tok}</g>`:''}<g transform="matrix(.866 .5 -.866 .5 0 0)"${tok?' display="none"':''}><rect x="-2.6" y="-1.8" width="5.2" height="3.6" rx=".5" fill="#fffdf8" stroke="${col}" stroke-opacity=".7" stroke-width=".45"/><path d="M-1.6-.5h3.2M-1.6.6h2" stroke="${col}" stroke-opacity=".55" stroke-width=".35"/></g><animateMotion dur="${FDUR}s" begin="${(-j*per).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></g>`).join('');
 return {dl,base:`<g class="hflow"><path d="${d}" fill="none" stroke="${col}" stroke-opacity=".16" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="hfd" d="${d}" fill="none" stroke="${col}" stroke-opacity=".75" stroke-width="1" stroke-dasharray="2 4" stroke-linecap="round"/><path class="rpth" d="${d}" pathLength="1000" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1000 1000" stroke-dashoffset="1000"/><circle cx="${f1(sp[0][0])}" cy="${f1(sp[0][1])}" r="2.2" fill="${col}"/></g>`,pk,lk};
}
function roomArt(bz,col,on){
 const o=[],W_=s=>s.replace(/<path class="wir"([^>]*)\/>/g,'<path class="wir"$1 fill="none" stroke="#1b1e19" stroke-opacity=".22" stroke-width=".4" stroke-linejoin="round"/>'),B_=(x,y,z,w,d,h,c,op={})=>W_(bx(x,y,z,w,d,h,c,op)),C_=(x,y,z,r,h,c,op={})=>W_(cy(x,y,z,r,h,c,{n:20,...op}));
 const poly=(pts,fill,ex='')=>`<path d="M${pts.map(([x,y,z])=>{const [a,b]=P(x,y,z);return f1(a)+' '+f1(b)}).join('L')}Z" fill="${fill}"${ex}/>`;
 const fk=bz==='gen'?null:foodOf(bz),kd=fk?KIND(F[fk].t):'mesa';
 const WC={pub:['#4a3c34','#3d322b'],grande:['#efe6d6','#e3d4bb'],heladeria:['#fbe9ef','#f5d9e4'],cafeteria:['#fbeef0','#f3dde2'],minimarket:['#eef2ea','#e1e8dc'],sushi:['#e6e3dd','#d8d3ca'],truck:['#e3e6e2','#d0d5cf'],cafe:['#efe2cf','#e0ccb0'],comida:['#f6ead4','#ebd9ba'],pos:['#f1ece3','#e5ddcf'],bistro:['#f1e6d6','#e5d6bf']}[bz]||['#f3ece0','#e7ddcc'];
 const wallL=WC[0],wallB=WC[1],band=bz==='grande'?'#6b2a35':bz==='truck'?'#b9bdb6':sh(col,.92),band2=bz==='grande'?'#c9a25a':sh(col,.78);
 const floorC={truck:'#c7c1b5',bistro:'#d8c3a5',cafe:'#cfae8a',pub:'#b98f66',grande:'#dcd3c4',heladeria:'#efe1e6',cafeteria:'#f0e2e6',minimarket:'#dde3d8',sushi:'#d7cfc4',comida:'#e2d3bf',pos:'#ddd2c0',truck:'#d9cfc0',gen:'#ddd5c7'}[bz]||'#ddd5c7';
 /* losa del piso con canto oscuro y línea de neón */
 const T=6,flo=poly([[-RW,-RD,0],[RW,-RD,0],[RW,RD,0],[-RW,RD,0]],floorC);
 const edgeF=poly([[-RW,RD,0],[RW,RD,0],[RW,RD,-T],[-RW,RD,-T]],'#2b2e28')+poly([[RW,RD,0],[RW,-RD,0],[RW,-RD,-T],[RW,RD,-T]],'#1f221d');
 const neon=fL(-RW,RD,0,`<rect width="${2*RW}" height="1.6" fill="${col}"/>`)+fR(RW,RD,0,`<rect width="${2*RD}" height="1.6" fill="${col}"/>`);
 const chk=['bistro','comida','grande'].includes(bz),wood=['cafe','pub','truck'].includes(bz);
 let pat='';if(chk){for(let i=0;i<17;i++)for(let j=0;j<12;j++)if((i+j)%2)pat+=`<rect x="${i*10}" y="${j*10}" width="10" height="10"/>`;pat=`<g fill="#000" opacity=".07">${pat}</g>`}
 else if(wood){for(let j=1;j<12;j++)pat+=`<path d="M0 ${j*10}h170"/>`;for(let j=0;j<12;j++)pat+=`<path d="M${(j*37)%170} ${j*10}v10"/>`;pat=`<g stroke="#000" stroke-opacity=".1" stroke-width=".6">${pat}</g>`}
 else{for(let i=1;i<17;i++)pat+=`<path d="M${i*10} 0v120"/>`;for(let j=1;j<12;j++)pat+=`<path d="M0 ${j*10}h170"/>`;pat=`<g stroke="#000" stroke-opacity=".07" stroke-width=".5">${pat}</g>`}
 const floorPat=fl(-RW,-RD,0,pat);
 let scn='';
 if(bz==='truck'){let pv='';for(let i=0;i<18;i++)for(let j=0;j<5;j++){const x=i*10-(j%2)*5;if(x>=0&&x+9.4<=170)pv+=`<rect x="${x}" y="${f1(j*9.2)}" width="9.4" height="8.6" rx=".8"/>`}
  let dp='';for(let i=0;i<27;i++)for(let j=0;j<15;j++)dp+=`<path d="M${i*5+1+(j%2)*2.5} ${j*5+2.5}l2 -1.2"/>`;
  scn+=fl(-RW,-RD,.04,`<rect width="${2*RW}" height="${2*RD}" fill="#bdb7ab"/>`)+fl(-RW,14,.05,`<g fill="#d0cabe">${pv}</g>`)+fl(-RW,-RD,.06,`<rect width="137" height="74" fill="#c3c8c3"/><g stroke="#9aa09b" stroke-width=".7" stroke-linecap="round">${dp}</g>`)}
 if(bz==='grande')scn+=fl(-76,28,.06,`<rect width="82" height="30" rx="1.5" fill="#7a2e3a"/><rect x="2.5" y="2.5" width="77" height="25" fill="none" stroke="#c9a25a" stroke-width="1"/><rect x="6" y="6" width="70" height="18" fill="none" stroke="#c9a25a" stroke-opacity=".45" stroke-width=".6"/>`);
 /* paredes: izquierda (x=-RW) y fondo (y=-RD) */
 const wl=poly([[-RW,RD,0],[-RW,-RD,0],[-RW,-RD,RH],[-RW,RD,RH]],wallL),wb=poly([[-RW,-RD,0],[RW,-RD,0],[RW,-RD,RH],[-RW,-RD,RH]],wallB);
 const capL=poly([[-RW-3,RD,RH],[-RW-3,-RD-3,RH],[-RW,-RD-3,RH],[-RW,RD,RH]],'#2b2e28'),capB=poly([[-RW-3,-RD-3,RH],[RW,-RD-3,RH],[RW,-RD,RH],[-RW,-RD,RH]],'#2b2e28');
 const capLF=poly([[-RW-3,RD,RH],[-RW,RD,RH],[-RW,RD,0],[-RW-3,RD,0]],'#3a3e37'),capBF=poly([[RW,-RD-3,RH],[RW,-RD,RH],[RW,-RD,0],[RW,-RD-3,0]],'#2b2e28');
 /* decoración de la pared izquierda (u: de y=RD hacia el fondo; v: desde arriba) */
 const win=(u,v,w,h)=>`<rect x="${u}" y="${v}" width="${w}" height="${h}" fill="#bfe0f2"/><rect x="${u}" y="${v}" width="${w}" height="${f1(h*.38)}" fill="#fff" opacity=".45"/><rect x="${u}" y="${v}" width="${w}" height="${h}" fill="none" stroke="#2b2e28" stroke-width="1.2"/>`;
 let dl=`<rect y="${RH-12}" width="${2*RD}" height="12" fill="${band}"/><rect y="${RH-12}" width="${2*RD}" height="1.4" fill="${band2}"/>`;
 const door=`<rect x="14" y="${RH-36}" width="24" height="36" fill="#2b2e28"/><rect x="16" y="${RH-34}" width="20" height="34" fill="#3d4239"/><circle cx="33" cy="${RH-17}" r="1.2" fill="${col}"/>`;
 if(bz==='truck'){dl+=`<rect x="10" y="17" width="78" height="1.8" fill="#8a8f8a"/>`+[0,1,2,3,4,5,6,7,8].map(q=>`<rect x="${13+q*8.4}" y="${q%3?9.5:8}" width="5.6" height="${q%3?7.5:9}" rx="1.2" fill="${['#e9a23b','#c8553d','#7aa95c','#f0d27a'][q%4]}"/><rect x="${13+q*8.4}" y="${q%3?9.5:8}" width="5.6" height="2" fill="#2b2e28" opacity=".55"/>`).join('')
  +`<rect x="22" y="24" width="40" height="10" rx="1" fill="#c9ccc6"/>${[0,1,2,3,4,5].map(q=>`<rect x="${25+q*6}" y="26" width="3.2" height="6" fill="#8a8f8a"/>`).join('')}<rect x="98" y="${RH-27}" width="6.4" height="15" rx="2.6" fill="#c8553d"/><rect x="99.6" y="${RH-30}" width="3.2" height="3.4" fill="#2b2e28"/><rect x="72" y="22" width="18" height="12" rx="1.5" fill="#9fc6dc"/><rect x="72" y="22" width="18" height="4" rx="1.5" fill="#fff" opacity=".45"/>`}
 else{
  dl+=bz==='grande'?`<rect x="12" y="${RH-40}" width="28" height="40" fill="#c9a25a"/><rect x="14" y="${RH-38}" width="11.6" height="38" fill="#cfd2cc"/><rect x="26.4" y="${RH-38}" width="11.6" height="38" fill="#bcc0b9"/><rect x="20.5" y="${RH-47}" width="11" height="5" rx="1" fill="#1b1e19"/><path d="M23.5 ${RH-43.6}l2.5-2.2 2.5 2.2" stroke="#e9a23b" stroke-width=".9" fill="none"/><rect x="41.5" y="${RH-24}" width="2.4" height="4" rx=".6" fill="#c9a25a"/>`:door;
  if(bz==='grande')dl+=`<rect x="54" y="8" width="38" height="24" fill="#c9a25a"/><rect x="56" y="10" width="34" height="20" fill="#86aec2"/><path d="M56 25l10-8 7 5 7-5 10 7v6H56z" fill="#5c7a4a"/><circle cx="82" cy="15" r="2.4" fill="#fbe7a6"/>${[48,98].map(u=>`<circle cx="${u}" cy="20" r="4.5" fill="#fff2c9" opacity=".35"/><rect x="${u-1.4}" y="18" width="2.8" height="5" rx="1" fill="#c9a25a"/>`).join('')}`;
  else if(bz==='pub')dl+=`<circle cx="62" cy="21" r="9" fill="#1b1e19"/><circle cx="62" cy="21" r="7" fill="#e9e1cf"/><circle cx="62" cy="21" r="5" fill="#c8553d"/><circle cx="62" cy="21" r="3" fill="#e9e1cf"/><circle cx="62" cy="21" r="1.2" fill="#2f7a4a"/><rect x="80" y="10" width="20" height="26" fill="#c9a25a"/><rect x="82" y="12" width="16" height="22" fill="#7a2e3a"/><rect x="85" y="16" width="10" height="2" fill="#f3ece0"/><circle cx="90" cy="26" r="4" fill="#e9a23b"/>`;
  else if(bz==='minimarket')dl+=`<rect x="46" y="4" width="68" height="${RH-4}" fill="#9aa0a6"/>${[0,1,2].map(d=>`<rect x="${48+d*22}" y="6" width="20" height="${RH-8}" fill="#d9eef7"/>${[0,1,2,3].map(j=>`<rect x="${48+d*22}" y="${15+j*10}" width="20" height="1" fill="#9aa0a6"/>${[0,1,2,3].map(q=>`<rect x="${49.5+d*22+q*4.6}" y="${8+j*10}" width="3.2" height="7" rx="1" fill="${['#c8553d','#4f7fb0','#7aa95c','#e9a23b','#f0d27a'][(q+j+d)%5]}"/>`).join('')}`).join('')}<rect x="${48+d*22}" y="6" width="20" height="${RH-8}" fill="#fff" opacity=".18"/><rect x="${65+d*22}" y="24" width="1.4" height="10" fill="#2b2e28"/>`).join('')}`;
  else if(bz==='sushi')dl+=`<rect x="50" y="10" width="54" height="26" fill="#2b2e28"/><rect x="52" y="12" width="50" height="22" fill="#3d4239"/>${[0,1,2,3,4].map(j=>`<rect x="52" y="${12+j*4.4}" width="50" height="1" fill="#2b2e28" opacity=".6"/>`).join('')}<rect x="58" y="4" width="38" height="7" rx="1.5" fill="${col}"/><text x="77" y="9.6" text-anchor="middle" font-size="5" font-weight="700" font-family="Space Grotesk,sans-serif" fill="#fff">RETIRO</text>`;
  else if(bz==='bistro')dl+=`<rect x="50" y="8" width="56" height="30" fill="#6d5238"/>${[0,1,2].map(j=>[0,1,2,3,4,5,6,7].map(q=>`<circle cx="${54.5+q*6.6}" cy="${13+j*9.4}" r="2.6" fill="${(q+j)%3?'#5a1f2a':'#2f4a2a'}"/><circle cx="${54.5+q*6.6}" cy="${13+j*9.4}" r="1" fill="#c9a25a"/>`).join('')).join('')}`;
  else dl+=win(50,10,24,20)+win(80,10,24,20);
 }
 const decoL=fR(-RW,RD,RH,dl);
 /* pared del fondo: franja, letrero neón y repisas */
 const nm=bz==='gen'?'frig':BIZ[bz].name,fam=bz==='gen'?"'Space Grotesk',sans-serif":BIZ[bz].f.replace(/"/g,"'");
 const fs0=bz==='gen'?12:8.6,sw=Math.min(104,nm.length*fs0*.58+18),su=96-sw/2,fs=Math.min(fs0,(sw-12)/(nm.length*.58));
 let db=`<rect y="${RH-12}" width="${2*RW}" height="12" fill="${band}"/><rect y="${RH-12}" width="${2*RW}" height="1.4" fill="${band2}"/>`;
 db+=`<g class="hsign"><rect x="${f1(su)}" y="8" width="${f1(sw)}" height="14" rx="3.5" fill="#1b1e19"/>${bz==='gen'&&WMR.length?(()=>{const lw=sw-14,k=Math.min(lw/230,11/90),lx=su+(sw-230*k)/2,ly=8+(14-90*k)/2;return `<g transform="translate(${f1(lx)} ${f1(ly)}) scale(${k.toFixed(4)})" style="filter:drop-shadow(0 0 3px ${col})">${WMR.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sh(col,1.8)}"/>`).join('')}</g>`})():`<text x="${f1(su+sw/2)}" y="${f1(15+fs*.36)}" text-anchor="middle" font-size="${f1(fs)}" style="font-family:${fam};fill:${sh(col,1.8)};filter:drop-shadow(0 0 3px ${col})">${esc(nm)}</text>`}</g>`;
  const board=`<rect x="14" y="8" width="30" height="20" rx="1.5" fill="#2f3a30" stroke="#8a6a4a" stroke-width="1.4"/>${[0,1,2].map(j=>`<rect x="18" y="${12.5+j*4.6}" width="${[16,12,18][j]}" height="1.3" fill="#e8f0e0" opacity=".7"/><rect x="38" y="${12.5+j*4.6}" width="3" height="1.3" fill="${col}"/>`).join('')}`;
 if(bz==='pub')db+=`<rect x="28" y="24" width="136" height="15" fill="${col}" opacity=".18"/>${[0,1].map(j=>`<rect x="28" y="${31+j*8}" width="136" height="1.4" fill="#6d5238"/>${Array.from({length:22},(_,q)=>`<rect x="${30+q*6.1}" y="${25.4+j*8-(q%3)*1}" width="3.2" height="${5.6+(q%3)}" rx="1" fill="${['#2f7a4a','#8a4a2a','#c9a25a','#5a1f2a','#bfe3c8'][(q+j*2)%5]}"/>`).join('')}`).join('')}`;
 if(bz==='grande')db+=`<text x="96" y="31" text-anchor="middle" font-size="6.4" fill="#c9a25a" letter-spacing="2">★★★★</text>${[30,162].map(u=>`<circle cx="${u}" cy="20" r="5" fill="#fff2c9" opacity=".35"/><rect x="${u-1.5}" y="18" width="3" height="6" rx="1" fill="#c9a25a"/>`).join('')}`;
 if(bz==='heladeria')db+=`<path d="M22 20l7 18 7-18z" fill="#e3b26b"/><path d="M22 20l14 0M24 25l10 0M26 30l6 0" stroke="#c48a3e" stroke-width=".8"/><circle cx="25.5" cy="16.5" r="4.6" fill="#f3c6d4"/><circle cx="32.5" cy="16.5" r="4.6" fill="#bfe3c8"/><circle cx="29" cy="11" r="4.6" fill="#8b5a3c"/><circle cx="29" cy="6" r="1.6" fill="#c8553d"/>`;
 if(bz==='cafeteria')db+=`<rect x="58" y="34" width="76" height="1.6" fill="#c9a25a"/>${[0,1,2,3].map(q=>`<rect x="${62+q*18}" y="${28}" width="11" height="6" rx="1" fill="${['#f3c6d4','#8b5a3c','#f7e7a8','#fbe3ea'][q]}"/><rect x="${62+q*18}" y="27" width="11" height="1.6" rx=".8" fill="#fff"/><circle cx="${67.5+q*18}" cy="26.6" r="1" fill="#c8553d"/>`).join('')}`;
 if(['cafe','comida','bistro'].includes(bz))db+=board;
 if(bz==='pos')db+=`<rect x="38" y="25" width="116" height="13" rx="1.5" fill="#1b1e19"/>${[0,1,2].map(q=>`<rect x="${40+q*38}" y="26.5" width="36" height="10" rx="1" fill="#fbf3e0"/><circle cx="${48+q*38}" cy="31.5" r="3.4" fill="${['#e9a23b','#c8553d','#7aa95c'][q]}"/><rect x="${54+q*38}" y="29" width="16" height="1.6" fill="#2b2e28"/><rect x="${54+q*38}" y="32.4" width="9" height="2" fill="${col}"/>`).join('')}`;
 if(bz==='minimarket')db+=[24].map(u=>`<path d="M${u} 12l2.4 3.6 4.2-1.2-1.2 4.2 3.6 2.4-3.6 2.4 1.2 4.2-4.2-1.2-2.4 3.6-2.4-3.6-4.2 1.2 1.2-4.2-3.6-2.4 3.6-2.4-1.2-4.2 4.2 1.2z" fill="#f0d27a"/><text x="${u}" y="23.6" text-anchor="middle" font-size="4" font-weight="700" fill="#c8553d" font-family="Space Grotesk,sans-serif">%</text>`).join('');
 if(bz==='sushi')db+=[20,34].map(u=>`<path d="M${u} 6v3" stroke="#2b2e28" stroke-width=".6"/><ellipse cx="${u}" cy="15" rx="5" ry="6.4" fill="#c8553d"/><rect x="${u-3}" y="8.4" width="6" height="1.4" fill="#2b2e28"/><rect x="${u-3}" y="20.2" width="6" height="1.4" fill="#2b2e28"/><ellipse cx="${u}" cy="15" rx="5" ry="6.4" fill="none" stroke="#9a3a2a" stroke-width=".4"/>`).join('');
 const decoB=fL(-RW,-RD,RH,db);
 /* muebles por zona y rubro */
 const items=[];const put=(x,y,svg)=>items.push({x,y,s:svg});
 /* mesón de atención */
 const wheel=(x,y,z,k=1)=>fL(x-8.5*k,y,z,`<g transform="scale(${k})">${k<1?'':'<path d="M-.5 0a9 9 0 0 1 18 0z" fill="#22251f"/>'}<circle cx="8.5" cy="0" r="6.6" fill="#1b1e19"/><circle cx="8.5" cy="0" r="2.8" fill="#9aa0a6"/><circle cx="8.5" cy="0" r="1" fill="#2b2e28"/></g>`);
 if(bz==='truck')put(-16.5,7,B_(-16.5,7,0,137,14,11,sh(col,.95),{top:'#dfe2de'})+fL(-85,14,11,`<rect y="1" width="137" height="1.8" fill="#fff" opacity=".85"/><rect y="9.4" width="137" height="1.6" fill="${sh(col,.62)}"/><text x="40" y="7.6" font-size="5.2" font-family="${fam}" fill="#fff">${nm}</text>`)+wheel(-62,14,4)+wheel(26,14,4));
 else put(-10,7,B_(-10,7,0,60,14,11,bz==='grande'?'#5a3a2a':bz==='pub'?'#5a3a24':'#3a3e37',{top:bz==='pub'?'#8a5a32':'#f1ebe0'})+fL(-40,14,11,`<rect width="60" height="2" fill="${bz==='grande'?'#c9a25a':col}"/>`));
 /* cocina al fondo izquierda: mesón con cocina */
 const KIT=on.includes(2);
 if(KIT)put(-74,-34,B_(-74,-34,0,16,40,12,'#c9ccc6',{top:'#e7e8e4'})+fl(-82,-30,12,`<rect x="2" y="2" width="12" height="16" rx="1" fill="#2b2e28"/>${[[5,6],[11,6],[5,13],[11,13]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.2" fill="none" stroke="#e46a3a" stroke-width=".9"/>`).join('')}`)+C_(-74,-46,12,3.4,4,'#9aa0a6'));
 /* bodega al fondo derecha */
 if(on.includes(5)||bz==='minimarket'){const sx=bz==='truck'?22:56;put(sx,-53,B_(sx,-53,0,40,10,30,'#8a6a4a',{top:'#a3825f'})+fL(sx-20,-48,30,[0,1,2].map(j=>`<rect y="${j*10+8.6}" width="40" height="1.4" fill="#6d5238"/>${[0,1,2,3,4,5].map(q=>`<rect x="${2+q*6.4}" y="${j*10+2}" width="5" height="6.6" fill="${['#e9a23b','#7aa95c','#c8553d','#d9d2c4','#4f7fb0','#f0d27a'][(q+j*2)%6]}"/>`).join('')}`).join('')))}
 /* oficina adelante derecha */
 if(on.includes(6))put(56,32,B_(56,32,0,30,18,10,'#8a6a4a',{top:'#c3a27e'})+C_(64,46,0,3.4,6,'#2b2e28'));
 /* mesa del garzón o mesas de clientes */
 const tbl=(x,y,c='#efe8dc')=>bz==='grande'?C_(x-11,y,0,3.2,6,'#6b2a35',{top:'#7a2e3a'})+C_(x,y+11,0,3.2,6,'#6b2a35',{top:'#7a2e3a'})+C_(x,y,0,1.4,7,'#3a3e37')+C_(x,y,6.6,9.6,3.8,'#fbfaf5',{top:'#fff'})+C_(x+5,y-5,10.4,.7,2.6,'#f3ece0')+`<circle cx="${f1(P(x+5,y-5,13.8)[0])}" cy="${f1(P(x+5,y-5,13.8)[1])}" r="1" fill="#f7c35a"/>`
  :B_(x,y,9,16,16,1.4,'#8a6a4a',{top:c})+C_(x,y,0,1.4,9,'#3a3e37')+C_(x-11,y,0,3.2,6,'#2b2e28')+C_(x,y+11,0,3.2,6,'#2b2e28')+(bz==='bistro'?C_(x+5,y-5,10.4,.7,2.6,'#f3ece0')+`<circle cx="${f1(P(x+5,y-5,13.8)[0])}" cy="${f1(P(x+5,y-5,13.8)[1])}" r="1" fill="#f7c35a"/>`:'');
 const DN=on.includes(1)&&kd!=='numero'&&!['sushi','minimarket','pos','truck'].includes(bz);
 if(DN)put(-5,42,tbl(-5,42));
 else if(on.includes(1))put(-5,42,bz==='sushi'?B_(-5,42,0,20,14,10,'#9aa0a6',{top:'#e7e8e4'})+B_(3,40,10,5,5,5,'#c9a06b',{top:'#ddb27a'})+B_(3,46,10,4,4,4,'#c9a06b',{top:'#ddb27a'})+fl(-15,35,10.05,`<rect x="1" y="2" width="6" height="10" fill="#fff" opacity=".8"/>`):B_(-5,42,0,10,10,10,bz==='minimarket'?'#c8553d':'#3a3e37',{top:'#f1ebe0'}));
 const front={bistro:'tables',grande:'tables',cafe:'lounge',comida:'highbar',pub:'bar',heladeria:'freezer',cafeteria:'vitrina',minimarket:'aisle',sushi:'boxes',pos:'stools',truck:'stools',gen:'tables'}[bz];
 if(front==='tables'){put(-56,44,tbl(-56,44));if(!on.includes(6))put(40,40,tbl(40,40))}
 if(bz==='pos'){[-42,-26,-10].forEach(x=>put(x,27,C_(x,27,0,2.4,.8,'#3a3e37')+C_(x,27,0,.8,10,'#c9ccc6')+C_(x,27,10,1.2,1,'#9aa0a6')));put(-26,27.1,poly([[-42,27,8.6],[-10,27,8.6],[-10,27,7.2],[-42,27,7.2]],col))}
 else if(front==='bar'||front==='stools')[-34,-22,-10].forEach(x=>put(x,22,C_(x,22,0,1,8,'#3a3e37')+C_(x,22,8,3.6,1.6,col)));
 if(front==='bar')put(-76,-30,C_(-76,-30,0,6,13,'#8a5a32',{top:'#a8743f'})+C_(-76,-30,4.2,6.2,1,'#3a3e37')+C_(-76,-30,9,6.2,1,'#3a3e37')+C_(-76,-44,0,6,13,'#8a5a32',{top:'#a8743f'})+C_(-76,-44,4.2,6.2,1,'#3a3e37')+C_(-76,-44,9,6.2,1,'#3a3e37')+C_(-76,-37,13,6,13,'#8a5a32',{top:'#a8743f'})+C_(-76,-37,17.2,6.2,1,'#3a3e37')+C_(-76,-37,22,6.2,1,'#3a3e37'));
 if(front==='freezer')put(-50,42,B_(-63,42,0,14,14,11,'#f3f1ec',{top:'#e8eef0'})+fl(-69,35,11,`<rect x="1.5" y="2" width="11" height="10" rx="1" fill="#cfe6f2"/>`)+B_(-43,42,0,26,14,11,'#f3f1ec',{top:'#e8eef0'})+fl(-56,35,11,[0,1,2,3].map(q=>`<rect x="${1.5+q*6.2}" y="2" width="5" height="10" rx="1" fill="${['#f3c6d4','#f7e7a8','#8b5a3c','#bfe3c8'][q]}"/>`).join('')));
 if(front==='vitrina')put(-56,42,B_(-56,42,0,26,14,7,'#f3f1ec',{top:'#f3f1ec'})+B_(-56,42,7,26,14,8,'#cfe6f2',{op:.55,top:'#e6f3fa'})+C_(-62,42,7.5,3.4,3,'#f2c6d2',{top:'#fbe3ea'})+C_(-51,42,7.5,3.4,3,'#8b5a3c',{top:'#a36d4b'}));
 if(front==='aisle')put(-56,44,B_(-56,44,0,10,30,20,'#6d5238',{top:'#8a6a4a'})+fR(-51,59,20,[0,1].map(j=>`<rect y="${j*9+8}" width="30" height="1.2" fill="#4a3826"/>${[0,1,2,3,4].map(q=>`<rect x="${1.5+q*5.8}" y="${j*9+2}" width="4.4" height="6" fill="${['#e9a23b','#7aa95c','#c8553d','#4f7fb0','#f0d27a'][(q+j)%5]}"/>`).join('')}`).join('')));
 if(front==='boxes'&&0)put(-62,46,B_(-62,46,0,12,12,7,'#c9a06b',{top:'#ddb27a'})+B_(-61,45,7,10,10,6,'#c9a06b',{top:'#ddb27a'})+fl(-66,40,13,`<rect x="1" y="4" width="8" height="2" fill="${col}"/>`));
 /* detalle: gente, platos, luces, planta, reloj, pizarra, vapor */
 const SK=['#e8c4a0','#c98f65','#8d5a3b','#f0d3b5'],HR=['#2b2e28','#5a3a24','#c9a25a','#1b1e19'];
 const per=(x,y,shirt,n,o={})=>{if(!o.keep)return '';const z=o.sit?6:0;let g=o.sit?'':C_(x,y,0,1.8,6,'#2f3330');g+=C_(x,y,z+6,2.9,6.6,shirt,{top:sh(shirt,1.1)});
  if(o.apron)g+=fL(x-2.2,y+2.6,z+12,`<rect width="4.4" height="6" fill="#fff" opacity=".9"/>`);
  g+=C_(x,y,z+12.6,2.2,3.4,SK[n%4],{top:SK[n%4]});g+=o.helmet?C_(x,y,z+15.2,2.8,2.6,col,{top:sh(col,1.2)}):o.chef?C_(x,y,z+16,2.1,3,'#fff',{top:'#fff'}):C_(x,y,z+16,2.35,1,HR[n%4],{top:HR[n%4]});
  if(o.tray)g+=C_(x+3.4,y+1,z+11,3.2,.6,'#d9dcd6',{top:'#f3f4f1'})+C_(x+3.4,y+1,z+11.6,1.4,1.4,col);
  return `<g class="hpp">${g}</g>`};
 const plate=(x,y,z,c)=>''&&C_(x,y,z,2.4,.5,'#e7e8e4',{top:'#fff'})+C_(x,y,z+.5,1.2,.7,c,{top:sh(c,1.15)});
 const FC=['#e46a3a','#7aa95c','#e9a23b','#c8553d'];
 /* platos y vaso sobre las mesas */
 const dine=(x,y,n)=>{put(x-10.8,y+.1,per(x-11,y,['#4f7fb0','#7aa95c','#c8553d','#e9a23b'][n%4],n,{sit:1}))};
 if(front==='tables'){dine(-56,44,1);if(!on.includes(6))dine(40,40,2)}
 if(DN){dine(-5,42,3);put(18,30,per(18,30,'#1b1e19',2,{tray:1}))}
 /* quien atiende detrás del mesón y quien cocina */
 put(-24,-7,per(-24,-7,col,0,{apron:1}));
 if(KIT)put(-60,-30,per(-60,-30,'#f3f1ec',1,{chef:1,apron:0}));
 /* clientes */
 if(front==='bar'||bz==='truck')put(-22,22.2,per(-22,22,['#4f7fb0','#c8553d'][0],3,{sit:1}));
 put(6,27,per(6,27,'#7aa95c',3));
 if(['heladeria','cafeteria','minimarket','pos','truck'].includes(bz))put(-4,31,per(-4,31,'#e9a23b',0));
 /* planta junto a la puerta */
 if(!['truck','minimarket','pos','sushi'].includes(bz))put(-76,12,C_(-76,12,0,3.6,5,'#b5643a',{top:'#8a4a2a'})+[[0,0,9,4.6],[-2,1.5,12,3.4],[2,-1,13,3.2],[0,0,15.5,2.6]].map(([a,b,z,r])=>`<circle cx="${f1(P(-76+a,12+b,z)[0])}" cy="${f1(P(-76+a,12+b,z)[1])}" r="${r}" fill="${['#4f8a4a','#6aa35a','#5c9a52','#7cb866'][Math.round(z)%4]}"/>`).join(''));
 /* luz cálida en el piso bajo las mesas */
 const pool=(x,y,r)=>fl(x-r,y-r,.05,`<circle cx="${r}" cy="${r}" r="${r}" fill="#fff2c9" opacity=".22"/><circle cx="${r}" cy="${r}" r="${f1(r*.6)}" fill="#fff2c9" opacity=".22"/>`);
 let lights=pool(-20,24,22)+pool(-56,44,16)+(front==='tables'&&!on.includes(6)?pool(40,40,16):'')+(KIT?pool(-70,-30,14):'');
 /* felpudo en la puerta */
 const mat=bz==='truck'?'':fl(-RW,24,.1,`<rect width="7" height="20" rx="1.5" fill="${sh(col,.7)}"/><rect x="1.4" y="2" width="4.2" height="16" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`);
 /* reloj y pizarra del menú en el fondo; vapor sobre la cocina */
 const clock=`<circle cx="160" cy="16" r="6" fill="#fbfaf5" stroke="#2b2e28" stroke-width="1.4"/><path class="hclk" d="M160 16V12" stroke="#2b2e28" stroke-width="1" stroke-linecap="round"/><path d="M160 16h3" stroke="${col}" stroke-width="1" stroke-linecap="round"/>`;
 const decoB2=fL(-RW,-RD,RH,clock);
 const st=P(-74,-38,17),stm=[0,1,2].map(q=>`<path class="hstm" style="--d:${q*.7}s" d="M${f1(st[0]+q*4-4)} ${f1(st[1])}c-2 -3 2 -5 0 -8s2 -5 0 -8" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`).join('');
 if(KIT)put(-73,-33,stm);
 /* sello de cada rubro: lo que hace que el local se reconozca */
 const umb=(x,y,z,r,c)=>{const tr=[];for(let k=0;k<12;k++){const a=k/12*6.283,b=(k+1)/12*6.283,m=(a+b)/2;tr.push({d:Math.cos(m)+Math.sin(m),s:poly([[x,y,z+4.5],[x+r*Math.cos(a),y+r*Math.sin(a),z],[x+r*Math.cos(b),y+r*Math.sin(b),z]],k%2?'#fbfaf5':c)})}return tr.sort((p,q)=>p.d-q.d).map(t=>t.s).join('')};
 if(bz==='truck'){
  [-84,51].forEach(x=>put(x,13,B_(x,13,11,2,2,RH-11,sh(col,.8))));
  put(68,-21,B_(68,-21,0,32,66,38,sh(col,1),{top:sh(col,1.12)})+fR(84,12,38,`<rect x="6" y="3" width="54" height="14" rx="2" fill="#9fc6dc"/><rect x="6" y="3" width="54" height="5" rx="2" fill="#fff" opacity=".4"/><rect x="12" y="22" width="42" height="7" rx="1" fill="#2b2e28"/>${[0,1,2,3,4].map(q=>`<rect x="14" y="${23+q*1.3}" width="38" height=".5" fill="#9aa0a6"/>`).join('')}<rect x="2" y="22" width="7" height="5" rx="1.2" fill="#f7e7a8"/><rect x="57" y="22" width="7" height="5" rx="1.2" fill="#f7e7a8"/><rect y="33" width="66" height="5" fill="#3a3e37"/>`)
   +fL(52,12,38,`<rect x="5" y="4" width="20" height="13" rx="2" fill="#9fc6dc"/><rect x="5" y="4" width="20" height="4" rx="2" fill="#fff" opacity=".4"/><path d="M3 2v34" stroke="${sh(col,.7)}" stroke-width=".8"/><rect x="19" y="21" width="4.4" height="1.4" fill="#2b2e28"/><rect y="33" width="32" height="5" fill="#3a3e37"/>`)+wheel(68,12,4));
  const tb=(x,y)=>{put(x,y,C_(x,y,0,4.6,.8,'#3a3e37')+C_(x,y,0,.9,12,'#3a3e37')+C_(x,y,12,6.4,1,'#8a6a4a',{top:'#c3a27e'})+C_(x,y,13,.6,13,'#9aa0a6')+plate(x+2,y-2,13,FC[1])+C_(x-3,y+1,13,1,2.6,'#cfe6f2',{op:.8,top:'#e6f3fa'})+umb(x,y,24,12,col));
   [[-9,4],[6,7]].forEach(([a,b],n)=>put(x+a,y+b,C_(x+a,y+b,0,.9,7,'#3a3e37')+C_(x+a,y+b,7,3,1.4,'#2b2e28')+per(x+a,y+b,['#4f7fb0','#7aa95c'][n],n+1,{sit:1})))};
  tb(-60,47);if(!on.includes(6))tb(26,48);
  put(-76,32,B_(-76,32,0,1.6,10,14,'#2f3a30',{top:'#2f3a30'})+fR(-75.2,37,14,`<rect x="1" y="1.5" width="8" height="11" fill="#3d4a3e"/>${[0,1,2,3].map(j=>`<rect x="2" y="${3.4+j*2.4}" width="${[6,4,5,3][j]}" height=".9" fill="#e8f0e0" opacity=".8"/>`).join('')}`));
  put(-70,52,C_(-70,52,0,3.4,9,'#4f7a4a',{top:'#3a5c36'}));
  put(200,0,(()=>{let g='';const n=10,x0=-85,L=137;for(let i=0;i<n;i++){const a=x0+L*i/n,b=x0+L*(i+1)/n;g+=poly([[a,14,RH],[b,14,RH],[b,25,RH-5],[a,25,RH-5]],i%2?'#fbfaf5':col)+poly([[a,25,RH-5],[b,25,RH-5],[b,25,RH-8],[(a+b)/2,25,RH-6.6],[a,25,RH-8]],i%2?'#e7e2d8':sh(col,.78))}
   return g+[x0+4,x0+L-4].map(x=>`<path d="M${P(x,14,RH-12).map(f1).join(' ')}L${P(x,24,RH-5.5).map(f1).join(' ')}" stroke="#2b2e28" stroke-width=".8"/>`).join('')})());
 }
 if(bz==='grande'){
  put(-4,-52,B_(-4,-52,0,56,10,10,'#5a3a2a',{top:'#f3efe6'})+fL(-32,-47,10,`<rect width="56" height="1.4" fill="#c9a25a"/>`)+[-24,-11,2,15].map(x=>C_(x,-52,10,3.6,1,'#9aa0a6',{top:'#c9ccc6'})+C_(x,-52,11,3.1,2.6,'#d9dcd6',{top:'#eef0ec'})+C_(x,-52,13.6,.6,.8,'#9aa0a6')).join('')+B_(-4,-47.5,10,56,.6,8,'#cfe6f2',{op:.35,top:'#e6f3fa'}));
  put(-66,30,B_(-66,30,0,8,7,13,'#5a3a2a',{top:'#c9a25a'})+fL(-70,33.5,13,`<rect x="1" y="3" width="6" height="2" fill="#c9a25a"/>`)+C_(-64,29,13,1.4,1,'#c9a25a',{top:'#e3c27a'})+C_(-64,29,14,.4,.6,'#c9a25a'));
  put(-70,26,per(-70,26,'#1b1e19',3,{}));
  put(66,8,C_(60,4,0,.9,1.6,'#2b2e28')+C_(72,4,0,.9,1.6,'#2b2e28')+C_(60,12,0,.9,1.6,'#2b2e28')+C_(72,12,0,.9,1.6,'#2b2e28')+B_(66,8,2,16,10,1,'#c9ccc6',{top:'#e7e8e4'})+[[59,1.5],[73,1.5],[59,14.5],[73,14.5]].map(([a,b])=>B_(a,b,2,.8,.8,7,'#9aa0a6')).join('')+B_(66,8,9,17,11,.8,'#fbfaf5',{top:'#fff'})+C_(64,8,9.8,3.4,2,'#c9ccc6',{top:'#e7e8e4'})+C_(64,8,11.8,2.4,1.4,'#d9dcd6',{top:'#f3f4f1'})+C_(64,8,13.2,.5,.6,'#9aa0a6')+C_(70,6,9.8,.9,3,'#bfe3c8',{op:.8})+B_(70,11,9.8,3,2,.6,'#f3c6d4'));
 }
 if(bz==='sushi'){
  put(-80,2,B_(-80,2,0,8,24,11,'#3a3e37',{top:'#e7e8e4'})+[-6,1,8].map((y,n)=>B_(-80,y,11,5,5,5.4,'#c9a06b',{top:'#ddb27a'})+fL(-82.5,y+2.5,15.4,`<rect y="1.5" width="5" height="1.6" fill="${col}"/>`)).join(''));
  put(-66,6,per(-66,6,'#2b2e28',1,{helmet:1}));
  const mx=-54,my=46;put(mx,my,B_(mx+1,my,4,14,4,5,'#c9ccc6',{top:'#e7e8e4'})+B_(mx-1,my,9,8,4.4,1.6,'#2b2e28')+B_(mx-6,my,10.6,9,9,8,col,{top:sh(col,1.15)})+fL(mx-10.5,my+4.5,18,`<rect x="1.5" y="3" width="6" height="1.4" fill="#fff" opacity=".85"/>`)+C_(mx+8,my,9,.5,6,'#2b2e28')+B_(mx+8,my,15,1,7,.8,'#2b2e28')+wheel(mx-6,my+2.3,3.4,.52)+wheel(mx+9,my+2.3,3.4,.52));
 }
 if(bz==='pub')put(-17,5,B_(-17,5,11,8,2.4,1.2,'#9aa0a6',{top:'#c9ccc6'})+[-20,-17,-14].map((x,n)=>C_(x,5,12.2,.6,4.6,'#c9ccc6')+C_(x,5,16.6,.8,2.6,['#c9a25a','#2f7a4a','#5a1f2a'][n])).join('')+C_(-10.5,9,11,1.6,4,'#e9a23b',{op:.85,top:'#fbf3e0'}));
 if(bz==='minimarket'){put(-34,46,B_(-34,46,0,10,30,20,'#6d5238',{top:'#8a6a4a'})+fR(-29,61,20,[0,1].map(j=>`<rect y="${j*9+8}" width="30" height="1.2" fill="#4a3826"/>${[0,1,2,3,4].map(q=>`<rect x="${1.5+q*5.8}" y="${j*9+2}" width="4.4" height="6" fill="${['#4f7fb0','#e9a23b','#7aa95c','#c8553d','#f0d27a'][(q+j)%5]}"/>`).join('')}`).join('')));
  put(-58,-8,[0,1,2].map(j=>B_(-58,-8,j*2.6,8,6,2.6,'#c8553d',{top:'#e06a50'})).join(''));}
 if(['cafe','comida','cafeteria','heladeria'].includes(bz)){put(4,-53,B_(4,-53,0,44,10,12,'#8a6a4a',{top:'#e7e8e4'})+(
  bz==='cafe'?B_(-8,-53,12,14,8,9,'#9aa0a6',{top:'#c9ccc6'})+fL(-15,-49,21,`<rect x="2" y="2" width="10" height="2.4" fill="#2b2e28"/><circle cx="4" cy="7" r="1.1" fill="#2b2e28"/><circle cx="10" cy="7" r="1.1" fill="#2b2e28"/>`)+C_(10,-53,12,2.4,7,'#2b2e28',{top:'#5a3a24'})+[16,20,24].map(x=>C_(x,-53,12,1.3,2.2,'#fbfaf5',{top:'#fff'})).join('')
  :bz==='comida'?fl(-16,-57,12.1,`<rect width="22" height="8" rx="1" fill="#2b2e28"/>${[0,1,2].map(q=>`<rect x="${2+q*7}" y="2" width="5" height="4" rx="1.6" fill="#d9a35a"/>`).join('')}`)+[14,18].map((x,n)=>C_(x,-53,12+n*0,2.6,2,'#e3b26b',{top:'#f0c987'})).join('')+C_(14,-53,14,2.6,1.6,'#e3b26b',{top:'#f0c987'})
  :bz==='cafeteria'?C_(-6,-53,12,4.2,1,'#c9ccc6',{top:'#e7e8e4'})+C_(-6,-53,13,.6,3,'#c9ccc6')+C_(-6,-53,16,4,3.4,'#f3c6d4',{top:'#fbe3ea'})+C_(-6,-53,19.4,2.6,3,'#fbfaf5',{top:'#fff'})+C_(-6,-53,22.4,.5,.8,'#c8553d')+C_(12,-53,12,3.4,3,'#8b5a3c',{top:'#a36d4b'})
  :[-10,-3,4,11,18].map((x,n)=>C_(x,-53,12,2.4,3.4,['#f3c6d4','#f7e7a8','#8b5a3c','#bfe3c8','#c8553d'][n],{top:sh(['#f3c6d4','#f7e7a8','#8b5a3c','#bfe3c8','#c8553d'][n],1.15)})).join('')));
  if(bz==='heladeria')put(22,48,C_(22,48,0,.6,13,'#9aa0a6')+C_(22,48,0,5.6,.8,'#3a3e37')+C_(22,48,9,6,1,'#fbfaf5',{top:'#fff'})+umb(22,48,20,12,col));
 }
 /* composición propia de cada rubro */
 const stool=(x,y,h=8)=>C_(x,y,0,.9,h,'#3a3e37')+C_(x,y,h,3,1.4,'#2b2e28',{top:sh(col,.9)});
 const sitP=(x,y,c,n)=>put(x+.1,y+.1,per(x,y,c,n,{sit:1}));
 if(bz==='bistro'){[[-32,52,4],[24,52,5]].forEach(([x,y,n])=>{if(x>0&&on.includes(6))return;put(x,y,tbl(x,y));dine(x,y,n)});
  put(-62,-14,B_(-62,-14,12,8,3,10,'#c9ccc6')+fl(-66,-15.5,22,`<rect width="8" height="3" fill="#e7e8e4"/>`)+[[-64,-14],[-60,-14]].map(([a,b])=>plate(a,b,12,FC[2])).join(''));
  put(30,26,per(30,26,'#1b1e19',1,{tray:1}));}
 if(bz==='pub'){put(-50,44,B_(-50,44,0,32,18,8,'#5a3a24',{top:'#2f7a4a'})+fl(-66,35,8.05,`<rect x="1.5" y="1.5" width="29" height="15" fill="none" stroke="#6b4a2a" stroke-width="1.6"/>${[[2,2],[16,1.6],[30,2],[2,16],[16,16.4],[30,16]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.3" fill="#1b1e19"/>`).join('')}${[[9,7,'#f0d27a'],[11,9,'#c8553d'],[13,7,'#4f7fb0'],[11,5,'#1b1e19'],[24,10,'#fff']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="1.1" fill="${c}"/>`).join('')}<path d="M26 10L36 18" stroke="#c9a25a" stroke-width=".9"/>`)+[[-64,37],[-36,37],[-64,51],[-36,51]].map(([a,b])=>B_(a,b,0,2,2,8,'#3a3e37')).join(''));
  put(-40,30,per(-40,30,'#c8553d',2));
  [2,10].forEach(x=>put(x,22,stool(x,22)));
  if(!on.includes(6)){put(28,48,C_(28,48,0,.9,14,'#3a3e37')+C_(28,48,14,5,1,'#5a3a24',{top:'#8a5a32'})+C_(30,47,15,1.2,3,'#e9a23b',{op:.85,top:'#fbf3e0'}));put(20,50,stool(20,50,10));sitP(20,50,'#4f7fb0',1)}}
 if(bz==='cafe'){const sx=-70,sy=40;put(sx,sy,B_(sx,sy,0,10,26,5,'#7a4a3a',{top:'#9a5e4a'})+B_(sx-4,sy,5,3,26,8,'#7a4a3a',{top:'#9a5e4a'})+[sy-11,sy+11].map(y=>B_(sx,y,5,10,3,3,'#7a4a3a',{top:'#9a5e4a'})).join('')+[sy-6,sy+5].map(y=>B_(sx+1,y,5,7,9,1.6,'#e9d3b5',{top:'#f3e2c8'})).join(''));
  sitP(-69,34,'#4f7fb0',0);put(-69,34.2,fl(-66,33,12,`<rect width="5" height="3.4" fill="#2b2e28"/>`));
  put(-52,42,C_(-52,42,0,5,5,'#5a3a24',{top:'#8a5a32'})+C_(-51,41,5,1.2,2,'#fbfaf5',{top:'#5a3a24'})+C_(-54,43,5,1.2,2,'#fbfaf5',{top:'#5a3a24'}));
  put(-46,30,B_(-46,30,0,10,10,8,'#c9a25a',{top:'#e0bf7a'})+B_(-50,30,8,2,10,7,'#c9a25a'));
  if(!on.includes(6)){put(28,48,C_(28,48,0,.9,9,'#3a3e37')+C_(28,48,9,6,1,'#efe8dc',{top:'#fbfaf5'})+C_(29,47,10,1.2,2,'#fbfaf5',{top:'#5a3a24'}));sitP(20,48,'#7aa95c',2)}}
 if(bz==='comida'){put(-80,0,B_(-80,0,10,6,26,1.4,'#8a6a4a',{top:'#c3a27e'})+B_(-80,0,0,2,22,10,'#6d5238'));[-8,0,8].forEach((y,n)=>{put(-72,y,stool(-72,y,9));if(n!==1)put(-71.9,y+.1,per(-72,y,['#c8553d','#4f7fb0'][n/2],n+1,{sit:1}))});
  put(-48,46,B_(-48,46,13,30,10,1.4,'#8a6a4a',{top:'#c3a27e'})+[[-62,42],[-34,42],[-62,50],[-34,50]].map(([a,b])=>B_(a,b,0,1.4,1.4,13,'#3a3e37')).join('')+plate(-54,46,14.4,FC[0])+plate(-42,46,14.4,FC[2]));
  [-56,-40].forEach((x,n)=>{put(x,54,stool(x,54,9));sitP(x,54,['#e9a23b','#7aa95c'][n],n)});}
 if(bz==='pos'){[[-66,34],[-66,48]].forEach(([x,y])=>put(x,y,B_(x,y,0,5,6,4,'#2b2e28')+B_(x,y,4,3,5,16,'#3a3e37',{top:'#2b2e28'})+fR(x+1.6,y+2.4,19,`<rect x=".6" y="1" width="3.8" height="9" rx=".6" fill="${col}" opacity=".85"/><rect x="1.2" y="2" width="2.6" height="2" fill="#fff" opacity=".8"/>`)));
  put(-62,40,per(-62,40,'#4f7fb0',2));
  put(-74,-34,B_(-74,-34,0,14,30,22,'#c9ccc6',{top:'#e7e8e4'})+fR(-67,-19,22,`<rect x="2" y="2" width="26" height="14" fill="#cfe6f2"/>${[0,1].map(j=>[0,1,2,3,4].map(q=>`<rect x="${3.5+q*5}" y="${3+j*7}" width="3" height="5.4" rx="1" fill="${['#c8553d','#4f7fb0','#e9a23b','#7aa95c'][(q+j)%4]}"/>`).join('')).join('')}`)+B_(-74,-34,22,10,22,2,'#9aa0a6'));
  put(30,52,B_(30,52,0,10,8,12,'#3a3e37',{top:'#2b2e28'})+fL(25,56,12,`<rect x="1" y="2" width="8" height="3" fill="${col}"/>`)+B_(30,52,12,8,6,3,'#c8553d',{top:'#e06a50'}));}
 if(bz==='sushi'){put(-6,-52,B_(-6,-52,0,46,10,12,'#c9ccc6',{top:'#e7e8e4'})+[-22,-10,2,14].map((x,n)=>n%2?C_(x,-52,12,3,1.6,'#2b2e28',{top:'#3d4239'}):fl(x-4,-55,12.05,`<rect width="8" height="6" rx="1" fill="#fbfaf5"/>${[1.5,4].map(a=>[2,5].map(b=>`<circle cx="${b+.5}" cy="${a+.2}" r="1" fill="#e46a3a"/>`).join('')).join('')}`)).join(''));
  put(-14,-40,per(-14,-40,'#f3f1ec',2,{chef:1}));put(8,-40,per(8,-40,'#f3f1ec',3,{chef:1}));
  {const mx=40,my=54;put(mx,my,B_(mx+1,my,4,14,4,5,'#c9ccc6',{top:'#e7e8e4'})+B_(mx-1,my,9,8,4.4,1.6,'#2b2e28')+B_(mx-6,my,10.6,9,9,8,col,{top:sh(col,1.15)})+C_(mx+8,my,9,.5,6,'#2b2e28')+B_(mx+8,my,15,1,7,.8,'#2b2e28')+wheel(mx-6,my+2.3,3.4,.52)+wheel(mx+9,my+2.3,3.4,.52));put(30,48,per(30,48,'#2b2e28',2,{helmet:1}))}}
 if(bz==='cafeteria'){put(-74,-34,B_(-74,-34,0,12,26,30,'#c9ccc6',{op:.0,top:'#c9ccc6'})+[0,7,14,21].map(z=>B_(-74,-34,z+6,12,26,.8,'#9aa0a6',{top:'#d9dcd6'})+[-42,-36,-30,-24].map((y,q)=>C_(-74+((q%2)?2:-2),y+4,z+6.8,2,1.6,'#d9a35a',{top:'#e8b874'})).join('')).join('')+[[-79,-46],[-69,-46],[-79,-22],[-69,-22]].map(([a,b])=>B_(a,b,0,1,1,30,'#9aa0a6')).join(''));
  put(-56,30,B_(-56,30,0,14,26,7,'#f3f1ec',{top:'#f3f1ec'})+B_(-56,30,7,14,26,8,'#cfe6f2',{op:.55,top:'#e6f3fa'})+[22,30,38].map((y,q)=>C_(-56,y,7.5,3,3,['#8b5a3c','#f7e7a8','#f2c6d2'][q],{top:sh(['#8b5a3c','#f7e7a8','#f2c6d2'][q],1.2)})).join(''));
  if(!on.includes(6)){put(28,48,C_(28,48,0,.9,9,'#3a3e37')+C_(28,48,9,6,1,'#fbfaf5',{top:'#fff'})+C_(29,47,10,2,1.6,'#f3c6d4',{top:'#fbe3ea'}));sitP(20,48,'#c8553d',1)}}
 if(bz==='heladeria'){put(-74,-34,B_(-74,-34,0,16,40,10,'#f3f1ec',{top:'#e8eef0'})+fl(-82,-54,10,`<rect x="1.5" y="2" width="13" height="36" rx="1.5" fill="#cfe6f2"/>${[0,1,2,3,4].map(q=>`<rect x="3.5" y="${4+q*7}" width="9" height="5" rx="1" fill="${['#f3c6d4','#f7e7a8','#8b5a3c','#bfe3c8','#c8553d'][q]}"/>`).join('')}`));
  put(-40,56,B_(-40,56,5,22,6,1.4,'#c3a27e',{top:'#e0c49c'})+B_(-40,58.4,6.4,22,1,6,'#c3a27e')+[-49,-31].map(x=>B_(x,56,0,1.4,5,5,'#3a3e37')).join(''));
  sitP(-44,56,'#4f7fb0',2);put(-36,56.2,per(-36,56,'#f3c6d4',0,{sit:1}));}
 if(bz==='minimarket'){put(-74,-36,[0,1,2].map(j=>B_(-74,-46+j*10,j*5+0,14,9,4,'#c9a06b',{top:'#ddb27a'})+[0,1,2].map(q=>C_(-78+q*4,-46+j*10,j*5+4,1.6,1.4,['#c8553d','#e9a23b','#7aa95c'][(q+j)%3],{top:sh(['#c8553d','#e9a23b','#7aa95c'][(q+j)%3],1.2)})).join('')).join(''));
  put(-70,32,B_(-70,32,6,10,8,5,'#c9ccc6',{op:.5,top:'#e7e8e4'})+[[-74,29],[-66,29],[-74,35],[-66,35]].map(([a,b])=>C_(a,b,0,.8,1.4,'#2b2e28')).join('')+B_(-76,32,6,1,8,9,'#9aa0a6'));
  if(!on.includes(6))put(28,48,B_(28,48,0,10,26,18,'#6d5238',{top:'#8a6a4a'}));}
 return {floor:'<g class="rf0">'+edgeF+neon+flo+floorPat+scn+lights+mat+'</g><g class="rw0">'+wl+wb+capL+capB+capLF+capBF+decoL+decoB+decoB2+'</g>',items};
}
let hsT=null;
function sceneParts(){
 const bz=gen?'gen':F[food].biz,on=modsOf(bz),col=gen?FRIGC:BIZ[bz].c;
 GRD.clear();PI_=0;TZ=0;
 const rm=roomArt(bz,col,on),fw=roomFlow(on,col);
 const devs=on.map(i=>{const [x,y,z]=RSLOT[i];return {i,...devArt(i,col,bz,[x,y],z)}});
 const all=[...rm.items.map((t,j)=>({k:t.x+t.y,s:`<g class="hit" style="--k:${j}">${t.s}</g>`})),...devs.map((d,k)=>({k:d.x+d.y+.5,s:`<g class="hdv" data-m="${d.i}" style="--k:${k}"><g class="hdo" style="--d:${fw.dl[d.i]}s">${d.s}</g></g>`}))].sort((p,q)=>p.k-q.k);
 const rings=devs.map(d=>{const [a,b]=P(d.x,d.y,RSLOT[d.i][2]);return `<ellipse class="hring" style="--d:${fw.dl[d.i]}s" cx="${f1(a)}" cy="${f1(b)}" rx="10" ry="5.8" fill="none" stroke="${col}" stroke-width="1"/>`}).join('');
 const S=1.75,OX=0,OY=-6,badge=(d,k)=>{const [a,c]=P(d.x,d.y,d.top);const X=OX+a*S,Y=OY+c*S-14-(k%2)*12;return `<g class="hbd" data-m="${d.i}" style="--k:${k}" transform="translate(${f1(X)} ${f1(Y)})"><g><path d="M0 4V11" stroke="${col}" stroke-width="1.2"/><circle r="8.5" fill="${col}"/><g transform="translate(-6 -6) scale(.75)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${MI[d.i]}</g></g></g>`};
 const defs=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('');
 return {defs,inner:rm.floor+fw.base+rings+fw.pk+all.map(t=>t.s).join(''),badges:devs.map((d,k)=>badge(d,k)).join(''),S,OX,OY};
}
/* caja que cierra el local: paredes del frente que suben desde el piso y techo */
const WMR=[];String(wm).split('<rect').slice(1).forEach(r=>{const g=k=>{const m=r.match(new RegExp(' '+k+'="([^"]*)"'));return m?+m[1]:0};WMR.push([g('x'),g('y'),g('width'),g('height')])});
function roomShell(){
 const ext='#efe7da',ext2='#e2d8c6',rn=(i)=>((Math.sin(i*12.9898)*43758.5453)%1+1)%1;
 const px=(w,seed)=>{let o='';for(let x=4,i=0;x<w-6;x+=7)for(let y=5;y<RH-16;y+=7,i++){const r=rn(seed+i);if(r<.24)o+=`<rect class="dpx" x="${x}" y="${y}" width="4.6" height="4.6" fill="${r<.09?'#fff':'var(--hc)'}" style="--d:${(rn(seed+i+500)*.9).toFixed(2)}s"/>`}return o+`<rect class="dsc" x="-4" width="4" height="${RH-12}" fill="#fff" style="--w:${w+4}px"/>`};
 const wf=(w,c,seed)=>`<rect class="shw" width="${w}" height="${RH}" fill="${c}"/><rect class="shw shb" y="${RH-12}" width="${w}" height="12" style="fill:var(--hc)"/>${px(w,seed)}`;
 const lw=112,ls=lw/230,lx=(2*RW+3-lw)/2,ly=(2*RD+3-90*ls)/2;
 const logo=WMR.map(([x,y,w,h],i)=>`<rect class="wp" x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#f3ece0" style="--d:${(x/230*.38+rn(i+900)*.14).toFixed(2)}s"/>`).join('');
 const roof=`<g class="shr">${fl(-RW-3,-RD-3,RH,`<rect width="${2*RW+3}" height="${2*RD+3}" fill="#22251f"/><rect x="6" y="6" width="${2*RW-9}" height="${2*RD-9}" fill="none" stroke="var(--hc)" stroke-width="1.4" stroke-opacity=".8"/><g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(${ls.toFixed(4)})">${logo}</g>`)}</g>`;
 return `<g class="hshell">${fL(-RW,RD,RH,wf(2*RW,ext,1))}${fR(RW,RD,RH,wf(2*RD,ext2,77))}${roof}</g>`;
}
function heroScene(){
 rroom();
 const p=sceneParts(),hsc=$('#hsc'),svg=hsc.querySelector?hsc.querySelector('svg.hrs'):null;
 if(!svg||!svg.querySelector||!svg.querySelector('#hin')){
  hsc.innerHTML=`<svg class="hrs" viewBox="-235 -232 470 372" aria-hidden="true"><defs id="hdefs">${p.defs}</defs><g class="hroom" transform="translate(${p.OX} ${p.OY}) scale(${p.S})"><g class="hbld"><g id="hin">${p.inner}</g>${roomShell()}</g></g><g id="hbdl">${p.badges}</g></svg>`;return}
 clearTimeout(hsT);svg.classList.add('closed');
 hsT=setTimeout(()=>{svg.querySelector('#hdefs').innerHTML=p.defs;svg.querySelector('#hin').innerHTML=p.inner;svg.querySelector('#hbdl').innerHTML=p.badges;
  if(typeof hiCur!=='undefined'){hiCur=null;hiM(null)}
  hsT=setTimeout(()=>svg.classList.remove('closed'),reduce?60:420)},reduce?300:1150);
}
function tile(d,b){
 const S=95,T=12,q=(x,y,z)=>pp(x,y,z);let g='';
 for(let i=-S+19;i<S;i+=19)g+=`M${q(i,-S,0)}L${q(i,S,0)}M${q(-S,i,0)}L${q(S,i,0)}`;
 const br=[[-S,-S,1,1],[S,-S,-1,1],[S,S,-1,-1],[-S,S,1,-1]].map(([x,y,sx,sy])=>`M${q(x+sx*16,y,0)}L${q(x,y,0)}L${q(x,y+sy*16,0)}`).join('');
 const no='#'+String(tk).padStart(4,'0'),nm=b.name.length>24?b.name.slice(0,23)+'…':b.name;
 return `<g class="tile"><path d="M${q(-S,S,0)}L${q(S,S,0)}L${q(S,S,-T)}L${q(-S,S,-T)}Z" fill="#1d201b"/><path d="M${q(S,S,0)}L${q(S,-S,0)}L${q(S,-S,-T)}L${q(S,S,-T)}Z" fill="#141613"/><path d="M${q(-S,-S,0)}L${q(S,-S,0)}L${q(S,S,0)}L${q(-S,S,0)}Z" fill="#262a23"/><path d="${g}" stroke="#ee9e70" stroke-opacity=".16" stroke-width=".8" fill="none"/><path d="${br}" stroke="#ee9e70" stroke-width="2.2" fill="none" stroke-linecap="butt"/><path class="edge" d="M${q(-S,S,0)}L${q(S,S,0)}L${q(S,-S,0)}" stroke="#ee9e70" stroke-width="1.6" fill="none"/>${fL(-S+10,S,-2,`<text y="6.5" font-family="IBM Plex Mono,monospace" font-size="7.5" letter-spacing=".9" fill="#ee9e70">FRIG · COMANDA ${no}</text>`)}${fR(S,S-10,-2,`<text y="6.5" font-family="IBM Plex Mono,monospace" font-size="7.5" letter-spacing=".6" fill="#9db68f">${esc(nm.toUpperCase())}</text>`)}</g>`;
}
function pack(d,b,z0,tz,k){
 const sTZ=TZ,sPI=PI_,no='#'+String(tk).padStart(4,'0'),q=pp,ws=[];PI_=0;
 const re=/<g class="sol">([\s\S]*)<\/g><path class="wir" pathLength="1" d="([^"]*)"\/><\/g>$/;
 const K=s=>{const m=s.match(re);if(!m)return s;ws.push(m[2]);return m[1]};
 const box=(w,dd,h,z,c,o={})=>K(pr(rrect(w,dd,o.r||0),{x:0,y:0,z,h,c,...o}));
 const cyl=(r,h,z,c,o={})=>K(pr(circ(r,40),{x:0,y:0,z,h,c,...o}));
 const dome=(r,h,z,c)=>K(dm(0,0,z,r,h,c));
 const W_={m:.6,s:.58,b:.56};
 const tx=(x,y,s,size,max,fam,o='')=>{s=String(s);let r=W_[fam]*s.length,z=Math.min(size,max/r);if(z<size*.62){z=size*.62;const n=Math.max(3,Math.floor(max/(z*W_[fam]))-1);if(n<s.length)s=s.slice(0,n).trimEnd()+'…'}const fit=s.length*z*W_[fam]>max*.98?` textLength="${f1(max)}" lengthAdjust="spacingAndGlyphs"`:'';size=z;const ff=fam==='m'?'font-family="IBM Plex Mono,monospace"':fam==='s'?'font-family="Space Grotesk,sans-serif"':'style="font-family:var(--bizf)"';return `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(size)}"${fit} ${ff} ${o}>${esc(s)}</text>`};
 const band=(w,h)=>{const bh=Math.max(4,Math.min(10,h*.18));return `<rect y="${f1(h-bh)}" width="${w}" height="${f1(bh)}" style="fill:var(--biz)"/>`};
 /* etiqueta de la comanda en la cara izquierda y marca del negocio en la derecha */
 const lab=(w,h,ink='#1b1e19',sub='#5b5f58')=>{const p=w<90?7:10,m=w-2*p,nar=w<90;let s=band(w,h);
  if(h>=58)s+=tx(p,15,nar?no:'FRIG · COMANDA '+no,7.5,m,'m',`fill="${sub}" letter-spacing=".5"`)+tx(p,33,nar?d.n.split(' ')[0]:'1 × '+d.n,nar?12:15,m,'s',`font-weight="700" fill="${ink}"`)+tx(p,47,nar?d.tot:d.t+' · '+d.tot,nar?9:10,m,'m',`fill="${ink}"`);
  else if(h>=32)s+=tx(p,12,'COMANDA '+no,7,m,'m',`fill="${sub}"`)+tx(p,26,'1 × '+d.n,12,m,'s',`font-weight="700" fill="${ink}"`);
  else s+=tx(p,h*.6,'1 × '+d.n+' · '+no,Math.min(8.5,h*.42),m,'m',`font-weight="600" fill="${ink}"`);
  return s};
 const rlab=(w,h,ink='#1b1e19')=>{const p=w<70?6:9,m=w-2*p;let s=band(w,h);
  if(h>=46)s+=tx(p,15,b.rubro.toUpperCase(),7,m,'m',`fill="${ink}" opacity=".6" letter-spacing=".5"`)+tx(p,36,b.name,Math.min(14,h*.24),m,'b',`fill="${ink}"`);
  else s+=tx(p,h*.6,b.name,Math.min(10,h*.42),m,'b',`fill="${ink}"`);
  return s};
 const code=(x,y,c='#1b1e19')=>`<g fill="${c}">${[[0,0],[1,0],[3,0],[0,1],[2,1],[3,1],[1,2],[0,3],[2,3],[3,3],[1,3]].map(([i,j])=>`<rect x="${x+i*4}" y="${y+j*4}" width="4" height="4"/>`).join('')}</g>`;
 const seal=(r)=>`<circle r="${r}" style="fill:var(--biz)"/><text y="${f1(r*.32)}" text-anchor="middle" font-size="${f1(r*.9)}" fill="#fbfaf5" style="font-family:var(--bizf)">${esc(b.mono)}</text>`;
 const tag=(x,y,z)=>fL(x,y,z,`<rect width="52" height="26" rx="2" fill="#fbfaf5" stroke="#1b1e19" stroke-width=".8"/><rect width="4" height="26" style="fill:var(--biz)"/><text x="9" y="11" font-family="IBM Plex Mono,monospace" font-size="7" fill="#5b5f58">${no}</text>`+tx(9,21,d.t,8.5,38,'s','font-weight="700" fill="#1b1e19"'));
 const fold=(w,dd)=>`<path d="M${-w/2} 0H${w/2}" stroke="#000" stroke-opacity=".12" stroke-width="1.2"/>`;
 let wl='',lid='',zt=z0+70;
 if(k==='pizza'){const W=150,H=20;zt=z0+H+4;
  wl=box(W,W,H,z0,'#c79c66')+fL(-W/2,W/2,z0+H,lab(W,H))+fR(W/2,W/2,z0+H,`<g fill="#000" opacity=".22">${[0,1,2,3,4].map(i=>`<rect x="${30+i*20}" y="7" width="12" height="3" rx="1.5"/>`).join('')}</g>`);
  lid=box(W+2,W+2,4,z0+H,'#d4ad76',{top:'#e4c18c'})+fl(0,0,zt,seal(28)+tx(0,50,'PIZZA · '+b.name,9,W-34,'m','text-anchor="middle" fill="#1b1e19" font-weight="600" letter-spacing=".6"')+code(-W/2+10,-W/2+10)+tx(W/2-10,-W/2+22,no,9,60,'m','text-anchor="end" font-weight="700" fill="#1b1e19"'))}
 else if(k==='completo'){const W=170,D=64,H=38;zt=z0+H+5;
  wl=box(W,D,H,z0,'#f3eee3')+fL(-W/2,D/2,z0+H,lab(W,H))+fR(W/2,D/2,z0+H,`${[0,1,2,3].map(i=>`<rect x="${6+i*15}" width="6" height="${H}" style="fill:var(--biz)" opacity=".85"/>`).join('')}`);
  lid=box(W+2,D+2,5,z0+H,'#e7dfcf',{top:'#f8f4ea'})+fl(0,0,zt,`<path d="M${-W/2} ${-D/2}L${-W/2+40} ${D/2}M${W/2} ${-D/2}L${W/2-40} ${D/2}" stroke="#000" stroke-opacity=".1" stroke-width="1.2"/>`+tx(-50,6,b.name,13,W-110,'b','fill="#1b1e19"')+code(W/2-40,-8))}
 else if(k==='burger'){const W=104,H=22;zt=z0+H*2;
  wl=box(W,W,H,z0,'#c99d62',{r:12})+fL(-40,W/2,z0+H,lab(80,H))+fR(W/2,40,z0+H,rlab(80,H));
  lid=box(W,W,H,z0+H,'#d6af74',{r:12,ts:.86,top:'#e2bf88'})+fl(0,0,zt,seal(19)+code(-36,-36)+tx(36,36,no,7.5,40,'m','text-anchor="end" font-weight="700" fill="#1b1e19"'))}
 else if(k==='empanada'){zt=z0+80;
  wl=cyl(74,4,z0,'#9aa1a6',{top:'#c3c9cd'})+tag(-26,74,z0+4);
  lid=dome(70,68,z0+4,'#c3c9ce')+K(sp(0,0,z0+76,7,'#8f969b'))}
 else if(k==='sushi'){const W=158,D=108,H=24;zt=z0+H+8;
  wl=box(W,D,H,z0,'#1c1e1b',{r:6,top:'#2a2d29'})+fL(-W/2+6,D/2,z0+H,lab(W-12,H,'#fbfaf5','#c9cbc7'))+fR(W/2,D/2-6,z0+H,rlab(D-12,H,'#fbfaf5'));
  lid=box(W+2,D+2,8,z0+H,'#2b2e2a',{r:6,top:'#34382f'})+fl(0,0,zt,`<rect x="-12" y="${-D/2-1}" width="24" height="${D+2}" style="fill:var(--biz)"/><rect x="-40" y="-20" width="80" height="40" rx="2" fill="#fbfaf5"/>`+tx(-34,-8,'DELIVERY · '+no,6.5,68,'m','fill="#5b5f58"')+tx(-34,8,b.name,11,68,'b','fill="#1b1e19"')+code(W/2-28,-D/2+8,'#fbfaf5'))}
 else if(k==='papas'){const W=64,D=48,H=86;zt=z0+H+8;
  wl=box(W,D,H,z0,'#f6f1e7')+fL(-W/2,D/2,z0+H,lab(W,H))+fR(W/2,D/2,z0+H,`${[0,1,2].map(i=>`<rect x="${5+i*15}" width="7" height="${H}" style="fill:var(--biz)" opacity=".9"/>`).join('')}`);
  lid=box(W+2,D+2,8,z0+H,'#ebe3d4',{top:'#f9f5ec'})+fl(0,0,zt,fold(W+2,D+2))}
 else if(k==='cono'){const H=84;zt=z0+H+30;
  wl=K(pr(circ(30,40),{z:z0,h:H,c:'#f4ece2',bs:.42}))+K(pr(circ(30.6,40),{z:z0+66,h:8,c:b.c,top:'none'}))+fL(-14,23,z0+54,`<rect width="28" height="18" rx="2" fill="#fbfaf5" stroke="#1b1e19" stroke-width=".6"/><text x="4" y="12" font-family="IBM Plex Mono,monospace" font-size="6.5" font-weight="700" fill="#1b1e19">${no}</text>`);
  lid=`<g opacity=".78">${dome(31,30,z0+H,'#dcecf2')}</g>`}
 else if(k==='cafe'){const W=86,D=60,H=88;zt=z0+H+6;
  wl=box(W,D,H,z0,'#c3955d')+fL(-W/2,D/2,z0+H,lab(W,H,'#1b1e19','#4a3a28'))+fR(W/2,D/2,z0+H,`<g transform="translate(${D/2} ${H*.42})">${seal(15)}</g>`+band(D,H));
  lid=box(W+2,D+2,6,z0+H,'#ad8150',{top:'#cfa36b'})+`<path d="M${q(-20,0,zt)}C${q(-20,0,zt+42)} ${q(20,0,zt+42)} ${q(20,0,zt)}" stroke="#94693a" stroke-width="5" fill="none" stroke-linecap="round"/>`}
 else if(k==='torta'){zt=z0+84;
  wl=cyl(70,6,z0,'#efe9e2',{top:'#faf7f2'})+tag(-26,70,z0+6);
  lid=`<g opacity=".72">${dome(67,70,z0+6,'#d6ecf4')}</g>`+K(sp(0,0,z0+78,6,'#e9f4f8'))}
 else if(k==='schop'){const H=100;zt=z0+H+13;
  wl=cyl(40,H,z0,'#b3b9be',{top:'#cfd4d8'})+cyl(41,5,z0+12,'#8c9398',{top:'none'})+cyl(41,5,z0+84,'#8c9398',{top:'none'})+cyl(40.6,14,z0+44,b.c,{top:'none'})+fL(-17,40.8,z0+76,`<rect width="34" height="20" rx="2" fill="#fbfaf5"/><text x="17" y="9" text-anchor="middle" font-size="7" fill="#1b1e19" style="font-family:var(--bizf)">${esc(b.mono)}</text><text x="17" y="17" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="6" fill="#1b1e19">${no}</text>`);
  lid=cyl(40,3,z0+H,'#c6cbcf',{top:'#dde1e4'})+cyl(11,10,z0+H+3,'#2b2f2c',{top:'#3a3f3b'})}
 else {const W=108,D=74,H=64;zt=z0+H+8;
  wl=box(W,D,H,z0,'#f6f2e9')+fL(-W/2,D/2,z0+H,lab(W,H))+fR(W/2,D/2,z0+H,rlab(D,H));
  lid=box(W+2,D+2,8,z0+H,'#e9e2d3',{top:'#f8f4ec'})+fl(0,0,zt,fold(W+2,D+2)+code(-W/2+8,-D/2+8))}
 TZ=sTZ;PI_=sPI;
 const out=`<path class="pko" pathLength="1" d="${ws.join('')}" fill="none" stroke="#ee9e70" stroke-width="1.6"/>`;
 const [cx,cy]=P(0,0,(z0+zt)/2);
 const chips=[[d.t,-150,-60],['1 × '+d.n,140,-90],[d.tot,-120,40],[d.pay,150,30]].map(([t,dx,dy],i)=>{const w=Math.round(String(t).length*6.6+16);return `<g transform="translate(${f1(cx)} ${f1(cy)})"><g class="chip" style="--dx:${dx}px;--dy:${dy}px;--dd:${(.25+i*.18).toFixed(2)}s"><rect x="${-w/2}" y="-10" width="${w}" height="20" rx="3" fill="#1b1e19"/><rect x="${-w/2}" y="-10" width="3" height="20" style="fill:var(--biz)"/><text x="${-w/2+9}" y="4" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#fbfaf5">${esc(t)}</text></g></g>`}).join('');
 return `<g class="pk"><g class="wl">${wl}</g><g class="lid">${lid}</g>${out}</g><g class="dt" aria-hidden="true">${chips}</g>`;
}
/* solo el producto: a su alrededor cambian los elementos según el paso del flujo */
function fxSVG(d,b,sx,sy,gx,gy){const no='#'+String(tk).padStart(4,'0'),kd=KIND(d.t),cy0=(sy+gy)/2,M='font-family="IBM Plex Mono,monospace"',S='font-family="Space Grotesk,sans-serif"';
 const tw=(t,sz,k=.6)=>String(t).length*sz*k;
 const cardB=(x,y,w,h,inner,o='')=>`<g transform="translate(${f1(x)} ${f1(y)})"><g class="fxa" style="${o}"><rect width="${f1(w)}" height="${h}" rx="7" fill="#fffdf8" stroke="#1b1e19" stroke-opacity=".1" filter="url(#ds2)"/><rect width="4" height="${h}" rx="2" style="fill:var(--biz)"/>${inner}</g></g>`;
 const L=-182,R=182,lw=(a,b2)=>Math.max(tw(a,13,.56),tw(b2,10.5))+30;
 const st=[],TY=-182;
 /* 0 venta: se marca en la pantalla táctil */
 {const a='1 × '+d.n,w=lw(a,d.tot+' · '+no);st.push(`<g class="fxa fxp" style="--d:.05s"><circle cx="${f1(sx)}" cy="${f1(cy0)}" r="16" fill="none" style="stroke:var(--biz)" stroke-width="2.5"/><circle cx="${f1(sx)}" cy="${f1(cy0)}" r="16" fill="none" style="stroke:var(--biz)" stroke-width="2" class="fxr2"/><circle cx="${f1(sx)}" cy="${f1(cy0)}" r="5" style="fill:var(--biz)"/></g>`+cardB(L,TY,w,52,`<text x="14" y="22" ${S} font-size="13" font-weight="700" fill="#1b1e19">${esc(a)}</text><text x="14" y="40" ${M} font-size="10.5" fill="#5b5f58">${esc(d.tot)} · ${no}</text>`,'--fx:-30px;--fy:0;--d:.2s')+`<path class="fxa fxl" style="--d:.45s;stroke:var(--biz)" d="M${f1(L+w)} ${TY+26}Q${f1(sx-30)} ${TY+26} ${f1(sx-14)} ${f1(cy0-8)}" fill="none" stroke-width="1.6" stroke-dasharray="3 4"/>`)}
 /* 1 atención: mesa, número, delivery, barra o lector */
 {const sub={mesa:'Cuenta abierta',delivery:'Va con su dirección',numero:'Se llama por pantalla',barra:'Cuenta abierta',caja:'Leído con el lector'}[kd],big=kd==='numero'?'Nº '+tk:d.t,w=lw(big,sub)+30;
  const ic={mesa:`<path d="M0 6h20M3 6v12M17 6v12M6 2h8v4H6z" stroke="#1b1e19" stroke-width="2" fill="none"/>`,delivery:`<path d="M10 20C4 13 2 10 2 7a8 8 0 0 1 16 0c0 3-2 6-8 13z" style="fill:var(--biz)"/><circle cx="10" cy="7" r="3" fill="#fff"/>`,numero:`<rect x="1" y="1" width="18" height="18" rx="3" style="fill:var(--biz)"/><text x="10" y="14.5" text-anchor="middle" ${M} font-size="10" font-weight="700" fill="#fff">#</text>`,barra:`<path d="M4 2h12l-2 16H6z" fill="#f2b632" stroke="#1b1e19" stroke-width="1.4"/><path d="M4 2h12" stroke="#fff" stroke-width="3"/>`,caja:`<g fill="#1b1e19">${[0,3,5,8,10,13,15,18].map((x,i)=>`<rect x="${x}" y="2" width="${i%3?1.4:2.4}" height="16"/>`).join('')}</g>`}[kd];
  st.push(cardB(R-w,TY,w,56,`<g transform="translate(14 18)">${ic}</g><text x="44" y="26" ${S} font-size="15" font-weight="700" fill="#1b1e19">${esc(big)}</text><text x="44" y="43" ${M} font-size="10" fill="#5b5f58">${esc(sub)}</text>`,'--fx:30px;--fy:0;--d:.1s')+(kd==='caja'?`<g class="fxa" style="--d:.3s"><rect class="fxscan" x="${f1(sx-70)}" y="${f1(sy-6)}" width="140" height="3" fill="#e0402b" opacity=".75"/></g>`:'')+`<path class="fxa fxl" style="--d:.4s;stroke:var(--biz)" d="M${f1(R-w/2)} ${TY+56}Q${f1(R-w/2)} ${f1(cy0-20)} ${f1(sx+18)} ${f1(cy0-10)}" fill="none" stroke-width="1.6" stroke-dasharray="3 4"/>`)}
 /* 2 cocina: calor o frío, vapor y tiempo corriendo */
 {const hot=d.hot,c=hot?'#ff8a3d':'#7fc6e4',w=lw(d.pr,no+' · en preparación')+26;
  st.push(`<g class="fxa" style="--d:0s"><ellipse cx="${f1(gx)}" cy="${f1(gy+4)}" rx="118" ry="58" fill="url(#gw-${hot?'h':'c'})"/></g>`+(hot?`<g class="fxa" style="--d:.25s"><g class="steam" transform="translate(${f1(sx)} ${f1(sy-10)})"><path d="M-24 0q-10-16 0-30q10-14 0-30"/><path d="M0 0q-10-16 0-30q10-14 0-30"/><path d="M24 0q-10-16 0-30q10-14 0-30"/></g></g>`:`<g class="fxa chill" style="--d:.25s"><path d="M${f1(sx-60)} ${f1(sy-30)}l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M${f1(sx+62)} ${f1(sy-10)}l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M${f1(sx+10)} ${f1(sy-62)}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`)+cardB(L,TY,w,56,`<g transform="translate(30 28)"><circle r="13" fill="none" stroke="#e7e2d6" stroke-width="4"/><circle class="fxt" r="13" fill="none" stroke="${c}" stroke-width="4" pathLength="100" stroke-dasharray="100" transform="rotate(-90)"/></g><text x="54" y="25" ${S} font-size="14" font-weight="700" fill="#1b1e19">${esc(d.pr)}</text><text x="54" y="42" ${M} font-size="10" fill="#5b5f58">${no} · en preparación</text>`,'--fx:-30px;--fy:0;--d:.15s'))}
 /* 3 caja: se paga y entra al turno */
 {const dark='#1b1e19';st.push(`<g transform="translate(${f1(R-96)} -40)"><g class="fxa fxcard" style="--fx:60px;--fy:-10px;--d:.1s"><g transform="rotate(-8)"><rect width="96" height="60" rx="8" fill="${dark}" filter="url(#ds2)"/><rect x="10" y="14" width="16" height="12" rx="2" fill="#e3b44a"/><text x="10" y="44" ${M} font-size="8.5" fill="#c9cbc7" letter-spacing="1">•••• 4821</text><text x="86" y="22" text-anchor="end" ${M} font-size="8" font-weight="700" fill="#fbfaf5">${esc(d.pay.toUpperCase())}</text><rect y="52" width="96" height="8" style="fill:var(--biz)"/></g></g></g>`+`<g transform="translate(${f1(R-52)} -66)"><g class="fxa fxcoin" style="--fy:20px;--d:.45s"><rect x="${f1(-tw(d.tot,15)/2-12)}" y="-14" width="${f1(tw(d.tot,15)+24)}" height="28" rx="14" fill="#2f8a4a"/><text text-anchor="middle" y="5.5" ${S} font-size="15" font-weight="700" fill="#fff">${esc(d.tot)} ✓</text></g></g>`+cardB(L,TY,lw('Entra al turno','Caja · turno tarde'),52,`<text x="14" y="22" ${S} font-size="13" font-weight="700" fill="#1b1e19">Entra al turno</text><text x="14" y="40" ${M} font-size="10" fill="#5b5f58">Caja · turno tarde</text>`,'--fx:-30px;--fy:0;--d:.3s'))}
 /* 4 boleta: se imprime y va al SII */
 {const W=92,H=118,x=R-W-4,y=TY,zz=Array.from({length:12},(_,i)=>`${i%2?'L':'L'}${f1(W-i*W/11)} ${i%2?H-5:H}`).join('');
  st.push(`<g transform="translate(${f1(x)} ${y})"><g class="fxa fxslip" style="--d:.1s"><path d="M0 0H${W}V${H}${zz}Z" fill="#fff" filter="url(#ds2)"/><rect width="${W}" height="5" style="fill:var(--biz)"/><text x="10" y="22" ${M} font-size="8.5" font-weight="700" fill="#1b1e19">BOLETA</text><text x="10" y="34" ${M} font-size="7.5" fill="#5b5f58">N° 18.402</text><g fill="#1b1e19" opacity=".35"><rect x="10" y="44" width="70" height="2"/><rect x="10" y="51" width="54" height="2"/><rect x="10" y="58" width="62" height="2"/></g><text x="10" y="76" ${M} font-size="8" fill="#1b1e19">1 × ${esc(d.n.length>11?d.n.slice(0,10)+'…':d.n)}</text><text x="${W-10}" y="90" text-anchor="end" ${M} font-size="9" font-weight="700" fill="#1b1e19">${esc(d.tot)}</text></g></g>`+`<g transform="translate(${f1(x-6)} ${y+H-8})"><g class="fxa fxp" style="--d:.9s"><rect x="-58" y="-12" width="70" height="24" rx="12" fill="#2f8a4a"/><text x="-23" y="4.5" text-anchor="middle" ${M} font-size="9.5" font-weight="700" fill="#fff">SII ✓</text></g></g>`+cardB(L,TY,lw(b.name.length>22?b.name.slice(0,21)+'…':b.name,'Emisor de la boleta'),52,`<text x="14" y="22" ${S} font-size="13" font-weight="700" fill="#1b1e19">${esc(b.name.length>22?b.name.slice(0,21)+'…':b.name)}</text><text x="14" y="40" ${M} font-size="10" fill="#5b5f58">Emisor de la boleta</text>`,'--fx:-30px;--fy:0;--d:.3s'))}
 /* 5 inventario: la receta descuenta cada insumo */
 {st.push(d.ing.map((g,j)=>{const y=TY+j*44,w=130,[a,z]=d.lv[j];return `<g transform="translate(${L} ${y})"><g class="fxa fxing" style="--fx:${f1(sx-L-60)}px;--fy:${f1(cy0-y)}px;--d:${(.1+j*.16).toFixed(2)}s"><rect width="${w}" height="36" rx="7" fill="#fffdf8" stroke="#1b1e19" stroke-opacity=".1" filter="url(#ds2)"/><text x="12" y="16" ${S} font-size="11.5" font-weight="700" fill="#1b1e19">${esc(g)}</text><text x="${w-10}" y="16" text-anchor="end" ${M} font-size="10" font-weight="700" fill="#c8402e">−1</text><rect x="12" y="23" width="${w-24}" height="5" rx="2.5" fill="#ece7dc"/><rect class="fxbar" x="12" y="23" width="${f1((w-24)*a/100)}" height="5" rx="2.5" style="fill:var(--biz);--to:${(z/a).toFixed(3)}"/></g></g>`}).join(''))}
 /* 6 informes: la venta suma al día */
 {const W=130,H=108,x=R-W,y=TY,hs=[34,52,40,66,48,80];st.push(`<g transform="translate(${x} ${y})"><g class="fxa" style="--fx:30px;--fy:0;--d:.1s"><rect width="${W}" height="${H}" rx="8" fill="#fffdf8" stroke="#1b1e19" stroke-opacity=".1" filter="url(#ds2)"/><text x="12" y="20" ${S} font-size="12" font-weight="700" fill="#1b1e19">Ventas del día</text>${hs.map((h,i)=>`<rect class="fxgr" x="${12+i*19}" y="${H-12-h*.8}" width="14" height="${f1(h*.8)}" rx="2" ${i===5?'style="fill:var(--biz);--d:'+(.3+i*.08).toFixed(2)+'s"':`fill="#d9d3c6" style="--d:${(.3+i*.08).toFixed(2)}s"`}/>`).join('')}<g class="fxp" style="--d:1s"><rect x="${W-70}" y="28" width="60" height="20" rx="10" fill="#2f8a4a"/><text x="${W-40}" y="42" text-anchor="middle" ${M} font-size="9.5" font-weight="700" fill="#fff">+1</text></g></g></g>`)}
 return `<g class="fx">${st.map((g,i)=>`<g class="fxs" data-s="${i}">${g}</g>`).join('')}</g>`}
function plateSVG(k,n){
 const d=F[k],b=BIZ[d.biz];PI_=0;TZ=0;GRD.clear();
 const z0=ST[d.surf],surf=SURF[d.surf](),art=A[k](z0),tz=TZ;
 PI_=0;const card=bx(-70,66,0,40,25,2.4,'#1b1e19',{rot:24,top:'#2b2f29',ex:fl(-70,66,2.4,`<g transform="rotate(24)"><rect x="-15" y="-8" width="9" height="7" rx="1.5" fill="#ee9e70"/><text x="-15" y="9" font-family="IBM Plex Mono,monospace" font-size="6.5" fill="#fbfaf5">${esc(d.pay.toUpperCase())}</text></g>`)});
 PI_=0;const slip=bx(70,-68,0,3,36,54,'#ece8de',{top:'#ffffff',ex:fR(71.5,-54,50,`<g fill="#1b1e19" opacity=".55"><rect width="24" height="1.8"/><rect y="7" width="18" height="1.8"/><rect y="14" width="22" height="1.8"/><rect y="21" width="14" height="1.8"/></g><text y="36" font-family="IBM Plex Mono,monospace" font-size="7" font-weight="700" fill="#245d37">SII OK</text>`)});
 TZ=tz;const pk=pack(d,b,z0,tz,k);
 const defs=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('')+R('gw-h',[[0,'#ff8a3d',.55],[1,'#ff8a3d',0]],'cx=".5" cy=".5" r=".5"')+R('gw-c',[[0,'#a9def0',.6],[1,'#a9def0',0]],'cx=".5" cy=".5" r=".5"')+G('scn','linear',[[0,'#ee9e70',0],[.5,'#ffd2b0',.9],[1,'#ee9e70',0]],'x1="0" y1="0" x2="1" y2="0"');
 const [ax,ay]=P(-10,10,Math.max(20,tz*.7)),fw=Math.max(80,Math.round(d.t.length*7.6+26)),lx=-186,ly=-150;
 const [gx,gy]=P(0,0,z0),[sx,sy]=P(0,0,tz);
 const S=95,scan=`<g class="scan"><path d="M${pp(-S,-S,1)}L${pp(S,-S,1)}" stroke="url(#scn)" stroke-width="3"/><path d="M${pp(-S,-S,1)}L${pp(S,-S,1)}" stroke="#ee9e70" stroke-width="14" stroke-opacity=".12"/></g>`;
 const px=`<g class="px">${[[-30,-10],[-12,-30],[8,-18],[26,-36],[-22,-44],[14,-52],[34,-8],[-38,-26],[0,-40],[20,-26]].map(([x,y],i)=>`<rect x="${f1(sx+x)}" y="${f1(sy+y+20)}" width="${i%3?4:6}" height="${i%3?4:6}" fill="${i%2?'#ee9e70':'#9db68f'}" style="--d:${(i*.13).toFixed(2)}s"/>`).join('')}</g>`;
 const chill=`<g class="chill L off" data-l="chill"><path d="M-120-110l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M120-80l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M-60-150l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`;
 const steam=`<g class="L off" data-l="steam"><g class="steam" transform="translate(${f1(sx)} ${f1(sy-6)})"><path d="M-24 0q-10-16 0-30q10-14 0-30"/><path d="M0 0q-10-16 0-30q10-14 0-30"/><path d="M24 0q-10-16 0-30q10-14 0-30"/></g></g>`;
 return `<g class="plate" data-k="${k}" data-m="0"><defs>${defs}</defs><g class="bob"><g transform="translate(0 24)">
 ${tile(d,b)}
 <g class="L off" data-l="cook"><ellipse cx="${f1(gx)}" cy="${f1(gy)}" rx="112" ry="64" fill="url(#gw-${d.hot?'h':'c'})"/></g>
 <g class="srf">${surf}</g><g class="L off" data-l="slip">${slip}</g><g class="L off" data-l="card">${card}</g>
 <radialGradient id="pshg"><stop offset="0" stop-color="#1b1e19" stop-opacity=".2"/><stop offset=".6" stop-color="#1b1e19" stop-opacity=".08"/><stop offset="1" stop-color="#1b1e19" stop-opacity="0"/></radialGradient><ellipse class="pshd" cx="0" cy="8" rx="74" ry="26" fill="url(#pshg)"/><g class="bs">${art}</g>${pk}${scan}${px}${fxSVG(d,b,sx,sy,gx,gy)}
 <g class="L off" data-l="flag"><path d="M${lx+fw/2} ${ly+26}L${lx+fw/2} ${f1(ay-14)}L${f1(ax)} ${f1(ay)}" fill="none" stroke="#ee9e70" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${f1(ax)}" cy="${f1(ay)}" r="3.5" fill="#ee9e70"/><circle class="ping" cx="${f1(ax)}" cy="${f1(ay)}" r="3.5" fill="none" stroke="#ee9e70"/><rect x="${lx}" y="${ly}" width="${fw}" height="26" rx="3" fill="#1b1e19"/><rect x="${lx}" y="${ly}" width="4" height="26" rx="1" style="fill:var(--biz)"/><text x="${lx+12}" y="${ly+17.5}" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#fbfaf5">${esc(d.t)}</text></g>
 ${d.hot?steam:chill}
 </g></g></g>`;
}
let bt=0,mt2=0;
function mat(p,late){p=p||$('#plates .plate:last-child');if(!p||reduce)return;clearTimeout(mt2);p.style.setProperty('--md',late?'1.2s':'0s');p.classList.remove('mat');void p.getBoundingClientRect();p.classList.add('mat');mt2=setTimeout(()=>p.classList.remove('mat'),late?4800:3600)}
function build(p){p=p||$('#plates .plate:last-child');if(!p||reduce)return;p.classList.remove('build','mat');void p.getBoundingClientRect();p.classList.add('build');{const c=p.querySelector('.fxs.cur');if(c){c.classList.remove('cur');void c.getBoundingClientRect();c.classList.add('cur')}}clearTimeout(bt);bt=setTimeout(()=>p.classList.remove('build'),2800);const v=vis();lastV=v;if(v>=2&&v<6)mat(p,1)}
function react(){const was=lastV,v=vis();lastV=v;if(v===was)return;if(v===0&&was>0)build();else if((was<2||was===6)&&v>=2&&v<6)mat();else{clearTimeout(ht);ht=setTimeout(hop,reduce?0:620)}}
function toggleMod(i){if(i<1||i>6)return;const ms=mset(),on=!ms.has(i);if(on)ms.add(i);else ms.delete(i);
 if(i===3&&!on&&ms.has(4)){ms.delete(4);note='La boleta sale del cobro, así que Documentar también se apagó.'}
 if(i===4&&on&&!ms.has(3)){ms.add(3);note='Para emitir la boleta hace falta el cobro, así que Cobrar también se prendió.'}
 flags();card(true);react();rroomMods();heroSilent()}
function hop(){if(reduce)return;const t=$('#rail .tok span');if(t){t.classList.remove('hop');void t.offsetWidth;t.classList.add('hop')}}
let pn=0;
function dish(swap){
 const host=$('#plates');pn++;
 if(!swap||reduce){host.innerHTML=plateSVG(food,pn);flags();build();return}
 [...host.children].forEach(o=>{o.classList.remove('in');o.classList.add('out');setTimeout(()=>o.remove(),480)});
 host.insertAdjacentHTML('beforeend',plateSVG(food,pn));
 const nw=host.lastElementChild;nw.classList.add('in');build(nw);
 setTimeout(flags,30);
}

/* v3.64 en General los textos hablan del producto y de tu local, sin una comida en particular */
const GF={n:'Plato',a:'El plato',el:'el plato',pl:false,t:'Mesa 4',tn:'El pedido entra desde cualquier equipo y se sincroniza al instante.',pr:'La cocina',tot:'el total',pay:'cualquier medio',ing:['Arroz','Salmón','Palta'],hot:1};
const FD=()=>gen?GF:F[food],BN=()=>gen?'tu local':B().name;
function caps(d){const b={name:d.biz&&BIZ[d.biz]?BIZ[d.biz].name:'tu local'};const pl=d.pl;return [`${d.a} ${pl?'se marcan':'se marca'} en la pantalla de venta.`,d.tn,`${d.pr} recibe la comanda y le toma el tiempo.`,`Se paga ${d.pay==='Efectivo'?'en efectivo':'con '+d.pay.toLowerCase()} y entra a la caja del turno.`,`La boleta sale al SII sin que nadie la escriba.`,`La receta descuenta ${d.ing.map(x=>x.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' y $1')}.`,`${d.a} ya ${pl?'se fueron':'se fue'}, y ${b.name} cierra el día sin planillas.`]}
const WHO={mesa:'quien atiende la mesa',delivery:'quien recibe el pedido',numero:'quien está en la caja',barra:'quien atiende la barra',caja:'quien está en la caja'};
function ctx(i){const d=F[food],b=B(),kd=KIND(d.t),no='#'+String(tk).padStart(4,'0'),pay=d.pay==='Efectivo'?'en efectivo':'con '+d.pay.toLowerCase(),ing=d.ing.map(x=>x.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' y $1');
 const atn={mesa:`${d.t} queda con su cuenta abierta: se ve qué pidió, cuánto lleva y si ya se sirvió. Nadie tiene que preguntar dos veces.`,
  delivery:`El pedido guarda la dirección y el teléfono, y cambia de estado cuando sale con el repartidor. El cliente sabe dónde va su pedido sin llamar.`,
  numero:`El pedido recibe el número ${tk} y aparece en la pantalla de llamados. Cuando está listo se llama por número y los pedidos no se mezclan.`,
  barra:`La cuenta queda abierta a nombre del cliente y suma cada ronda. Al final se paga todo junto, sin sacar cuentas a mano.`,
  caja:`${d.t} lee el código del producto y lo suma sin teclear. La fila avanza más rápido y el precio siempre es el de la lista.`}[kd];
 return [`${WHO[kd][0].toUpperCase()+WHO[kd].slice(1)} marca ${d.el} en la pantalla táctil, con su precio de ${d.tot}. Ahí nace la comanda ${no}, y todo lo que sigue parte de esa venta.`,
  atn,
  `${d.pr} ve la comanda en su pantalla apenas se vende, con el tiempo corriendo. Si se atrasa se marca en rojo, y ${b.name} sabe dónde se traba el servicio.`,
  `El pago ${pay} entra al turno de la caja. Al cerrar, el arqueo ya está hecho: lo que dice Frig es lo que hay en caja.`,
  `La boleta electrónica sale al SII con los datos de ${b.name} desde la misma venta. No se digita dos veces y queda guardada para la contabilidad.`,
  `${d.a} tiene su receta: al venderse descuenta ${ing}. Cuando un insumo baja del mínimo, Frig avisa antes de que se acabe.`,
  `Al final del día ${b.name} ve cuánto vendió, a qué hora y qué se movió más. Las cifras salen solas, sin planillas.`][i]}
function offCap(i){const d=FD(),b={name:BN()},n=nextOn(i),to=n<0?'el cierre':STEPS[n].l.toLowerCase();
 return [ '',
  `${b.name} no usa ${ATN[KIND(d.t)].m.toLowerCase()}: el pedido pasa directo a ${to}.`,
  `Sin pantalla de cocina: ${d.el} ${d.pl?'pasan':'pasa'} directo a ${to}.`,
  `${b.name} cobra fuera de Frig: la venta queda anotada y sigue a ${to}.`,
  `${b.name} no emite boleta desde Frig, así que esta venta no pasa por el SII.`,
  `Sin inventario prendido, la venta no descuenta insumos.`,
  `Sin informes prendidos, el día se cierra a mano.`][i]}
function capNow(){const d=FD();if(!isOn(step))return offCap(step);
 if(step===3&&!isOn(2)){const pay=d.pay==='Efectivo'?'en efectivo':'con '+d.pay.toLowerCase();return `${d.a} ${d.pl?'salen':'sale'} directo, sin pantalla de cocina, y se paga ${pay}.`}
 return caps(d)[step]}
function flags(){
 const p=$('#plates .plate:last-child');if(!p)return;
 if(p.dataset.m!==String(vis())&&!reduce){const bb=p.querySelector('.bob');if(bb&&bb.classList){bb.classList.remove('hop');void p.getBoundingClientRect();bb.classList.add('hop')}}
 {const v0=vis();p.querySelectorAll('.fxs').forEach(g=>{const c=+g.dataset.s===v0;if(c&&!g.classList.contains('cur')){g.classList.add('cur')}else if(!c)g.classList.remove('cur')})}
 const on=(l,v)=>p.querySelectorAll(`[data-l="${l}"]`).forEach(e=>e.classList.toggle('off',!v));
 const v=vis();p.dataset.m=v;p.classList.toggle('idle',!isOn(step));on('cook',v>=2);on('flag',v>=1&&v<=4);on('steam',v===2||v===3);on('chill',v>=2&&v<=4);on('card',v===3);on('slip',v===4);on('bite',v>=6);on('eat',v>=6);
 const cap=$('#cap'),txt=capNow();
 if(cap.textContent!==txt){cap.classList.add('swap');setTimeout(()=>{cap.textContent=txt;cap.classList.remove('swap')},reduce?0:170)}
 [...$('#rail').querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('on',i===step);b.classList.toggle('done',i<step);b.classList.toggle('off',!isOn(i));b.title=isOn(i)?STEPS[i].m:STEPS[i].m+' · apagado';if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 $('#rail .tok').style.transform=`translateX(${step*100}%)`;rcur();const ts=$('#rail .tok span');if(ts)ts.textContent=F[food].n[0];
}
function mini(i){
 const d=F[food],b=B(),no='#'+String(tk).padStart(4,'0');
 if(i===0)return `<div class="grid pos">${[d.n,'Bebida','Agua','Postre','Café','Combo'].map((x,j)=>`<span class="${j?'':'on'}">${esc(x)}</span>`).join('')}</div><div class="row" style="margin-top:10px"><span>Total</span><b>${esc(d.tot)}</b></div>`;
 if(i===1){const kd=KIND(d.t);
  if(kd==='mesa')return `<div class="grid tables">${[d.t,'Mesa 1','Mesa 2','Mesa 3','Mesa 6','Mesa 8','Terraza 1','Terraza 2'].filter((x,j,a)=>a.indexOf(x)===j).slice(0,8).map((x,j)=>`<span class="${j?'':'on'}">${esc(x)}</span>`).join('')}</div>`;
  if(kd==='delivery')return `<div class="row"><span>Dirección</span><span>Av. Libertad 1450</span></div><div class="row k"><span>Repartidor</span><span>Asignado</span></div><div class="bar timer"><i class="cu"></i></div>`;
  if(kd==='barra')return `<div class="row"><span>Cuenta abierta</span><span>${esc(d.t)}</span></div><div class="row k" style="margin-top:6px"><span>1 × ${esc(d.n)}</span><span>${esc(d.tot)}</span></div><div class="row k"><span>Ronda anterior</span><span>$7.800</span></div>`;
  if(kd==='caja')return `<div class="row"><span>${esc(d.t)}</span><span>Lector activo</span></div><svg class="bc" viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">${[2,1,3,1,1,2,1,3,2,1,1,2,3,1,2,1,1,3,1,2,2,1,3,1,1,2,1,1,3,2].reduce((a,w,j)=>{a.s+=j%2?'':`<rect x="${a.x.toFixed(1)}" width="${(w*1.4).toFixed(1)}" height="22"/>`;a.x+=w*1.9;return a},{x:0,s:''}).s}</svg>`;
  return `<div class="big">Nº ${tk}</div><div class="row k" style="margin-top:6px"><span>${esc(d.t)}</span><span>Se llama por pantalla</span></div>`}
 if(i===2)return `<div class="row"><span>${no} · 1 ${esc(d.n)}</span><span>${esc(d.pr)}</span></div><div class="bar timer"><i class="cu"></i></div>`;
 if(i===3)return `<div class="big">${esc(d.tot)}</div><div class="row k" style="margin-top:6px"><span>${esc(d.pay)}</span><span>Turno tarde</span></div>`;
 if(i===4)return `<div class="row"><span>Boleta electrónica</span><span>N° 18.402</span></div><div class="row k"><span>Emisor</span><span>${esc(b.name)}</span></div><div class="row k"><span>Estado SII</span><span style="color:var(--gr);font-weight:600">Aceptada</span></div>`;
 if(i===5)return d.ing.map((x,j)=>`<div class="row k" style="margin-top:6px"><span>${esc(x)}</span></div><div class="bar"><i data-w="${d.lv[j][1]}" style="width:${d.lv[j][0]}%"></i></div>`).join('');
 return `<div class="chart">${[22,30,46,70,52,64,88].map(h=>`<i style="transform:scaleY(${(h/100).toFixed(2)})"></i>`).join('')}</div><p class="k" style="margin-top:6px">Ventas por hora · cifras de ejemplo</p>`;
}
function cardHTML(i,force){const step=i,s=stepInfo(i),b=B(),onn=force==null?isOn(i):force,cnt=[0,1,2,3,4,5,6].filter(isOn).length,n=nextOn(step);
  const sw=step===0?`<div class="mod"><button type="button" class="sw lock" aria-pressed="true" disabled aria-label="Vender siempre va prendido"><i></i></button><span>Siempre prendido: vender es la base</span></div>`:`<div class="mod"><button type="button" class="sw" data-mod="${step}" aria-pressed="${onn}" aria-label="${onn?'Apagar':'Prender'} ${esc(s.m)} en ${esc(b.name)}"><i></i></button><span>${onn?'Prendido':'Apagado'} en ${esc(b.name)}</span></div>`;
  const dots=`<div class="mdots" aria-label="${esc(b.name)} usa ${cnt} de 7 módulos">${STEPS.map((x,i)=>`<i class="${isOn(i)?'on':''}${i===step?' cur':''}"></i>`).join('')}<span>Usa ${cnt} de 7 módulos</span></div>`;
  const body=onn?`<div class="mini">${mini(step)}</div>`:`<div class="skip"><span>Se salta</span><b>→ ${n<0?'Fin del día':esc(STEPS[n].l)}</b></div>`;
  return `<div class="feed${onn?'':' off'}"><div class="row k"><span>Comanda #${String(tk).padStart(4,'0')} · paso ${step+1} de 7</span><span>${esc(s.l)}</span></div><div class="rule"></div><h3>${esc(s.m)}</h3>${sw}<p class="cx"><b>${onn?'En '+esc(b.name):'Si lo prende'}</b>${esc(onn?ctx(step):s.t)}</p>${body}<div class="rule"></div><span class="stamp ${onn?(vis()>=3?'g':''):'x'}">${onn?esc(s.s):'Módulo apagado'}</span>${note?`<p class="nt">${esc(note)}</p>`:''}${dots}</div>`}
let ct=0;
function card(now){
 clearTimeout(ct);guide();try{F4.sync()}catch(e){}
 const go=()=>{const c=$('#card');c.innerHTML=cardHTML(step);note='';
  [...c.querySelector('.feed').children].forEach((e,i)=>e.style.animationDelay=(i*0.07)+'s');
  restart(c);setTimeout(()=>c.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%'),500)};
 if(now)go();else ct=setTimeout(go,140);
}
const fmt=n=>Math.round(n).toLocaleString('es-CL');
function ixTicker(){const E=[['Mesa 6','2 completos italianos','cocina'],['Barra','3 schops y 1 tabla','barra'],['Delivery','1 pizza napolitana','despacho'],['Mesa 2','lomo a lo pobre','cocina'],['Mostrador','2 cortados y 1 kuchen','caja'],['Mesa 11','paila marina','cocina'],['Retiro','4 empanadas de pino','caja'],['Terraza','2 pisco sour','barra'],['Mesa 9','cuenta pedida','boleta']];
 const row=E.map(([w,q,to])=>`<span><b>${esc(w)}</b>${esc(q)}<i>→ ${esc(to)}</i></span>`).join('');
 return `<div class="ixtick" aria-hidden="true"><em>Así corre un turno</em><div class="ixtrk"><div>${row}${row}</div></div></div>`}
function stats(){
 const s=STATS,L=$('#ixl');if(!L||!RNX)return;
 const since=s.since?new Date(s.since+'T12:00:00').toLocaleDateString('es-CL',{month:'long',year:'numeric'}):'';
 const day=Math.round(s.orders_last_30_days/30),kit=Math.round(s.kitchen_tickets/s.orders_processed*100);
 const per=(s.branches/s.businesses).toFixed(1).replace('.',','),bil=s.modules.find(m=>m.module==='billing')||s.modules[0];
 const pc=n=>Math.round(n/s.branches*100);
 const T=[
  {n:s.orders_processed,tag:'Venta',l:'pedidos tomados',m:`${fmt(s.orders_last_30_days)} en los últimos 30 días, unos ${fmt(day)} al día.`,g:Math.min(1,s.orders_last_30_days/s.orders_processed*6)},
  {n:s.kitchen_tickets,tag:'Cocina',l:'comandas a cocina',m:`${kit} de cada 100 pedidos llegan a la pantalla de cocina.`,g:kit/100},
  {n:s.businesses,tag:'Negocios',l:'negocios de comida',m:`Con ${fmt(s.branches)} locales en total, ${per} por negocio.`,g:s.businesses/s.branches},
  {n:bil.branches,tag:'Boleta',l:'locales facturan aquí',m:`${pc(bil.branches)}% emite su boleta y factura desde Frig.`,g:bil.branches/s.branches},
  {n:day/s.businesses,d:1,tag:'Ritmo',l:'pedidos al día por negocio',m:`Cada negocio toma en promedio ${(day/s.businesses).toFixed(1).replace('.',',')} pedidos diarios con Frig.`,g:Math.min(1,day/s.businesses/12)},
  {n:s.modules.reduce((q,m)=>q+m.branches,0)/s.branches,d:1,tag:'Módulos',l:'módulos en uso por local',m:`De los ${s.modules.length} módulos medidos, cada local usa ${(s.modules.reduce((q,m)=>q+m.branches,0)/s.branches).toFixed(1).replace('.',',')} en promedio.`,g:s.modules.reduce((q,m)=>q+m.branches,0)/s.branches/s.modules.length}];
 const hh=new Date();const tm=k=>{const d=new Date(hh.getTime()-k*7*60000);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 const tk=T.map((t,k)=>`<article class="ixtk" style="--k:${k}"><span class="ixclip" aria-hidden="true"></span><div class="ixpaper"><div class="ixtkh"><span>N.º ${String(k+1).padStart(3,'0')}</span><span>${tm(k)}</span></div><p class="ixtag">${t.tag}</p><b class="ixnum" data-n="${+t.n}"${t.d?' data-d="1"':''}>0</b><h3>${t.l}</h3><p class="ixmean">${t.m}</p><div class="ixmeter" aria-hidden="true"><i style="--g:${t.g.toFixed(3)}"></i></div><div class="ixtkf" aria-hidden="true">${'·'.repeat(26)}</div></div></article>`).join('');
 const st=s.modules.map((m,k)=>{const on=m.branches,dots=Array.from({length:s.branches},(_,i)=>`<i${i<on?' class="on"':''} style="--d:${i}"></i>`).join('');return `<li style="--k:${k}"><span class="ixml">${esc(m.label)}</span><span class="ixdots" aria-hidden="true">${dots}</span><b>${on}<small>/${s.branches}</small></b></li>`}).join('');
 L.innerHTML=`<div class="k3bg" aria-hidden="true"><canvas id="k3d"></canvas></div><div class="k3load" aria-hidden="true"><i></i><i></i><i></i><span>Armando el local</span></div><div class="ixhd"><p class="ixey">${RNX.rsv(7,1.7)}<span>${RNX.RUNE[7].n} · ${RNX.RUNE[7].m}</span><i></i><span class="live-dot"></span><span>En vivo</span></p><h2 class="ixh">Frig, en números reales</h2><p class="ixsub">Datos anónimos de los negocios que ya operan con Frig${since?' desde '+since:''}. Cada cifra aparece donde ocurre: en la caja, la cocina, el salón y la bodega.</p></div>
<div class="ixpass"><div class="ixlamps" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="ixrail" aria-hidden="true"></div><div class="ixtks">${tk}</div></div>
${ixTicker()}<div class="ixst"><p class="ixsth"><span>Cada punto es un local</span><span>${fmt(s.branches)} locales</span></p><ul>${st}</ul></div>`;
 const old=document.getElementById('st-grid');if(old)old.remove();
 kitchenStart({sec:'s-stats',mods:s.modules,branches:s.branches,cards:T.map((t,k)=>({n:+t.n,d:t.d||0,tag:t.tag,l:t.l,m:t.m,g:t.g,no:String(k+1).padStart(3,'0'),tm:tm(k)})),orders:[['Mesa 6','2 completos italianos'],['Barra','3 schops y 1 tabla'],['Delivery','1 pizza napolitana'],['Mesa 2','lomo a lo pobre'],['Mostrador','2 cortados y 1 kuchen'],['Mesa 11','paila marina'],['Retiro','4 empanadas de pino'],['Terraza','2 pisco sour']]});
}
let counted=false;
function countUp(){
 if(counted)return;counted=true;
 document.querySelectorAll('#st-mods [data-w]').forEach(b=>b.style.width=b.dataset.w+'%');
 const els=[...document.querySelectorAll('#s-stats [data-n]')];
 const F=(el,v)=>el.dataset.d?v.toFixed(1).replace('.',','):fmt(v);if(reduce){els.forEach(e=>e.textContent=F(e,+e.dataset.n));return}
 const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);els.forEach(el=>el.textContent=F(el,+el.dataset.n*e));if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
function plan(){
 const b=B(),p=PLAN,L=$('#pll');if(!L||!RNX)return;
 const demo=b.demo?`<button type="button" class="btn pld" data-open="demo"><span class="mono" style="width:24px;height:24px;font-size:11px;box-shadow:none">${esc(b.mono)}</span>Probar la demo de ${esc(b.name)}</button>`:'';
 const price=p.price_uf==null?'··':esc(p.price_uf),pn=p.price_uf==null?' pnull':'';
 const chips=STEPS.map((st,i)=>`<li style="--k:${i}"><i class="pkr">${RNX.rsv(i,1.6)}</i><span><b>${esc(st.l)}</b><small>${esc(st.m)}</small></span></li>`).join('');
 L.innerHTML=`<div class="pkbg" aria-hidden="true"><canvas id="pk3d"></canvas></div><div class="pkw"><div class="pkl"><p class="ixey">${RNX.rsv(11,1.7)}<span>${RNX.RUNE[11].n} · ${RNX.RUNE[11].m}</span></p><h2 class="pkh">Todo Frig,<br>un solo precio</h2><div class="pkp${pn}"><b>${price}</b><span>UF / mes<br><small>por negocio, no por módulo</small></span></div><div class="pkcta"><button type="button" class="btn on pkgo" data-open="checkout">Tomar el plan</button>${demo}</div><ol class="pkst"><li><b>1</b>Dejas los datos de tu negocio</li><li><b>2</b>Pagas el plan</li><li><b>3</b>Activas los módulos que tu local usa</li></ol></div><div class="pkd" aria-label="Qué incluye el plan"><ul class="pkch">${chips}</ul><div class="pksum"><b>7 de 7</b> módulos a bordo · el precio no cambia</div></div></div>`;pk3dStart();
}
function fjordBG(){return ''}
/* v4.74 El plan en 3D, calidad alta: cielo con halo de sol, agua con reflejos (Water de three), sombras suaves, entorno de luz, texturas de madera y roca */
function loadThree(){return loadThree.p||(loadThree.p=Promise.all([import('three'),import('three/examples/jsm/objects/Water.js')]).then(([m,w])=>{window.THREE=Object.assign({},m,{Water:w.Water})}))}
function whenLive(id,fn){const s=document.getElementById(id);if(!s)return;if(s.classList.contains('live'))return fn();const mo=new MutationObserver(()=>{if(s.classList.contains('live')){mo.disconnect();fn()}});mo.observe(s,{attributes:true,attributeFilter:['class']})}
let PK3D={};
function pk3dLoad(src){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
function pk3dStart(id='pk3d',o={}){const cv=document.getElementById(id);if(!cv)return;
 const fail=()=>{const c=document.getElementById(id);c&&c.parentNode&&c.parentNode.classList.add('pk3dno')};
 const go=()=>{const c=document.getElementById(id);if(!c)return;try{if(PK3D[id]&&PK3D[id].stop)PK3D[id].stop();PK3D[id]=pk3dInit(c,o);c.parentNode&&c.parentNode.classList.add('pk3don')}catch(e){console.warn('pk3d',e);fail()}};
 whenLive(o.sec||'s-plan',()=>loadThree().then(go,fail))}
function pk3dInit(cv,o={}){const T=window.THREE;if(!T)throw new Error('no three');const ISOM=!!o.iso,LITE=!!o.lite;
 const gl=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:'high-performance'});
 const SM=innerWidth<760;gl.setPixelRatio(Math.min(window.devicePixelRatio||1,LITE?1.25:SM?1.25:1.5));gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=ISOM?.92:1.0;
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false;
 const sc=new T.Scene(),HOR=new T.Color('#d9b48c'),ZEN=new T.Color('#4b6077'),MID=new T.Color('#9aa9b3');
 sc.fog=ISOM?new T.Fog(HOR.clone(),300,700):new T.FogExp2(HOR.clone(),.0036);sc.background=HOR.clone();
 const cam=ISOM?new T.PerspectiveCamera(30,1,1,3000):new T.PerspectiveCamera(40,1,.5,2200);
 const SUN=(ISOM?new T.Vector3(-1,.55,.35):new T.Vector3(-.42,.085,-1)).normalize();
 /* cielo: degradé por dirección con halo del sol y bruma en el horizonte */
 const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{zen:{value:ZEN},mid:{value:MID},hor:{value:HOR},sun:{value:SUN},sc:{value:new T.Color('#fff0d4')}},
  vertexShader:'varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:'uniform vec3 zen,mid,hor,sun,sc;varying vec3 vD;void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=y>0.?mix(mix(hor,mid,smoothstep(0.,.22,y)),zen,smoothstep(.18,.75,y)):hor;float s=max(dot(d,sun),0.);c+=vec3(1.,.72,.42)*pow(s,6.)*.35+vec3(1.,.82,.58)*pow(s,60.)*.6;c=mix(c,sc*1.6,smoothstep(.9993,.9997,s));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
 const sky=new T.Mesh(new T.SphereGeometry(1000,48,24),skyM);sky.renderOrder=-1;sc.add(sky);
 /* luz: sol bajo y cálido, cielo frío, entorno para reflejos */
 const sun=new T.DirectionalLight('#ffcf9e',ISOM?1.35:2.1);sun.castShadow=true;sun.shadow.mapSize.set(SM||LITE?1024:2048,SM||LITE?1024:2048);const scm=sun.shadow.camera;const SB=ISOM?125:70;scm.left=-SB;scm.right=SB;scm.top=SB;scm.bottom=-SB;scm.near=1;scm.far=ISOM?900:500;sun.shadow.bias=-.0004;sun.shadow.normalBias=.4;sc.add(sun);sc.add(sun.target);
 sc.add(new T.HemisphereLight('#9fb4c8','#3e352c',ISOM?.42:.55));
 try{const pm=new T.PMREMGenerator(gl),es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(10,32,16),skyM));sc.environment=pm.fromScene(es,0,.1,100).texture;pm.dispose()}catch(e){}
 /* ruido */
 const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hs(xi,yi),b=hs(xi+1,yi),c=hs(xi,yi+1),d=hs(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,y,o=5)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f);f*=2.03;a*=.5}return s};
 const ridge=(x,y)=>{let s=0,a=.5,f=1;for(let i=0;i<5;i++){s+=a*(1-Math.abs(vn(x*f,y*f)*2-1));f*=2.1;a*=.5}return s};
 const cx=z=>28*Math.sin(z/110)+12*Math.sin(z/47);
 const VIL={x:cx(-95)+52,z:-95};
 const H=(x,z)=>{const d=Math.abs(x-cx(z)),t=Math.min(1,Math.max(0,(d-26)/70)),e=t*t*(3-2*t);let h=-5+e*(14+70*fbm(x*.007+3,z*.007)+70*ridge(x*.011,z*.011)*e);if(d<34)h=Math.min(h,-3+(d-26)*.25);
  const vd=Math.hypot(x-VIL.x,z-VIL.z);if(vd<46){const b=Math.max(0,(vd-26)/20),bb=b*b*(3-2*b);h=2.6*(1-bb)+h*bb}return h+fbm(x*.15,z*.15,3)*.8*e};
 /* texturas en canvas */
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,gl.capabilities&&gl.capabilities.getMaxAnisotropy?gl.capabilities.getMaxAnisotropy():4);return t};
 const noiseFill=(x,w,h,base,amp,n)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=Math.random();x.fillStyle=`rgba(${v>.5?255:0},${v>.5?255:0},${v>.5?255:0},${amp*Math.random()})`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}};
 const plank=cvs(256,256,(x,w,h)=>{noiseFill(x,w,h,'#6a4c35',.08,3000);for(let y=0;y<h;y+=32){x.fillStyle='rgba(20,10,4,.55)';x.fillRect(0,y,w,2);x.fillStyle='rgba(255,220,180,.06)';x.fillRect(0,y+2,w,2);for(let k=0;k<6;k++){x.strokeStyle='rgba(30,16,8,.18)';x.beginPath();const yy=y+6+Math.random()*22;x.moveTo(0,yy);x.bezierCurveTo(w*.3,yy+Math.random()*6-3,w*.6,yy+Math.random()*6-3,w,yy);x.stroke()}}});
 const turf=cvs(256,256,(x,w,h)=>{noiseFill(x,w,h,'#4b4a36',.12,6000);for(let i=0;i<900;i++){x.strokeStyle=`rgba(${120+Math.random()*60|0},${110+Math.random()*50|0},70,.35)`;const px=Math.random()*w,py=Math.random()*h;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.random()*3-1.5,py-4-Math.random()*5);x.stroke()}});
 const grain=cvs(512,512,(x,w,h)=>{x.fillStyle='rgb(236,236,236)';x.fillRect(0,0,w,h);x.lineCap='round';for(let i=0;i<5200;i++){const px=Math.random()*w,py=Math.random()*h,a=-.5+(Math.random()-.5)*.7,l=6+Math.random()*22,v=196+Math.random()*59|0;x.strokeStyle=`rgba(${v},${v},${v},.38)`;x.lineWidth=1.5+Math.random()*3.5;for(const ox of[0,-w,w])for(const oy of[0,-h,h]){if(ox||oy){if(px+ox<-30||px+ox>w+30||py+oy<-30||py+oy>h+30)continue}x.beginPath();x.moveTo(px+ox,py+oy);x.lineTo(px+ox+Math.cos(a)*l,py+oy+Math.sin(a)*l);x.stroke()}}});grain.encoding=T.LinearEncoding;grain.repeat.set(48,48);
 /* terreno suave con color por altura y pendiente */
 {const S=LITE?620:1000,N=LITE?150:240,g=new T.PlaneGeometry(S,S,N,N);g.rotateX(-Math.PI/2);g.translate(0,0,-220);const p=g.attributes.position,uv=g.attributes.uv,c=[];
  for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));
  g.computeVertexNormals();const nr=g.attributes.normal;
  const sand=new T.Color('#8a7457'),grass=new T.Color('#4a5639'),moss=new T.Color('#5c6142'),rock=new T.Color('#6f675d'),rock2=new T.Color('#4f4943'),snow=new T.Color('#f2f4f6'),k=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i),sl=1-nr.getY(i),n=fbm(x*.05,z*.05,3),n2=vn(x*.4,z*.4);
   if(y<1.4)k.copy(sand).lerp(grass,Math.max(0,(y-.4)));else{k.copy(grass).lerp(moss,n);const r=Math.min(1,Math.max(0,(sl-.18)*3.5+(y-26)/40));k.lerp(rock.clone().lerp(rock2,n2),r)}
   const sn=Math.min(1,Math.max(0,(y-(40+n*22))/8))*Math.min(1,Math.max(0,(.62-sl)*4));k.lerp(snow,sn);const sh=.9+n2*.2;c.push(k.r*sh,k.g*sh,k.b*sh)}
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  const ter=new T.Mesh(g,LITE?new T.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0,flatShading:true,envMapIntensity:.5}):new T.MeshStandardMaterial({vertexColors:true,roughness:.93,metalness:0,map:grain,envMapIntensity:.6}));ter.receiveShadow=true;ter.castShadow=true;sc.add(ter)}
 /* agua con reflejo */
 const wn=(()=>{const c=document.createElement('canvas'),N=256;c.width=c.height=N;const x=c.getContext('2d'),d=x.createImageData(N,N),W=[];for(let i=0;i<14;i++)W.push([1+(Math.random()*7|0),-(Math.random()*7|0)+3,Math.random()*6.28,1/(1+i*.6)]);
  const hgt=(u,v)=>{let s=0;for(const [a,b,ph,am] of W)s+=am*Math.sin(6.2832*(a*u+b*v)/N+ph);return s};
  for(let v=0;v<N;v++)for(let u=0;u<N;u++){const dx=hgt(u+1,v)-hgt(u-1,v),dy=hgt(u,v+1)-hgt(u,v-1),l=Math.hypot(dx,dy,2.2),i=(v*N+u)*4;d.data[i]=(-dx/l*.5+.5)*255;d.data[i+1]=(-dy/l*.5+.5)*255;d.data[i+2]=(2.2/l*.5+.5)*255;d.data[i+3]=255}
  x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
 let water,wbase=null,wg=null;
 if(LITE){wn.repeat.set(60,60);water=new T.Mesh(new T.PlaneGeometry(620,620),new T.MeshStandardMaterial({color:'#4c8797',roughness:.28,metalness:.08,normalMap:wn,normalScale:new T.Vector2(.35,.35),envMapIntensity:1.1}));water.rotation.x=-Math.PI/2;water.position.set(0,0,-220);sc.add(water)}
 else if(T.Water){water=new T.Water(new T.PlaneGeometry(1000,1000),{textureWidth:SM?384:768,textureHeight:SM?384:768,waterNormals:wn,sunDirection:SUN.clone(),sunColor:0xffc88e,waterColor:0x0d2630,distortionScale:3.4,fog:true});water.rotation.x=-Math.PI/2;water.position.set(0,0,-220);water.material.uniforms.size.value=1.7;sc.add(water)}
 else{wg=new T.PlaneGeometry(1000,1000,90,90);wg.rotateX(-Math.PI/2);wg.translate(0,0,-220);wbase=Float32Array.from(wg.attributes.position.array);water=new T.Mesh(wg,new T.MeshStandardMaterial({color:'#24414f',roughness:.12,metalness:.6,envMapIntensity:1.2}));sc.add(water)}
 /* pinos con ramas en capas dentadas, facetas y color por instancia */
 {const N=LITE?1100:SM?1800:3200,o=new T.Object3D(),c=new T.Color();
  const pine=(seed)=>{const P=[],C=[],dk=new T.Color('#16241a'),lt=new T.Color('#4a6b45'),k=new T.Color();const TI=6;
   for(let i=0;i<TI;i++){const r=2.4*(1-i/(TI+.6))+.25,h=2.3-i*.12,y0=1.2+i*1.02,RS=12,g=new T.ConeGeometry(r,h,RS,2,true);g.translate(0,y0+h/2,0);const p=g.attributes.position;
    for(let iy=0;iy<=2;iy++)for(let ix=0;ix<=RS;ix++){const vi=iy*(RS+1)+ix,jx=ix%RS;let sx=1,dy=0;if(iy===2){sx=jx%2?.7:1.1+hs(jx+seed,i)*.15;dy=jx%2?.05:-.45-hs(jx,i+seed)*.25}else if(iy===1){sx=.92+hs(jx*3+seed,i)*.2}p.setXYZ(vi,p.getX(vi)*sx,p.getY(vi)+dy,p.getZ(vi)*sx)}
    const ng=g.toNonIndexed(),np=ng.attributes.position;for(let v=0;v<np.count;v++){P.push(np.getX(v),np.getY(v),np.getZ(v));const f=Math.min(1,Math.max(0,(np.getY(v)-y0+.4)/(h+.4)));k.copy(dk).lerp(lt,f*.85+i/TI*.15);C.push(k.r,k.g,k.b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();return g};
  const fol=new T.InstancedMesh(pine(1),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,envMapIntensity:.35,side:T.DoubleSide}),N);
  const tg=new T.CylinderGeometry(.16,.3,2.4,6);tg.translate(0,1.2,0);const tru=new T.InstancedMesh(tg,new T.MeshStandardMaterial({color:'#3b2c20',roughness:1}),N);
  [fol,tru].forEach(m=>{m.castShadow=true;m.receiveShadow=true;sc.add(m)});
  let n=0,tries=0;while(n<N&&tries<50000){tries++;const x=(hs(tries,1)-.5)*840,z=-220+(hs(tries,2)-.5)*840,y=H(x,z);if(y<2.2||y>38)continue;if(Math.hypot(x-VIL.x,z-VIL.z)<31)continue;if(fbm(x*.02,z*.02,3)<.42)continue;const sl=(H(x+2,z)-H(x-2,z))**2+(H(x,z+2)-H(x,z-2))**2;if(sl>36)continue;const s=.7+hs(tries,3)*.9;o.position.set(x,y-.3,z);o.scale.set(s,s*(.85+hs(tries,4)*.55),s);o.rotation.set((hs(tries,6)-.5)*.08,hs(tries,5)*6,(hs(tries,7)-.5)*.08);o.updateMatrix();fol.setMatrixAt(n,o.matrix);tru.setMatrixAt(n,o.matrix);
   const r=hs(tries,8);c.setHSL(.22+r*.12,.18+hs(tries,9)*.22,.72+hs(tries,10)*.28);if(y>26)c.lerp(new T.Color('#dfe6e2'),.25);fol.setColorAt(n,c);n++}
  [fol,tru].forEach(m=>{m.count=n;m.instanceMatrix.needsUpdate=true});if(fol.instanceColor)fol.instanceColor.needsUpdate=true;
  if(LITE){const pt=cvs(128,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#3b2c20';x.fillRect(w/2-4,h*.78,8,h*.22);for(let t=0;t<7;t++){const by=h*(.84-t*.105),hw=w*.46*(1-t*.12),ty=by-h*.2;x.fillStyle=t%2?'#2a4430':'#2f4a35';x.beginPath();x.moveTo(w/2-hw,by);for(let k=0;k<=6;k++){x.lineTo(w/2-hw+hw*2*k/6,by+(k%2?-4:3))}x.lineTo(w/2,ty);x.closePath();x.fill();x.fillStyle='rgba(120,160,110,.45)';x.beginPath();x.moveTo(w/2,ty);x.lineTo(w/2-hw*.85,by-2);x.lineTo(w/2-hw*.2,by-6);x.closePath();x.fill()}x.lineCap='round';for(let i=0;i<260;i++){const px=w*.2+Math.random()*w*.6,py=h*.1+Math.random()*h*.72;x.strokeStyle=Math.random()<.5?'rgba(150,190,130,.35)':'rgba(10,25,15,.35)';x.lineWidth=1+Math.random()*2;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*6,py+3+Math.random()*4);x.stroke()}});
   const q=new T.PlaneGeometry(4.6,9.2);q.translate(0,4.6,0);const q2=q.clone();q2.rotateY(Math.PI/2);const P=[...q.toNonIndexed().attributes.position.array,...q2.toNonIndexed().attributes.position.array],U=[...q.toNonIndexed().attributes.uv.array,...q2.toNonIndexed().attributes.uv.array];const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(P,3));bg.setAttribute('uv',new T.Float32BufferAttribute(U,2));bg.computeVertexNormals();
   fol.geometry.dispose();fol.geometry=bg;fol.material=new T.MeshStandardMaterial({map:pt,alphaTest:.45,side:T.DoubleSide,roughness:1,envMapIntensity:.3});tru.visible=false}
}
 /* runas */
 const runeTex=(ri,bg,fg,ring)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.scale(2,2);if(ring){x.fillStyle='#3b3128';x.beginPath();x.arc(64,64,63,0,7);x.fill();x.fillStyle=bg;x.beginPath();x.arc(64,64,54,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=2;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(64+i*20,14);x.lineTo(64+i*20,114);x.stroke()}x.fillStyle='#8a8378';x.beginPath();x.arc(64,64,10,0,7);x.fill()}else{noiseFill(x,128,128,bg,.06,900)}
  x.save();x.translate(64-5*5.2,64-8*5.2);x.scale(5.2,5.2);x.strokeStyle=fg;x.lineWidth=1.7;x.lineJoin='miter';x.stroke(new Path2D(RNX.RUNE[ri].p));x.restore();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,gl.capabilities&&gl.capabilities.getMaxAnisotropy?gl.capabilities.getMaxAnisotropy():4);return t};
 const glow=cvs(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,220,170,1)');g.addColorStop(.25,'rgba(255,160,80,.55)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
 const glowS=(s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));m.scale.set(s,s,1);return m};
 const WOOD=new T.MeshStandardMaterial({map:plank,color:'#c9b6a2',roughness:.82}),WOOD2=new T.MeshStandardMaterial({map:plank,color:'#e6d2bb',roughness:.8});
 const sh=m=>{m.castShadow=true;m.receiveShadow=true;return m};
 /* aldea */
 const fires=[],VILH=[];let CLOUDS=[];
 if(!ISOM){const v=new T.Group();v.position.set(VIL.x,2.4,VIL.z);sc.add(v);const roofM=new T.MeshStandardMaterial({map:turf,roughness:1});
  const lay=[[-14,-12,.3],[0,-16,0],[14,-12,-.3],[-18,4,.6],[18,4,-.6],[-6,14,.2],[8,15,-.2]];
  lay.forEach(([lx,lz,ry],i)=>{VILH[i]=new T.Vector3(VIL.x+lx,2.4+9.5,VIL.z+lz);const g=new T.Group();g.position.set(lx,0,lz);g.rotation.y=ry;v.add(g);
   const wt=plank.clone();wt.needsUpdate=true;wt.repeat.set(2,1);
   const hw=sh(new T.Mesh(new T.BoxGeometry(5,2.6,10),new T.MeshStandardMaterial({map:wt,color:'#b9a38c',roughness:.85})));hw.position.y=1.3;g.add(hw);
   const r=sh(new T.Mesh(new T.CylinderGeometry(.15,4.2,3.6,4,1),roofM));r.rotation.y=Math.PI/4;r.scale.set(1,1,2.15);r.position.y=4.3;g.add(r);
   for(const zz of[-5.6,5.6]){const b=sh(new T.Mesh(new T.BoxGeometry(.25,.25,3.2),WOOD));b.position.set(0,5.6,zz);b.rotation.x=zz>0?-.6:.6;g.add(b)}
   const door=new T.Mesh(new T.PlaneGeometry(1.2,1.8),new T.MeshStandardMaterial({color:'#1d1510',roughness:1}));door.position.set(0,.9,-5.01);door.rotation.y=Math.PI;g.add(door);
   const pole=sh(new T.Mesh(new T.CylinderGeometry(.12,.14,7.5,8),WOOD));pole.position.set(3.4,3.75,-3);g.add(pole);
   const bg_=new T.PlaneGeometry(1.8,2.6,6,8);const ban=sh(new T.Mesh(bg_,new T.MeshStandardMaterial({map:runeTex(i,'#d8683a','#141618'),side:T.DoubleSide,roughness:.85})));ban.position.set(4.35,5.9,-3);ban.userData.sw=i;ban.userData.b=Float32Array.from(bg_.attributes.position.array);g.add(ban);fires.push(ban);
   const lamp=new T.Mesh(new T.SphereGeometry(.22,8,6),new T.MeshBasicMaterial({color:'#ffcf8a'}));lamp.position.set(-1.6,1.7,-5.2);g.add(lamp);const ls=glowS(2.6);ls.position.copy(lamp.position);g.add(ls);ls.userData.fl=i;fires.push(ls)});
  const pf=new T.PointLight('#ff9448',3,70,2);pf.position.set(0,4,0);v.add(pf);pf.userData.pf=1;fires.push(pf);
  for(let k=0;k<3;k++){const f=new T.Mesh(new T.ConeGeometry(.8-k*.2,2.4-k*.4,7),new T.MeshBasicMaterial({color:['#ff7a2c','#ffa348','#ffe0a0'][k]}));f.position.set(0,1.1+k*.1,0);v.add(f);f.userData.fl=9+k;fires.push(f)}
  const fg=glowS(9);fg.position.set(0,2.2,0);v.add(fg);fg.userData.fl=12;fires.push(fg);
  for(let k=0;k<8;k++){const st=sh(new T.Mesh(new T.DodecahedronGeometry(.45,0),new T.MeshStandardMaterial({color:'#6b655c',roughness:1})));st.position.set(Math.cos(k*.785)*1.6,.2,Math.sin(k*.785)*1.6);v.add(st)}
  const dock=sh(new T.Mesh(new T.BoxGeometry(26,.4,3),WOOD2));dock.position.set(-31,-.6,0);v.add(dock);for(let k=0;k<6;k++)for(const s of[-1,1]){const p=sh(new T.Mesh(new T.CylinderGeometry(.18,.18,4,6),WOOD));p.position.set(-20-k*4.4,-2,s*1.6);v.add(p)}}
 /* v4.83 Indicadores: ciudad vikinga moderna ficticia (madera oscura y clara, techos de pizarra, ventanales cálidos, plaza con monumento, mercado, puerto) */
 if(ISOM){const C=new T.Group();C.position.set(VIL.x,2.55,VIL.z);sc.add(C);
  const gable=(L,W,h,o)=>{const x0=-L/2-o,x1=L/2+o,z0=-W/2-o,z1=W/2+o,P=[x0,0,z0,x1,0,z0,x1,h,0, x0,0,z0,x1,h,0,x0,h,0, x0,0,z1,x0,h,0,x1,h,0, x0,0,z1,x1,h,0,x1,0,z1, x1,0,z0,x1,0,z1,x1,h,0, x0,0,z1,x0,0,z0,x0,h,0];const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();return g};
  const M={dark:new T.MeshStandardMaterial({map:plank,color:'#5a4a40',roughness:.85}),light:new T.MeshStandardMaterial({map:plank,color:'#f0d6b4',roughness:.8}),roof:new T.MeshStandardMaterial({color:'#2f3538',roughness:.55,metalness:.15,side:T.DoubleSide}),glass:new T.MeshStandardMaterial({color:'#1e1a16',emissive:'#ffb15e',emissiveIntensity:.85,roughness:.25}),stone:new T.MeshStandardMaterial({color:'#c9c0b1',roughness:.95}),road:new T.MeshStandardMaterial({color:'#b9ae9c',roughness:1}),acc:new T.MeshStandardMaterial({color:'#d8683a',roughness:.8}),cream:new T.MeshStandardMaterial({color:'#efe4cc',roughness:.85})};
  const anchors=[];
  const bld=(x,z,L,W,H,st,ry,sty,rh)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;C.add(g);let y=0;
   for(let k=0;k<st;k++){const s=1-k*.08,w=sh(new T.Mesh(new T.BoxGeometry(L*s,H,W*s),M[k%2?(sty==='dark'?'light':'dark'):sty]));w.position.y=y+H/2;g.add(w);
    const nw=Math.max(2,Math.floor(L*s/2.2));for(let j=0;j<nw;j++){const wx=-L*s/2+(j+.5)*L*s/nw;const win=new T.Mesh(new T.PlaneGeometry(L*s/nw*.55,H*.42),M.glass);win.position.set(wx,y+H*.55,W*s/2+.02);g.add(win)}
    const ge=new T.Mesh(new T.PlaneGeometry(W*s*.5,H*.6),M.glass);ge.position.set(-L*s/2-.02,y+H*.5,0);ge.rotation.y=-Math.PI/2;g.add(ge);y+=H}
   const s=1-(st-1)*.08,r=sh(new T.Mesh(gable(L*s,W*s,rh||W*.55,.35),M.roof));r.position.y=y;g.add(r);
   const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-L*s/2-.03,y+.1,-W*s*.33, -L*s/2-.03,y+.1,W*s*.33, -L*s/2-.03,y+(rh||W*.55)*.78,0],3));tri.computeVertexNormals();const tg=new T.Mesh(tri,M.glass);tg.material.side=T.DoubleSide;g.add(tg);
   anchors.push(new T.Vector3(VIL.x+x,2.55+y+(rh||W*.55)+1.2,VIL.z+z));return g};
  /* calles y plaza */
  const road=(x,z,lx,lz)=>{const r=new T.Mesh(new T.BoxGeometry(lx,.12,lz),M.road);r.position.set(x,.02,z);r.receiveShadow=true;C.add(r)};
  road(-2,0,58,3.4);road(0,6,3.4,40);road(-2,-9,40,2.4);
  const pl=new T.Mesh(new T.CylinderGeometry(8,8,.16,40),M.stone);pl.position.y=.05;pl.receiveShadow=true;C.add(pl);const pr=new T.Mesh(new T.TorusGeometry(8,.18,6,40),M.road);pr.rotation.x=Math.PI/2;pr.position.y=.14;C.add(pr);
  {const mon=new T.Group();C.add(mon);const base=sh(new T.Mesh(new T.CylinderGeometry(1.6,1.9,.8,8),M.stone));base.position.y=.4;mon.add(base);const col=sh(new T.Mesh(new T.BoxGeometry(.9,6.5,.9),new T.MeshStandardMaterial({color:'#2f3538',roughness:.4,metalness:.3})));col.position.y=4;mon.add(col);
   const rp=new T.Mesh(new T.PlaneGeometry(.8,1.3),new T.MeshBasicMaterial({map:runeTex(11,'#2f3538','#ffb15e'),transparent:false}));rp.position.set(0,5.4,.46);mon.add(rp);const rp2=rp.clone();rp2.position.set(-.46,5.4,0);rp2.rotation.y=-Math.PI/2;mon.add(rp2);const tip=new T.Mesh(new T.SphereGeometry(.38,12,10),new T.MeshBasicMaterial({color:'#ffcf8a'}));tip.position.y=7.5;mon.add(tip);const gs=glowS(6);gs.position.y=7.5;mon.add(gs);gs.userData.fl=40;fires.push(gs)}
  for(let k=0;k<6;k++){const a=k/6*6.283+.3,st=new T.Group();st.position.set(Math.cos(a)*10.2,0,Math.sin(a)*10.2);st.rotation.y=-a+Math.PI/2;C.add(st);const tb=sh(new T.Mesh(new T.BoxGeometry(2,1,1.2),M.dark));tb.position.y=.5;st.add(tb);for(const px of[-.9,.9])for(const pz of[-.5,.5]){const p=new T.Mesh(new T.CylinderGeometry(.05,.05,2.2,5),M.dark);p.position.set(px,1.1,pz);st.add(p)}
   const aw=sh(new T.Mesh(new T.BoxGeometry(2.3,.08,1.6),k%2?M.acc:M.cream));aw.position.y=2.2;aw.rotation.x=.18;st.add(aw);for(let c=0;c<3;c++){const gd=new T.Mesh(new T.BoxGeometry(.4,.3,.4),[M.acc,M.cream,M.light][(c+k)%3]);gd.position.set(-.6+c*.6,1.15,0);st.add(gd)}}
  /* edificios */
  bld(0,-17,18,8,4.6,1,0,'dark',5.4);
  bld(-26,3,11,6.5,3.6,1,Math.PI/2,'dark');
  bld(-4,17,8,5.4,3.1,2,0,'light');
  bld(21,-1,4.6,4.6,4.2,3,0,'dark',4.4);
  bld(-15,-6,9,5.6,3.3,2,Math.PI/2,'light');bld(14,-8,9,5.6,3.3,2,Math.PI/2,'light');bld(-15,9,8,5.4,3.1,1,0,'dark');bld(13,10,9,5.6,3.2,2,0,'light');bld(8,18,7,5,3,1,0,'dark');bld(-25,-12,8,5,3,1,Math.PI/2,'light');bld(23,13,7,5,3,1,Math.PI/2,'dark');bld(-22,16,7,5,3,2,0,'light');bld(24,-14,7,5,3,2,0,'light');bld(-8,-26,8,5,3,1,0,'light');bld(10,-25,7,5,3,1,0,'dark');
  anchors.forEach((v,k)=>VILH[k]=v);
  /* farolas */
  for(let k=0;k<14;k++){const a=k/14*6.283,r=k%2?16:21,x=Math.cos(a)*r,z=Math.sin(a)*r;const p=new T.Mesh(new T.CylinderGeometry(.06,.08,2.6,6),M.roof);p.position.set(x,1.3,z);C.add(p);const l=glowS(2.2);l.position.set(x,2.7,z);C.add(l);l.userData.fl=50+k;fires.push(l)}
  /* muelle con pilotes */
  const dock=sh(new T.Mesh(new T.BoxGeometry(28,.4,3.2),M.dark));dock.position.set(-31,-.75,0);C.add(dock);for(let k=0;k<7;k++)for(const s2 of[-1,1]){const p=sh(new T.Mesh(new T.CylinderGeometry(.18,.18,4,6),M.dark));p.position.set(-19-k*4.2,-2.2,s2*1.7);C.add(p)}
  for(let k=0;k<10;k++){const cr=sh(new T.Mesh(new T.BoxGeometry(.9,.9,.9),k%3?M.light:M.acc));cr.position.set(-22-(k%5)*1.1,-.1+Math.floor(k/5)*.9,-2.6);C.add(cr)}}
 /* nave */
 const ship=new T.Group();sc.add(ship);const oars=[],crew=[];const RIM=new T.MeshStandardMaterial({color:'#6d655c',metalness:.7,roughness:.45});
 {const L=22,B=2.9,D=2.1,NU=60,NT=18,pos=[],uvs=[],idx=[];
  for(let i=0;i<=NU;i++){const u=i/NU*2-1,b=B*Math.pow(Math.max(0,1-u*u),.62)+.06,d=D*Math.pow(Math.max(0,1-u*u),.28)+.1,s=1.9*Math.pow(Math.abs(u),4);
   for(let j=0;j<=NT;j++){const th=(j/NT-.5)*Math.PI;pos.push(b*Math.sin(th),s-d*Math.cos(th)+D,u*L/2);uvs.push(i/NU*4,j/NT*1.2)}}
  for(let i=0;i<NU;i++)for(let j=0;j<NT;j++){const a=i*(NT+1)+j,b=a+NT+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();
  {const hc=[],wet=new T.Color('#3a3f2e'),dry=new T.Color('#ffffff'),k=new T.Color();for(let v=0;v<pos.length/3;v++){const y=pos[v*3+1],w=Math.min(1,Math.max(0,(D*.62-y)/(D*.35)));k.copy(dry).lerp(wet,w*.75);const n=.9+Math.sin(v*12.9898)*.06;hc.push(k.r*n,k.g*n,k.b*n)}g.setAttribute('color',new T.Float32BufferAttribute(hc,3))}
  const ht=plank.clone();ht.needsUpdate=true;ht.repeat.set(1,1);ht.rotation=Math.PI/2;
  ship.add(sh(new T.Mesh(g,new T.MeshStandardMaterial({map:ht,color:'#a88f78',vertexColors:true,side:T.DoubleSide,roughness:.62,envMapIntensity:.9}))));
  const deck=sh(new T.Mesh(new T.BoxGeometry(B*1.5,.15,L*.78),WOOD2));deck.position.y=D*.55;ship.add(deck);
  const tube=(pts,r)=>sh(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),48,r,8,false),WOOD));
  ship.add(tube([[0,D+1.7,-L/2+.3],[0,D+3.6,-L/2-1],[0,D+5.6,-L/2-.6],[0,D+6.2,-L/2-1.6]],.32));
  ship.add(tube([[0,D+1.7,L/2-.3],[0,D+3.8,L/2+1],[0,D+5.4,L/2+.4],[0,D+4.6,L/2-.4]],.32));
  for(const sd of[-1,1]){const pts=[];for(let i=2;i<=NU-2;i++){const u=i/NU*2-1,b=B*Math.pow(Math.max(0,1-u*u),.62)+.06;pts.push([sd*b,1.9*Math.pow(Math.abs(u),4)+D+.02,u*L/2])}ship.add(tube(pts,.12))}
  const head=sh(new T.Mesh(new T.ConeGeometry(.55,1.6,6),WOOD));head.rotation.x=-Math.PI/2;head.position.set(0,D+6.2,-L/2-2.3);ship.add(head);
  const mast=sh(new T.Mesh(new T.CylinderGeometry(.16,.22,13,10),WOOD));mast.position.set(0,D+6.5,0);ship.add(mast);
  const yard=sh(new T.Mesh(new T.CylinderGeometry(.12,.12,11,8),WOOD));yard.rotation.z=Math.PI/2;yard.position.set(0,D+11.6,-.25);ship.add(yard);
  const rope=new T.LineBasicMaterial({color:'#2a2018'});for(const z of[-L/2+.8,L/2-.8]){const lg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,D+12.9,0),new T.Vector3(0,D+1.4,z)]);ship.add(new T.Line(lg,rope))}
  const st=cvs(1024,800,(x,w,h)=>{const sw=w/8;for(let i=0;i<8;i++){x.fillStyle=i%2?'#e4d7bd':'#b5482a';x.fillRect(i*sw,0,sw,h);for(let k=0;k<70;k++){const px=i*sw+Math.random()*sw,py=Math.random()*h,r=20+Math.random()*70,g=x.createRadialGradient(px,py,0,px,py,r),dk=Math.random()<.55;g.addColorStop(0,dk?'rgba(60,25,10,.07)':'rgba(255,240,215,.07)');g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.beginPath();x.rect(i*sw,0,sw,h);x.clip();x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);x.restore()}}
   x.fillStyle='rgba(40,20,10,.05)';for(let y=0;y<h;y+=3)x.fillRect(0,y,w,1);for(let X=0;X<w;X+=3)x.fillRect(X,0,1,h);
   for(let i=1;i<8;i++){x.fillStyle='rgba(40,18,8,.28)';x.fillRect(i*sw-1.5,0,3,h);x.strokeStyle='rgba(250,235,210,.35)';x.setLineDash([6,7]);x.lineWidth=1.2;x.beginPath();x.moveTo(i*sw+5,0);x.lineTo(i*sw+5,h);x.stroke();x.setLineDash([])}
   x.save();x.translate(w/2-5*30,h/2-8*30);x.scale(30,30);x.lineJoin='round';for(let k=0;k<5;k++){x.save();x.translate((Math.random()-.5)*.12,(Math.random()-.5)*.12);x.strokeStyle=`rgba(22,20,20,${.35+k*.1})`;x.lineWidth=1.75+(Math.random()-.5)*.25;x.stroke(new Path2D(RNX.RUNE[11].p));x.restore()}x.restore();
   for(let k=0;k<900;k++){x.fillStyle=Math.random()<.5?'rgba(228,215,189,.25)':'rgba(181,72,42,.18)';x.fillRect(w/2-170+Math.random()*340,h/2-260+Math.random()*520,1+Math.random()*3,1+Math.random()*2)}
   for(const fy of[.25,.5,.75]){const y=h*fy,g=x.createLinearGradient(0,y-18,0,y+18);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(30,15,6,.16)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,y-18,w,36);x.fillStyle='rgba(80,55,32,.75)';x.fillRect(0,y-2,w,4);x.fillStyle='rgba(255,230,190,.25)';x.fillRect(0,y-2,w,1)}
   x.strokeStyle='rgba(40,20,8,.45)';x.lineWidth=14;x.strokeRect(0,0,w,h);x.fillStyle='rgba(90,62,38,.9)';x.fillRect(0,0,w,10);
   const gb=x.createLinearGradient(0,h*.6,0,h);gb.addColorStop(0,'rgba(40,25,12,0)');gb.addColorStop(1,'rgba(40,25,12,.22)');x.fillStyle=gb;x.fillRect(0,h*.6,w,h*.4);
   for(let k=0;k<14;k++){const px=Math.random()*w,py=h*.5+Math.random()*h*.5,r=10+Math.random()*40,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(50,32,16,.12)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}});st.wrapS=st.wrapT=T.ClampToEdgeWrapping;
  const sg=new T.PlaneGeometry(10.4,7.6,16,12),sp=sg.attributes.position;ship.userData.sb=Float32Array.from(sp.array);for(let i=0;i<sp.count;i++){const x=sp.getX(i)/5.2,y=sp.getY(i)/3.8;sp.setZ(i,-1.75*(1-x*x)*(1-.3*y*y)-.25*(1-x*x)*Math.max(0,-y))}sg.computeVertexNormals();
  const weave=cvs(64,64,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=4)for(let X=0;X<w;X+=4){x.fillStyle=((X+y)/4)%2?'#a0a0a0':'#606060';x.fillRect(X,y,4,2)}});weave.encoding=T.LinearEncoding;weave.repeat.set(40,30);
  const sail=sh(new T.Mesh(sg,new T.MeshStandardMaterial({map:st,bumpMap:weave,bumpScale:.015,side:T.DoubleSide,roughness:1})));sail.position.set(0,D+7.7,-.35);ship.add(sail);ship.userData.sail=sail;for(const sd of[-1,1]){const lg=new T.BufferGeometry().setFromPoints([new T.Vector3(sd*5.15,D+3.95,-.35),new T.Vector3(sd*B*.85,D+1.5,5.5)]);ship.add(new T.Line(lg,rope));const lg2=new T.BufferGeometry().setFromPoints([new T.Vector3(sd*5.4,D+11.6,-.25),new T.Vector3(sd*B*.9,D+1.6,-6.5)]);ship.add(new T.Line(lg2,rope))}
  for(let side=-1;side<=1;side+=2)for(let i=0;i<7;i++){const u=-.62+i*.206,b=B*Math.pow(1-u*u,.62)+.06,z=u*L/2,y=1.9*Math.pow(Math.abs(u),4)+D;
   const s_=sh(new T.Mesh(new T.CircleGeometry(.8,32),new T.MeshStandardMaterial({map:runeTex(i,['#23272b','#c9552a','#ece2cd'][i%3],['#ff9a4d','#141618','#b8461f'][i%3],true),roughness:.6,metalness:.1,side:T.DoubleSide})));s_.position.set(side*(b+.07),y-.35,z);s_.rotation.y=side*Math.PI/2;ship.add(s_);const rim=new T.Mesh(new T.TorusGeometry(.8,.06,6,28),RIM);rim.position.copy(s_.position);rim.rotation.y=side*Math.PI/2;ship.add(rim);
   const oar=new T.Group();oar.position.set(side*b,y-.6,z+.9);const dir=new T.Vector3(side*Math.cos(.56),-Math.sin(.56),0),ob=sh(new T.Mesh(new T.CylinderGeometry(.07,.07,7.5,6),WOOD2));ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);ob.position.copy(dir.clone().multiplyScalar(3.4));const bl=sh(new T.Mesh(new T.BoxGeometry(.06,1.2,.5),WOOD2));bl.quaternion.copy(ob.quaternion);bl.position.copy(dir.clone().multiplyScalar(7));oar.add(ob);oar.add(bl);const hdl=new T.Mesh(new T.CylinderGeometry(.06,.06,1.05,6),WOOD2);hdl.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-side*.93,.36,0).normalize());hdl.position.set(-side*.48,.18,0);oar.add(hdl);const hp=new T.Object3D();hp.position.set(-side*.95,.37,0);oar.add(hp);oar.userData.hp=hp;ship.add(oar);oar.userData.side=side;oars.push(oar)}
  {const ud=ship.userData;ship.userData={};const kids=[];ship.traverse(c=>{if(c!==ship&&c.userData&&Object.keys(c.userData).length){kids.push([c,c.userData]);c.userData={}}});
   for(const [px,pz] of[[-31,-6],[-31,6.2]]){const m=ship.clone();m.position.set(VIL.x+px,-.6,VIL.z+pz);m.rotation.y=Math.PI/2+(pz>0?.04:-.03);m.traverse(c=>{if(c.isMesh&&c.geometry===ud.sail.geometry){c.scale.set(1,.22,.4);c.position.y+=3.2}});sc.add(m)}
   ship.userData=ud;kids.forEach(([c,u])=>c.userData=u)}
  {const tun=['#4b5a6a','#6e4a3a','#59614a','#7a6a52','#3f4b55','#6a5844','#525a63'],cloak=['#7a2e1f','#3d4a3a','#5a4632','#2f3a48'],skin=new T.MeshStandardMaterial({color:'#c99b7a',roughness:.75}),helm=new T.MeshStandardMaterial({color:'#8a847b',metalness:.75,roughness:.38}),leather=new T.MeshStandardMaterial({color:'#3a2a1e',roughness:.9}),gold=new T.MeshStandardMaterial({color:'#c9a24a',metalness:.8,roughness:.3}),hairC=['#8a5a35','#c9a26a','#5a3a22','#a8623a'];
   const torsoG=new T.LatheGeometry([[0,-.02],[.21,0],[.24,.12],[.29,.42],[.28,.6],[.2,.72],[.09,.78],[0,.8]].map(([x,y])=>new T.Vector2(x,y)),12);const armG=new T.CylinderGeometry(.06,.05,1,7);armG.translate(0,.5,0);const legG=new T.BoxGeometry(.15,.15,.48);legG.translate(0,0,.24);const shinG=new T.BoxGeometry(.13,.42,.13);shinG.translate(0,-.21,0);
   const cloakG=new T.CylinderGeometry(.3,.36,.72,10,1,true,Math.PI/2,Math.PI);
   for(let side=-1;side<=1;side+=2)for(let i=0;i<7;i++){const u=-.62+i*.206,b=B*Math.pow(1-u*u,.62)+.06,z=u*L/2,ci=(i+(side>0?3:0))%7;const g=new T.Group();g.position.set(side*(b-1.05),D*.55+.08,z+.9);ship.add(g);
    const chest=sh(new T.Mesh(new T.BoxGeometry(.75,.5,.55),WOOD2));chest.position.y=.25;g.add(chest);const band=new T.Mesh(new T.BoxGeometry(.77,.06,.57),leather);band.position.y=.38;g.add(band);
    const tm=new T.MeshStandardMaterial({color:tun[ci],roughness:.95});
    for(const lx of[-.11,.11]){const th=sh(new T.Mesh(legG,leather));th.position.set(lx,.56,0);g.add(th);const sn=sh(new T.Mesh(shinG,leather));sn.position.set(lx,.56,.46);g.add(sn)}
    const body=new T.Group();body.position.y=.52;g.add(body);
    const tor=sh(new T.Mesh(torsoG,tm));body.add(tor);const belt=new T.Mesh(new T.TorusGeometry(.225,.035,6,16),leather);belt.rotation.x=Math.PI/2;belt.position.y=.1;body.add(belt);const bk=new T.Mesh(new T.BoxGeometry(.08,.07,.03),gold);bk.position.set(0,.1,.235);body.add(bk);
    const cl=sh(new T.Mesh(cloakG,new T.MeshStandardMaterial({color:cloak[(i+side+2)%4],roughness:.95,side:T.DoubleSide})));cl.position.set(0,.36,-.02);cl.rotation.y=Math.PI;body.add(cl);const br=new T.Mesh(new T.SphereGeometry(.045,8,6),gold);br.position.set(.14,.66,.2);body.add(br);
    for(const sx of[-1,1]){const shd=new T.Mesh(new T.SphereGeometry(.1,8,6),tm);shd.position.set(sx*.27,.66,0);body.add(shd)}
    const hd=sh(new T.Mesh(new T.SphereGeometry(.18,14,12),skin));hd.position.y=.96;body.add(hd);
    const hm=sh(new T.Mesh(new T.SphereGeometry(.195,14,10,0,6.29,0,1.45),helm));hm.position.y=1.0;body.add(hm);const rg=new T.Mesh(new T.BoxGeometry(.035,.03,.4),helm);rg.position.set(0,1.18,0);body.add(rg);const rim=new T.Mesh(new T.TorusGeometry(.19,.02,6,18),helm);rim.rotation.x=Math.PI/2;rim.position.y=1.0;body.add(rim);
    const nb=new T.Mesh(new T.BoxGeometry(.035,.17,.04),helm);nb.position.set(0,.93,.19);body.add(nb);
    const hc=new T.MeshStandardMaterial({color:hairC[(i*3+side+4)%4],roughness:1});const bd=new T.Mesh(new T.ConeGeometry(.12,.3,7),hc);bd.rotation.x=Math.PI;bd.position.set(0,.78,.12);body.add(bd);for(const sx of[-1,1]){const brd=new T.Mesh(new T.CylinderGeometry(.03,.02,.3,5),hc);brd.position.set(sx*.15,.82,-.04);body.add(brd)}
    const arms=[-1,1].map(sx=>{const a=sh(new T.Mesh(armG,tm));a.position.set(sx*.27,.66,0);body.add(a);const h=new T.Mesh(new T.SphereGeometry(.06,8,6),skin);body.add(h);return [a,h,sx]});
    body.userData={side,arms,oi:(side<0?0:7)+i};crew.push(body)}
   for(const [bx_,bz] of[[.5,-6.5],[-.6,6.8],[.7,7.4]]){const br=sh(new T.Mesh(new T.CylinderGeometry(.32,.32,.7,12),new T.MeshStandardMaterial({map:plank,color:'#9c7d60',roughness:.8})));br.position.set(bx_,D*.55+.42,bz);ship.add(br)}
   const coil=new T.Mesh(new T.TorusGeometry(.35,.09,6,16),new T.MeshStandardMaterial({color:'#8a7556',roughness:1}));coil.rotation.x=Math.PI/2;coil.position.set(-.5,D*.55+.15,-7.4);ship.add(coil);
   const eye=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:'#f3c46b'}));for(const sd of[-1,1]){const e=eye.clone();e.position.set(sd*.32,D+6.35,-L/2-2.5);ship.add(e)}}
  const wake=new T.Mesh(new T.PlaneGeometry(8,60,1,1),new T.MeshBasicMaterial({map:cvs(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;for(let k=0;k<40;k++){x.globalAlpha=Math.random()*.5;x.fillRect(w/2-8-Math.random()*20,Math.random()*h,2+Math.random()*4,3)}x.globalAlpha=.25;x.fillRect(20,0,24,h)}),transparent:true,depthWrite:false}));wake.rotation.x=-Math.PI/2;wake.position.set(0,.62,L/2+28);wake.visible=false;ship.add(wake);ship.userData.wake=wake}
 /* v4.75 más detalle: rocas, pasto, empalizada, barriles, piedra rúnica, antorchas, barcos amarrados, humo, aves y hielo */
 const DET=(()=>{const out={smoke:[],birds:[],ice:[]};const o=new T.Object3D();
  {const g=new T.DodecahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.75+.5*vn(x*2+5,y*2+z*2);p.setXYZ(i,x*k,y*k*.7,z*k)}g.computeVertexNormals();
   const N=LITE?220:SM?700:1600,m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#7a746b',roughness:.95,flatShading:true}),N);m.castShadow=m.receiveShadow=true;let n=0,tr=0;const c=new T.Color();
   while(n<N&&tr<20000){tr++;const x=(hs(tr,11)-.5)*700,z=-220+(hs(tr,12)-.5)*700,y=H(x,z);const shore=y>-1.2&&y<2.5;if(!shore){if(!(y>4&&y<40&&hs(tr,13)<.5))continue;if((H(x+2,z)-H(x-2,z))**2+(H(x,z+2)-H(x,z-2))**2<18)continue}if(Math.hypot(x-VIL.x,z-VIL.z)<28)continue;
    const s=shore?.4+hs(tr,14)*1.6:.8+hs(tr,14)*2.6;o.position.set(x,y-.45*s,z);o.scale.set(s*(.8+hs(tr,15)*.6),s,s*(.8+hs(tr,16)*.6));o.rotation.set((hs(tr,17)-.5)*.35,hs(tr,18)*6,(hs(tr,19)-.5)*.35);o.updateMatrix();m.setMatrixAt(n,o.matrix);c.setHSL(.08,.06+hs(tr,20)*.06,.36+hs(tr,21)*.14);m.setColorAt(n,c);n++}
   m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;sc.add(m)}
  {const g=new T.ConeGeometry(.16,.8,4);g.translate(0,.4,0);const N=LITE?0:SM?2500:6000,m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#8a8650',roughness:1}),N);m.receiveShadow=true;let n=0,tr=0;const c=new T.Color();
   while(n<N&&tr<14000){tr++;const nearV=hs(tr,31)<.45,x=nearV?VIL.x+(hs(tr,32)-.5)*90:(hs(tr,32)-.5)*500,z=nearV?VIL.z+(hs(tr,33)-.5)*90:-220+(hs(tr,33)-.5)*500,y=H(x,z);if(y<1.3||y>18)continue;const slope=(H(x+2,z)-H(x-2,z))**2;if(slope>10)continue;
    for(let k=0;k<3&&n<N;k++){const s=.6+hs(tr*3+k,34)*.9;o.position.set(x+hs(tr+k,35)-.5,y-.05,z+hs(tr+k,36)-.5);o.scale.set(s,s*(.7+hs(tr+k,37)*.8),s);o.rotation.set((hs(tr+k,38)-.5)*.5,hs(tr+k,39)*6,(hs(tr+k,40)-.5)*.5);o.updateMatrix();m.setMatrixAt(n,o.matrix);c.setHSL(.13+hs(tr,41)*.05,.25,.32+hs(tr,42)*.12);m.setColorAt(n,c);n++}}
   m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;sc.add(m)}
  if(!ISOM){const R=28,pts=[];for(let a=0;a<6.283;a+=1/R){const ang=a-Math.PI;if(Math.abs(Math.atan2(Math.sin(ang),Math.cos(ang)))<.34)continue;pts.push(a)}
   const g=new T.CylinderGeometry(.32,.36,3.4,7);g.translate(0,1.7,0);const tip=new T.ConeGeometry(.33,.8,7);tip.translate(0,3.8,0);
   const mp=new T.InstancedMesh(g,WOOD,pts.length),mt=new T.InstancedMesh(tip,WOOD,pts.length);mp.castShadow=mp.receiveShadow=mt.castShadow=true;
   pts.forEach((a,i)=>{const x=VIL.x+Math.cos(a)*R,z=VIL.z+Math.sin(a)*R,y=H(x,z);const s=.9+hs(i,51)*.25;o.position.set(x,y-.3,z);o.scale.set(1,s,1);o.rotation.set((hs(i,52)-.5)*.06,hs(i,53)*6,(hs(i,54)-.5)*.06);o.updateMatrix();mp.setMatrixAt(i,o.matrix);mt.setMatrixAt(i,o.matrix)});sc.add(mp);sc.add(mt)}
  if(!ISOM){const bg=new T.CylinderGeometry(.42,.42,1,12),bm=new T.MeshStandardMaterial({map:plank,color:'#9c7d60',roughness:.8}),cg=new T.BoxGeometry(1,1,1);const nb=34,mb=new T.InstancedMesh(bg,bm,nb),mc=new T.InstancedMesh(cg,WOOD2,24);mb.castShadow=mc.castShadow=mb.receiveShadow=mc.receiveShadow=true;
   for(let i=0;i<nb;i++){const a=hs(i,61)*6.28,r=6+hs(i,62)*16,x=VIL.x+Math.cos(a)*r,z=VIL.z+Math.sin(a)*r;o.position.set(x,2.9,z);o.scale.set(1,1.1,1);o.rotation.set(0,0,hs(i,63)<.15?Math.PI/2:0);o.updateMatrix();mb.setMatrixAt(i,o.matrix)}
   for(let i=0;i<24;i++){const x=VIL.x-24+hs(i,64)*8,z=VIL.z-3+hs(i,65)*6,s=.7+hs(i,66)*.5;o.position.set(x,2.4+s/2,z);o.scale.set(s,s,s);o.rotation.set(0,hs(i,67)*3,0);o.updateMatrix();mc.setMatrixAt(i,o.matrix)}sc.add(mb);sc.add(mc)}
  if(!ISOM){const rs=new T.Group();rs.position.set(VIL.x-21,2.4,VIL.z+8);rs.rotation.y=-Math.PI/2;sc.add(rs);
   const sg=new T.CylinderGeometry(1.1,1.5,5.2,6,4);const p=sg.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)*(1+.08*vn(p.getY(i)*2,i)));p.setZ(i,p.getZ(i)*.45)}sg.computeVertexNormals();
   const st=new T.Mesh(sg,new T.MeshStandardMaterial({color:'#8d877c',roughness:.95,flatShading:true}));st.position.y=2.6;st.castShadow=st.receiveShadow=true;rs.add(st);
   const dec=new T.Mesh(new T.PlaneGeometry(1.7,2.6),new T.MeshStandardMaterial({map:cvs(128,192,(x)=>{x.clearRect(0,0,128,192);x.save();x.translate(64-5*7,96-8*7);x.scale(7,7);x.strokeStyle='#b5482a';x.lineWidth=1.6;x.stroke(new Path2D(RNX.RUNE[11].p));x.restore();x.strokeStyle='rgba(181,72,42,.8)';x.lineWidth=3;x.strokeRect(8,8,112,176)}),transparent:true,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2}));dec.position.set(0,2.9,.7);rs.add(dec)}
  for(let k=0;k<4;k++){const x=VIL.x-20-k*7,z=VIL.z+(k%2?1.8:-1.8);const pole=new T.Mesh(new T.CylinderGeometry(.08,.1,2.4,6),WOOD);pole.position.set(x,2.9,z);pole.castShadow=true;sc.add(pole);const fl=new T.Mesh(new T.ConeGeometry(.18,.5,6),new T.MeshBasicMaterial({color:'#ffb35a'}));fl.position.set(x,4.3,z);sc.add(fl);fl.userData.fl=20+k;fires.push(fl);const gs=glowS(3.2);gs.position.set(x,4.3,z);sc.add(gs);gs.userData.fl=24+k;fires.push(gs)}
  {const smk=cvs(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(200,196,190,.55)');g.addColorStop(.6,'rgba(170,166,160,.22)');g.addColorStop(1,'rgba(160,156,150,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
   const srcs=ISOM?[[VIL.x+21,22,VIL.z-1],[VIL.x-26,10,VIL.z+3],[VIL.x,13,VIL.z-17]]:[[VIL.x,5,VIL.z]];if(!ISOM)[[-14,-12],[0,-16],[14,-12],[-18,4],[18,4],[-6,14],[8,15]].forEach(([a,b],i)=>{if(i%2===0)srcs.push([VIL.x+a,8.6,VIL.z+b])});
   const NS=LITE?24:SM?50:110;for(let i=0;i<NS;i++){const s=new T.Sprite(new T.SpriteMaterial({map:smk,transparent:true,depthWrite:false,opacity:0}));const src=srcs[i%srcs.length];s.userData={src,ph:i/NS*(1+(i%3)*.3),big:i%srcs.length===0};sc.add(s);out.smoke.push(s)}}
  {const bgm=new T.BufferGeometry();bgm.setAttribute('position',new T.Float32BufferAttribute([0,0,.25,-1.1,.25,-.15,0,0,-.2, 0,0,.25,1.1,.25,-.15,0,0,-.2],3));bgm.computeVertexNormals();const bm=new T.MeshBasicMaterial({color:'#2a2a2c',side:T.DoubleSide});
   for(let f=0;f<3;f++)for(let i=0;i<6;i++){const b=new T.Mesh(bgm.clone(),bm);b.userData={f,i,ph:Math.random()*6,base:Float32Array.from(bgm.attributes.position.array)};sc.add(b);out.birds.push(b)}}
  {const N=LITE?0:SM?8:16;for(let i=0;i<N;i++){const g=new T.CircleGeometry(1,9),p=g.attributes.position;for(let k=1;k<p.count;k++){const r=.7+hs(i*13+k,71)*.5;p.setXY(k,p.getX(k)*r,p.getY(k)*r)}g.rotateX(-Math.PI/2);
   let x,z,tr=0;do{tr++;const zz=-30-hs(i*7+tr,72)*320;x=cx(zz)+(hs(i*7+tr,73)<.5?-1:1)*(10+hs(i*7+tr,74)*16);z=zz}while(H(x,z)>-1.5&&tr<20);
   const s=.4+hs(i,75)*1.1,m=new T.Mesh(g,new T.MeshStandardMaterial({color:'#e9eef1',roughness:.6}));m.scale.set(s,1,s*(.6+hs(i,76)*.6));m.position.set(x,.12,z);m.rotation.y=hs(i,77)*6;m.receiveShadow=true;m.userData.ph=hs(i,78)*6;sc.add(m);out.ice.push(m)}}
  return out})();
 /* nieve suave */
 const SN=LITE?0:1600,sgeo=new T.BufferGeometry(),spos=new Float32Array(SN*3);for(let i=0;i<SN;i++){spos[i*3]=(Math.random()-.5)*160;spos[i*3+1]=Math.random()*60;spos[i*3+2]=(Math.random()-.5)*160}sgeo.setAttribute('position',new T.BufferAttribute(spos,3));
 const flake=cvs(32,32,(x)=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)});
 const snow=new T.Points(sgeo,new T.PointsMaterial({map:flake,color:'#ffffff',size:.42,transparent:true,opacity:.85,depthWrite:false}));sc.add(snow);
 const sunS=glowS(260);sunS.material.opacity=.55;sc.add(sunS);
 /* v4.80 espuma, ola de proa, estela y salpicaduras de los remos; rayos de luz */
 const FX=LITE?{tick(){}}:(()=>{const foamT=cvs(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<900;i++){const px=Math.random()*w,py=Math.random()*h,r=1+Math.random()*5;x.fillStyle=`rgba(255,255,255,${.25+Math.random()*.55})`;x.beginPath();x.arc(px,py,r,0,7);x.fill()}});foamT.wrapS=foamT.wrapT=T.RepeatWrapping;
  const ringT=cvs(256,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.scale(1,h/w);for(let k=0;k<6;k++){x.strokeStyle=`rgba(255,255,255,${.18-k*.025})`;x.lineWidth=10+k*7;x.beginPath();x.arc(0,0,w*.36+k*3,0,7);x.stroke()}x.restore();x.globalCompositeOperation='destination-in';for(let i=0;i<1400;i++){x.fillStyle=`rgba(0,0,0,${.4+Math.random()*.6})`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*6,0,7);x.fill()}});
  const wakeT=cvs(256,512,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<2600;i++){const t=Math.random(),y=t*h,spread=20+t*110,side=Math.random()<.5?-1:1,edge=Math.random()<.55,xx=w/2+(edge?side*spread*(0.85+Math.random()*.25):(Math.random()-.5)*spread*.5);x.fillStyle=`rgba(255,255,255,${(1-t)*(.25+Math.random()*.5)})`;x.beginPath();x.arc(xx,y,1+Math.random()*(edge?4:3),0,7);x.fill()}});wakeT.wrapS=T.ClampToEdgeWrapping;wakeT.wrapT=T.RepeatWrapping;
  const g=new T.Group();sc.add(g);const mat=(map,op)=>new T.MeshBasicMaterial({map,transparent:true,opacity:op,depthWrite:false,fog:true,polygonOffset:true,polygonOffsetFactor:-4});
  const ring=new T.Mesh(new T.PlaneGeometry(9.5,27),mat(ringT,.95));ring.rotation.x=-Math.PI/2;ring.position.y=.06;g.add(ring);
  const churn=new T.Mesh(new T.PlaneGeometry(8,24),mat(foamT,.35));churn.rotation.x=-Math.PI/2;churn.position.y=.05;foamT.repeat.set(1.5,4);g.add(churn);
  const wk=new T.Mesh(new T.PlaneGeometry(26,90),mat(wakeT,.9));wk.rotation.x=-Math.PI/2;wk.position.set(0,.04,57);g.add(wk);
  const bowT=cvs(64,256,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<500;i++){const t=Math.random();x.fillStyle=`rgba(255,255,255,${(1-t)*(.3+Math.random()*.6)})`;x.beginPath();x.arc(w*.5+(Math.random()-.5)*w*.6*t,t*h,1+Math.random()*3,0,7);x.fill()}});
  const bows=[-1,1].map(sd=>{const m=new T.Mesh(new T.PlaneGeometry(2.6,22),mat(bowT,.85));m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,sd*.42,0);m.position.set(sd*4.2,.07,-4);g.add(m);return m});
  const splT=cvs(64,64,(x)=>{const gg=x.createRadialGradient(32,32,0,32,32,32);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(.5,'rgba(240,248,250,.5)');gg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gg;x.fillRect(0,0,64,64)});
  const spl=oars.map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:splT,transparent:true,depthWrite:false,opacity:0}));sc.add(s);return s});
  const rayT=cvs(64,256,(x,w,h)=>{const gg=x.createLinearGradient(0,0,0,h);gg.addColorStop(0,'rgba(255,214,160,0)');gg.addColorStop(.35,'rgba(255,214,160,.35)');gg.addColorStop(1,'rgba(255,214,160,0)');x.fillStyle=gg;x.fillRect(0,0,w,h);const g2=x.createLinearGradient(0,0,w,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=g2;x.fillRect(0,0,w,h)});
  const rays=[0,1,2,3,4].map(i=>{const s=new T.Sprite(new T.SpriteMaterial({map:rayT,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0}));s.material.rotation=-.35+i*.05;s.userData.i=i;sc.add(s);return s});
  const v=new T.Vector3();
  return {tick(t,ang){g.position.set(ship.position.x,0,ship.position.z);g.rotation.y=ang+Math.PI;foamT.offset.y=-t*.25;wakeT.offset.y=-t*.08;ring.scale.set(1+Math.sin(t*1.3)*.03,1,1);
   bows.forEach((b,i)=>{b.material.opacity=.7+Math.sin(t*2+i)*.15});
   const ph=((t*2.2/6.2832)%1+1)%1;oars.forEach((o,i)=>{const bl=o.children[1];if(!bl)return;bl.getWorldPosition(v);const s=spl[i],k=((ph+.1)%1);if(k<.35&&v.y<1.2){const a=k/.35;s.position.set(v.x,.25+a*.6,v.z);s.scale.set(.8+a*2.2,.5+a*1.4,1);s.material.opacity=(1-a)*.75}else s.material.opacity=0});
   rays.forEach(r=>{const i=r.userData.i;r.position.copy(cam.position).add(SUN.clone().multiplyScalar(700)).add(new T.Vector3((i-2)*70,-60,0));r.scale.set(70+i*10,620,1);r.material.opacity=.05+.035*Math.sin(t*.4+i*1.3)})}}})();

 /* tamaño */
 const ISO=new T.Vector3(-1,.66,1).normalize(),UP=new T.Vector3(0,1,0),RT=new T.Vector3(1,0,1).normalize(),TG=new T.Vector3(),TB=new T.Vector3(VIL.x-5,2,VIL.z+2);let CD=380;
 const frame=()=>{if(!ISOM)return;const a=cam.aspect||1.7,wide=a>1.05,VW=wide?122:84,Hh=VW/a;CD=(Hh/2)/Math.tan(cam.fov*Math.PI/360);TG.copy(TB);TG.addScaledVector(UP,wide?Hh*.3:Hh*.12);sc.fog.near=CD*.9;sc.fog.far=CD*5.5};
 /* v4.84 capas 2D pintadas detrás de la ciudad 3D (montañas por planos y nubes) */
 if(ISOM){const vh=new T.Vector3(-ISO.x,0,-ISO.z).normalize(),side=new T.Vector3(-vh.z,0,vh.x);
  const ridgeTex=(seed,top,bot,snow,rough,peak)=>cvs(1024,320,(x,w,h)=>{x.clearRect(0,0,w,h);const pts=[];for(let i=0;i<=128;i++){const u=i/128,n=fbm(u*6+seed,seed*.37,5),r=Math.abs(fbm(u*14+seed*2,seed,3)-.5)*2;pts.push([u*w,h*(1-(.25+peak*(n*.9+r*rough)))])}
   const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.beginPath();x.moveTo(0,h);pts.forEach(([a,b])=>x.lineTo(a,b));x.lineTo(w,h);x.closePath();x.fill();
   if(snow){x.save();x.clip();for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i];if(b<h*.42){x.fillStyle='rgba(244,246,248,.9)';x.beginPath();x.moveTo(a,b);x.lineTo(pts[i+1][0],pts[i+1][1]);x.lineTo(pts[i+1][0],pts[i+1][1]+(h*.42-pts[i+1][1])*.55+Math.random()*8);x.lineTo(a,b+(h*.42-b)*.6+Math.random()*8);x.fill()}}x.restore()}
   x.save();x.beginPath();x.moveTo(0,h);pts.forEach(([a,b])=>x.lineTo(a,b));x.lineTo(w,h);x.closePath();x.clip();x.lineCap='round';for(let i=0;i<1600;i++){const px=Math.random()*w,py=Math.random()*h,l=4+Math.random()*16,a=-.9+(Math.random()-.5)*.5,v=Math.random()<.5;x.strokeStyle=v?'rgba(255,255,255,.08)':'rgba(0,0,0,.07)';x.lineWidth=1+Math.random()*2.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
   const hz=x.createLinearGradient(0,h*.55,0,h);hz.addColorStop(0,'rgba(233,224,205,0)');hz.addColorStop(1,'rgba(233,224,205,.55)');x.fillStyle=hz;x.fillRect(0,0,w,h);x.restore()});
  const L=[[300,'#7f8f99','#9aa6a8',1,.6,.55,1600,190],[420,'#93a2ad','#b2bab9',1,.7,.6,2100,260],[560,'#aab5be','#c6cbc8',1,.5,.65,2700,320],[240,'#4f6455','#6b7b62',0,.3,.35,1400,90]];
  L.forEach(([d,top,bot,snow,rough,peak,W,Hm],i)=>{const tx=ridgeTex(i*3.7+1,top,bot,snow,rough,peak);tx.wrapS=T.ClampToEdgeWrapping;const m=new T.Mesh(new T.PlaneGeometry(W,Hm),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:false}));
   const c=TB.clone().addScaledVector(vh,d);c.y=Hm/2-6;m.position.copy(c);m.lookAt(c.clone().sub(vh));m.renderOrder=-1+i*.01-(d/1000);sc.add(m)});
  const cloudT=cvs(256,128,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<26;i++){const px=40+Math.random()*(w-80),py=h*.55+(Math.random()-.5)*h*.35,r=14+Math.random()*30,g=x.createRadialGradient(px,py-r*.2,0,px,py,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.7,'rgba(240,242,246,.6)');g.addColorStop(1,'rgba(220,228,236,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}});
  CLOUDS=[0,1,2,3,4,5].map(i=>{const s=new T.Sprite(new T.SpriteMaterial({map:cloudT,transparent:true,depthWrite:false,fog:false,opacity:.9}));const d=350+i*40,c=TB.clone().addScaledVector(vh,d).addScaledVector(side,(i-2.5)*130);c.y=110+(i%3)*35;s.position.copy(c);s.scale.set(140+i*12,70+i*6,1);s.userData.b=c.clone();sc.add(s);return s})}

 const box=cv.parentNode;const fit=()=>{const w=box.clientWidth||innerWidth,h=box.clientHeight||innerHeight;gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame()};fit();const ro=new ResizeObserver(fit);ro.observe(box);
 let mx=0,my=0;const mm=e=>{mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5)};addEventListener('pointermove',mm,{passive:true});
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let raf=0,t0=performance.now(),last=t0,zS=-10,alive=true;const sec=document.getElementById(o.sec||'s-plan'),LB=o.labels||[],PV=new T.Vector3();
 let lastDraw=0,fr=0;const cap=LITE?1000/30:1000/60-2;
 const loop=now=>{if(!alive)return;raf=requestAnimationFrame(loop);const vis=sec&&sec.classList.contains('live')&&!document.hidden;if(!vis){last=now;return}if(now-lastDraw<cap)return;lastDraw=now;fr++;
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
  if(!red){if(ISOM){zS-=dt*3.2;if(zS<-240)zS=48}else{zS-=dt*2.2;if(zS<-330){zS=-10;cv.classList.remove('in');void cv.offsetWidth;cv.classList.add('in')}}}
  const sx=cx(zS),ang=Math.atan2(cx(zS-4)-cx(zS+4),-8);ship.position.set(sx,-.55+Math.sin(t*1.3)*.18,zS);ship.rotation.set(Math.sin(t*1.1)*.025,ang+Math.PI,Math.sin(t*.9)*.04);
  oars.forEach(o=>{const a=Math.sin(t*2.2);o.rotation.y=o.userData.side*a*.35;o.rotation.z=o.userData.side*(Math.max(0,Math.cos(t*2.2))*.16)});
  const sl=ship.userData.sail.geometry.attributes.position;for(let i=0;i<sl.count;i++){const x=sl.getX(i)/5.2,y=sl.getY(i)/3.8;sl.setZ(i,-1.75*(1-x*x)*(1-.3*y*y)-.25*(1-x*x)*Math.max(0,-y)-.14*Math.sin(t*1.7+x*2.4+y*1.3)*(1-x*x)*(1-.4*y))}sl.needsUpdate=true;ship.userData.sail.geometry.computeVertexNormals();
  {ship.updateMatrixWorld(true);const UPV=new T.Vector3(0,1,0),tv=new T.Vector3(),sv=new T.Vector3();crew.forEach(c=>{const u=c.userData;c.rotation.x=-Math.sin(t*2.2)*.32;c.updateMatrixWorld(true);const o=oars[u.oi];if(!o||!o.userData.hp)return;o.userData.hp.getWorldPosition(tv);c.worldToLocal(tv);u.arms.forEach(([a,h,sx])=>{sv.set(tv.x,tv.y,tv.z+sx*.1);const d=sv.clone().sub(a.position),len=Math.min(.95,Math.max(.35,d.length()));a.quaternion.setFromUnitVectors(UPV,d.normalize());a.scale.set(1,len,1);h.position.copy(a.position).addScaledVector(d,len)})})}
  if(water.material.uniforms&&water.material.uniforms.time)water.material.uniforms.time.value=t*.6;
  else if(wg){const wp=wg.attributes.position;for(let i=0;i<wp.count;i++){const x=wbase[i*3],z=wbase[i*3+2];wp.setY(i,.28*Math.sin(x*.09+t*1.1)+.22*Math.sin(z*.13-t*1.4))}wp.needsUpdate=true;wg.computeVertexNormals()}
  const sp2=sgeo.attributes.position;for(let i=0;i<SN;i++){let y=sp2.getY(i)-dt*(1.4+(i%5)*.3);if(y<0)y+=60;sp2.setY(i,y);sp2.setX(i,sp2.getX(i)+Math.sin(t+i)*.01)}sp2.needsUpdate=true;snow.position.set(ship.position.x,0,ship.position.z-30);
  fires.forEach(f=>{if(f.userData.fl!=null){const k=1+Math.sin(t*9+f.userData.fl*1.7)*.12+Math.sin(t*13+f.userData.fl)*.08;if(f.isSprite)f.material.opacity=.7+(k-1)*2;else f.scale.set(1,k,1)}else if(f.userData.pf){f.intensity=2.6+Math.sin(t*11)*.5+Math.sin(t*7.3)*.4}else if(f.userData.sw!=null){const p=f.geometry.attributes.position,b=f.userData.b;for(let i=0;i<p.count;i++){const x=b[i*3]+.9;p.setZ(i,Math.sin(t*2.4+x*2.2+f.userData.sw)*.18*x)}p.needsUpdate=true;f.geometry.computeVertexNormals()}});
  DET.smoke.forEach(s=>{const u=s.userData,life=((t*.12+u.ph)%1),k=u.big?1.6:1;s.position.set(u.src[0]+Math.sin(t*.3+u.ph*9)*1.2*life+life*6,u.src[1]+life*22*k,u.src[2]+life*3);const sz=(1.2+life*7)*k;s.scale.set(sz,sz,1);s.material.opacity=Math.sin(life*Math.PI)*(u.big?.5:.32)});
  DET.birds.forEach(b=>{const u=b.userData,a=t*.18+u.f*2.1,R=50+u.f*18,cxb=ship.position.x+Math.cos(a)*R*.6-20,czb=ship.position.z-60-u.f*30+Math.sin(a)*R*.4,row=u.i%2?1:-1,off=Math.ceil(u.i/2);b.position.set(cxb+row*off*2.2*Math.cos(a+1.57),34+u.f*6+Math.sin(t*.7+u.f)*2-off*.4,czb+row*off*2.2*Math.sin(a+1.57)-off*1.6);b.rotation.y=-a+Math.PI;const fl=Math.sin(t*7+u.ph),p=b.geometry.attributes.position;p.setY(1,.25+fl*.7);p.setY(4,.25+fl*.7);p.needsUpdate=true});
  FX.tick(t,ang);DET.ice.forEach(m=>{m.position.y=.1+Math.sin(t*.8+m.userData.ph)*.06;m.rotation.y+=dt*.01});
  const fw=new T.Vector3(Math.sin(ang),0,Math.cos(ang)),back=fw.clone().multiplyScalar(-1),side=new T.Vector3(Math.cos(ang),0,-Math.sin(ang));
  if(ISOM){CLOUDS.forEach((c,i)=>{c.position.copy(c.userData.b).addScaledVector(RT,Math.sin(t*.02+i)*20)});const dr=red?0:1,off=RT.clone().multiplyScalar((Math.sin(t*.05)*5+mx*26)*dr).addScaledVector(UP,(-my*12+Math.sin(t*.07)*2)*dr);cam.position.lerp(TG.clone().addScaledVector(ISO,CD).add(off),red?1:.05);cam.lookAt(TG)}else{
  const cp=ship.position.clone().add(back.clone().multiplyScalar(30)).add(side.clone().multiplyScalar(20+mx*6));cp.y=8.5+my*-3+Math.sin(t*.4)*.6;cam.position.lerp(cp,red?1:.04);
  const la=ship.position.clone().add(fw.clone().multiplyScalar(16)).add(side.clone().multiplyScalar(13));la.y=4;cam.lookAt(la)}
  sky.position.copy(cam.position);sunS.position.copy(cam.position).add(SUN.clone().multiplyScalar(900));
  if(ISOM){sun.position.copy(TG).add(SUN.clone().multiplyScalar(400));sun.target.position.copy(TG)}else{sun.position.copy(ship.position).add(SUN.clone().multiplyScalar(220));sun.target.position.copy(ship.position).add(fw.clone().multiplyScalar(20))}sun.target.updateMatrixWorld();
  if(LITE)wn.offset.set(t*.004,t*.006);gl.shadowMap.needsUpdate=!LITE||fr%3===1;gl.render(sc,cam);
  if(LB.length){cam.updateMatrixWorld();const W=box.clientWidth,Hh=box.clientHeight;LB.forEach((el,i)=>{const hp=VILH[o.houses[i]];if(!hp||!el)return;PV.copy(hp).project(cam);el.style.transform=`translate(${Math.round((PV.x*.5+.5)*W)}px,${Math.round((-PV.y*.5+.5)*Hh)}px)`})}};
 if(ISOM){zS=red?-80:20;frame();cam.position.copy(TG).addScaledVector(ISO,CD);cam.lookAt(TG)}else cam.position.set(cx(zS)-20,9,zS+30);raf=requestAnimationFrame(loop);requestAnimationFrame(()=>cv.classList.add('in'));
 return {stop(){alive=false;cancelAnimationFrame(raf);ro.disconnect();removeEventListener('pointermove',mm);gl.dispose()}}}
/* v4.89 Indicadores en 3D: una cocina trabajando. Las cifras cuelgan como comandas en el pase, bajo lámparas de calor; atrás la línea con sartenes al fuego, vapor y la pantalla de cocina */
function k3Three(){return loadThree()}
function kitchenStart(o){const sec=document.getElementById(o.sec),cv=document.getElementById('k3d');if(!sec||!cv)return;
 const fail=()=>{sec.classList.add('k3fail')};
 let gl=null;try{const t=document.createElement('canvas');gl=t.getContext('webgl2')||t.getContext('webgl')}catch(e){}if(!gl){fail();return}
 const go=()=>k3Three().then(()=>{try{kitchenInit(cv,sec,o);sec.classList.add('k3on')}catch(e){console.warn('k3',e);fail()}},fail);
 const idle=window.requestIdleCallback||(f=>setTimeout(f,600));idle(go,{timeout:1500})}
/* v4.92 Indicadores: el restaurante como infografía isométrica de estilo vikingo. Bodega, cocina, salón con caja y terraza en plataformas unidas por escaleras; cada cifra real flota sobre la zona donde ocurre */
function kitchenInit(cv,sec,o){const T=THREE;
 const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0x000000,0);
 const S=new T.Scene();let P=S;const C=new T.OrthographicCamera(-10,10,6,-6,.1,200);
 let ENV=null;try{const pm=new T.PMREMGenerator(R),es=new T.Scene();es.add(new T.Mesh(new T.BoxGeometry(40,20,40),new T.MeshBasicMaterial({color:'#3a2c20',side:T.BackSide})));[[0,9,0,'#fff0d6',14],[12,5,8,'#ffd9a0',8],[-12,5,8,'#cfe0ee',7]].forEach(([x,y,z,c,w])=>{const p=new T.Mesh(new T.PlaneGeometry(w,w*.5),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));p.position.set(x,y,z);p.lookAt(0,0,0);es.add(p)});ENV=pm.fromScene(es,.04).texture;pm.dispose()}catch(e){ENV=null}
 const cvt=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(draw)draw(x,w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return{c,x,t}};
 /* papel: fibra y grano que se multiplican sobre cada color, para el look de maqueta de papel */
 const paperT=(()=>{const p=cvt(256,256,(x,w,h)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);for(let i=0;i<3200;i++){const v=200+((Math.sin(i*12.9898)*43758.5453%1+1)%1)*55|0;x.fillStyle=`rgba(${v-40},${v-48},${v-60},.16)`;x.fillRect((i*37)%w,(i*91)%h,1+(i%3),1)}for(let i=0;i<160;i++){x.strokeStyle='rgba(120,100,80,.10)';x.beginPath();const a=(i*1.7)%6.28,cx=(i*53)%w,cy=(i*29)%h;x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*14,cy+Math.sin(a)*14);x.stroke()}}).t;p.wrapS=p.wrapT=T.RepeatWrapping;return p})();
 const M=(c,x)=>{const o=Object.assign({color:c,roughness:.82,metalness:0,envMap:ENV,envMapIntensity:.6},x||{});if(!o.map&&!o.metalness&&!o.transparent)o.map=paperT;return new T.MeshStandardMaterial(o)};
 const hs=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
 const nrm=(w,h,draw,rep,str)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return null}if(!d||!d.data)return null;const o=x.createImageData(w,h),H_=(i,j)=>d.data[(((j+h)%h)*w+((i+w)%w))*4]/255;str=str||2;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(H_(i+1,j)-H_(i-1,j))*str,dy=(H_(i,j+1)-H_(i,j-1))*str,l=Math.hypot(dx,dy,1),k=(j*w+i)*4;o.data[k]=(-dx/l*.5+.5)*255;o.data[k+1]=(-dy/l*.5+.5)*255;o.data[k+2]=(1/l*.5+.5)*255;o.data[k+3]=255}x.putImageData(o,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);return t};
 const blobs=(x,w,h,n,r0,r1,seed)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const cx=hs(i,seed)*w,cy=hs(i,seed+1)*h,r=r0+hs(i,seed+2)*(r1-r0),g=x.createRadialGradient(cx,cy,0,cx,cy,r),v=hs(i,seed+3)<.5?255:0;g.addColorStop(0,`rgba(${v},${v},${v},.5)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}};
 const sh_=m=>{m.castShadow=true;m.receiveShadow=true;P.add(m);return m};
 const box=(w,h,d,m,x,y,z,ry)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);if(ry)b.rotation.y=ry;return sh_(b)};
 const cy=(rt,rb,h,m,x,y,z,seg)=>{const c=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg||20),m);c.position.set(x,y,z);return sh_(c)};
 const sp=(r,m,x,y,z)=>{const c=new T.Mesh(new T.SphereGeometry(r,16,12),m);c.position.set(x,y,z);return sh_(c)};
 const ZN=[];const zone=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);S.add(g);P=g;ZN.push(g);return g};
 /* texturas */
 const mk=(w,h,f,rep)=>{const t=cvt(w,h,f);t.t.wrapS=t.t.wrapT=T.RepeatWrapping;if(rep)t.t.repeat.set(rep[0],rep[1]);return t.t};
 const plankF=(x,w,h)=>{for(let i=0;i<8;i++){const l=34+hs(i,1)*10;x.fillStyle=`hsl(27,40%,${l}%)`;x.fillRect(i*64,0,64,h);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(i*64,0,3,h);for(let k=0;k<40;k++){x.fillStyle=`rgba(${hs(i,k)<.5?'0,0,0':'255,220,170'},.07)`;x.fillRect(i*64+4+hs(k,i)*56,0,1+hs(i,k*3)*2,h)}for(let k=0;k<3;k++){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(i*64,hs(i,k+9)*h,64,2)}}};
 const stoneF=(x,w,h)=>{x.fillStyle='#2e2924';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<6;c++){const ox=(r%2)*42,l=40+hs(r,c)*12;x.fillStyle=`hsl(32,9%,${l}%)`;x.fillRect(c*85+ox+3,r*64+3,79,58);x.fillStyle='rgba(255,255,255,.06)';x.fillRect(c*85+ox+8,r*64+6,60,5)}};
 const tileF=(x,w,h)=>{for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle=(r+c)%2?'#ece6d8':'#d5ccb9';x.fillRect(c*64,r*64,64,64)}x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<=4;i++){x.fillRect(i*64,0,1,h);x.fillRect(0,i*64,w,1)}};
 const pl=(rep,rot)=>{const t=mk(512,512,plankF,rep);if(rot){t.rotation=Math.PI/2}return M('#ffffff',{map:t,bumpMap:t,bumpScale:.035,roughness:.78})};
 const woodD=M('#4a2f1c',{roughness:.8}),wood=M('#8a5a34',{roughness:.75}),woodL=M('#b07a48',{roughness:.7}),steel=M('#cdd1d5',{metalness:.9,roughness:.3,envMapIntensity:1.2}),steelD=M('#7d848b',{metalness:.85,roughness:.4}),black=M('#1f1c1a',{roughness:.6,metalness:.3}),stoneSide=(()=>{const t=mk(256,256,(x,w,h)=>{x.fillStyle='#4e463e';x.fillRect(0,0,w,h);for(let r=0;r<6;r++)for(let c=0;c<5;c++){const ox=(r%2)*26,l=34+hs(r*3,c)*14;x.fillStyle=`hsl(30,8%,${l}%)`;x.fillRect(c*52+ox+2,r*43+2,48,39);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(c*52+ox+4,r*43+4,40,4)}},[3,1]);return M('#ffffff',{map:t,bumpMap:t,bumpScale:.06,roughness:.92})})(),stoneTop=(()=>{const t=mk(512,512,stoneF,[2,2]);return M('#ffffff',{map:t,bumpMap:t,bumpScale:.05,roughness:.85})})();
 const slab=(w,d,top,thick)=>{box(w,thick||.5,d,stoneSide,0,-(thick||.5)/2,0);const f=new T.Mesh(new T.PlaneGeometry(w,d),top);f.rotation.x=-Math.PI/2;f.position.y=.005;f.receiveShadow=true;P.add(f);box(w+.08,.08,.12,woodD,0,.02,d/2);box(.12,.08,d+.08,woodD,w/2,.02,0)};
 const wallB=(w,h,x,z)=>{box(w,h,.22,pl([w/2,1]),x,h/2,z);for(let i=0;i<=Math.round(w/2);i++)box(.24,h+.12,.26,woodD,x-w/2+i*(w/Math.round(w/2)),h/2,z+.02);box(w+.2,.2,.28,woodD,x,h+.02,z+.02)};
 const wallL=(d,h,x,z)=>{box(.22,h,d,pl([d/2,1]),x,h/2,z);for(let i=0;i<=Math.round(d/2);i++)box(.26,h+.12,.24,woodD,x+.02,h/2,z-d/2+i*(d/Math.round(d/2)));box(.28,.2,d+.2,woodD,x+.02,h+.02,z)};
 const shield=(x,y,z,ry,c1,c2)=>{const g=new T.Group();const d=new T.Mesh(new T.CylinderGeometry(.34,.34,.05,28),M(c1,{roughness:.6}));d.rotation.x=Math.PI/2;const h=new T.Mesh(new T.CylinderGeometry(.34,.34,.055,28,1,false,0,Math.PI),M(c2,{roughness:.6}));h.rotation.x=Math.PI/2;const b=new T.Mesh(new T.SphereGeometry(.08,14,10),steel);b.position.z=.04;const r=new T.Mesh(new T.TorusGeometry(.34,.025,8,28),steelD);g.add(d,h,b,r);g.position.set(x,y,z);g.rotation.y=ry;g.traverse(m=>{if(m.isMesh)m.castShadow=true});P.add(g)};
 const plateM=M('#f4f1ea',{roughness:.35});
 const dish=(x,y,z,cols)=>{const g=new T.Group();const p=new T.Mesh(new T.CylinderGeometry(.2,.15,.04,24),plateM);p.castShadow=true;g.add(p);cols.forEach((c,j)=>{const f=new T.Mesh(j?new T.SphereGeometry(.045+j*.014,10,8):new T.CylinderGeometry(.09,.11,.06,16),M(c,{roughness:.7}));f.position.set(j?Math.cos(j*2.1)*.07:0,.05,j?Math.sin(j*2.1)*.07:0);g.add(f)});g.position.set(x,y,z);P.add(g);return g};
 const SKIN=['#e8b894','#d8a07a','#c98d63','#a86f4a','#f0c8a8','#8a5a3a'],HAIR=['#3a2417','#c9a46a','#1d1b19','#7a3b1c','#e0c68a','#9a9a9a'];
 const people=[];
 const person=(shirt,apron,hat,op)=>{op=op||{};const g=new T.Group(),k=people.length,skin=SKIN[(k*5+3)%SKIN.length],hair=op.hair||HAIR[(k*7+1)%HAIR.length];
  const shc=new T.Color(shirt),hh={};shc.getHSL(hh);shc.setHSL(hh.h,Math.min(1,hh.s*1.5+.2),Math.min(.55,Math.max(.28,hh.l)));shirt='#'+shc.getHexString();
  const pants=M(op.pants||['#2a2826','#3b3024','#2c3440','#4a3a2a'][k%4],{roughness:.85}),shirtM=M(shirt,{roughness:.8}),skinM=M(skin,{roughness:.65}),hairM=M(hair,{roughness:.95});
  for(const sx of[-.07,.07]){const l=new T.Mesh(new T.CylinderGeometry(.06,.055,.5,8),pants);l.position.set(sx,.25,0);g.add(l);const b=new T.Mesh(new T.BoxGeometry(.11,.06,.17),M('#2a1c12',{roughness:.7}));b.position.set(sx,.03,.03);g.add(b)}
  const body=new T.Mesh(new T.CylinderGeometry(.17,.14,.56,12),shirtM);body.position.y=.78;g.add(body);
  const belt=new T.Mesh(new T.CylinderGeometry(.145,.145,.05,12),M('#3a2616',{roughness:.6}));belt.position.y=.55;g.add(belt);
  if(apron){const ap=new T.Mesh(new T.CylinderGeometry(.172,.18,.5,12,1,true,-1.05,2.1),M(apron,{roughness:.85,side:T.DoubleSide}));ap.position.y=.7;g.add(ap)}
  const arms=[];for(const sx of[-1,1]){const a=new T.Group();a.position.set(sx*.2,1.0,0);const up=new T.Mesh(new T.CylinderGeometry(.05,.045,.44,8),shirtM);up.position.y=-.21;const hd=new T.Mesh(new T.SphereGeometry(.05,8,6),skinM);hd.position.y=-.45;a.add(up,hd);a.rotation.z=sx*.12;g.add(a);arms.push(a)}
  const neck=new T.Mesh(new T.CylinderGeometry(.05,.06,.08,8),skinM);neck.position.y=1.08;g.add(neck);
  const head=new T.Group();head.position.y=1.22;const hm=new T.Mesh(new T.SphereGeometry(.14,16,12),skinM);head.add(hm);
  for(const sx of[-.05,.05]){const e=new T.Mesh(new T.SphereGeometry(.018,6,5),black);e.position.set(sx,.02,.128);head.add(e)}
  const nose=new T.Mesh(new T.SphereGeometry(.022,6,5),skinM);nose.position.set(0,-.02,.14);head.add(nose);
  if(op.helmet){const hl=new T.Mesh(new T.SphereGeometry(.155,16,10,0,Math.PI*2,0,Math.PI/2),steel);hl.position.y=.02;head.add(hl);const rim=new T.Mesh(new T.TorusGeometry(.152,.018,6,16),M('#8a6a3a',{metalness:.6,roughness:.4}));rim.rotation.x=Math.PI/2;rim.position.y=.02;head.add(rim);
   for(const sx of[-1,1]){const h=new T.Mesh(new T.ConeGeometry(.035,.2,8),M('#efe6d2',{roughness:.5}));h.position.set(sx*.16,.1,0);h.rotation.z=-sx*.9;head.add(h)}}
  else if(hat){const h=new T.Mesh(new T.CylinderGeometry(.13,.11,.2,14),M('#f7f4ee',{roughness:.8}));h.position.y=.17;head.add(h);const pf=new T.Mesh(new T.SphereGeometry(.15,14,8),M('#f7f4ee',{roughness:.8}));pf.scale.y=.45;pf.position.y=.28;head.add(pf)}
  else{const hr=new T.Mesh(new T.SphereGeometry(.148,14,10,0,Math.PI*2,0,Math.PI/2.1),hairM);hr.position.set(0,.015,-.01);hr.rotation.x=-.15;head.add(hr);if(op.braid||k%3===0){const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.3,6),hairM);br.position.set(0,-.12,-.13);br.rotation.x=.25;head.add(br)}}
  if(op.beard||(!hat&&k%4===1)){const bd=new T.Mesh(new T.ConeGeometry(.1,.2,10),M(hair,{roughness:.95}));bd.position.set(0,-.13,.07);bd.rotation.x=Math.PI+.35;head.add(bd)}
  g.add(head);
  if(op.tray){const tr=new T.Group();const t=new T.Mesh(new T.CylinderGeometry(.2,.2,.02,18),steel);tr.add(t);const d=new T.Mesh(new T.CylinderGeometry(.1,.08,.03,14),plateM);d.position.y=.025;tr.add(d);const f=new T.Mesh(new T.SphereGeometry(.05,8,6),M('#c75b39',{roughness:.7}));f.position.y=.06;tr.add(f);tr.position.set(0,-.47,.05);arms[1].add(tr);arms[1].rotation.x=-1.3}
  if(op.mug){const m=new T.Mesh(new T.CylinderGeometry(.045,.04,.1,10),woodD);m.position.set(0,-.48,.03);arms[1].add(m)}
  const olM=kitchenInit.olM||(kitchenInit.olM=new T.MeshBasicMaterial({color:'#2a1c12',side:T.BackSide}));const ol=m=>{const c=new T.Mesh(m.geometry,olM);c.position.copy(m.position);c.rotation.copy(m.rotation);c.scale.copy(m.scale).multiplyScalar(1.2);m.parent.add(c)};
  [body,hm].forEach(ol);arms.forEach(a=>ol(a.children[0]));g.children.filter(c=>c.geometry&&c.geometry.type==='CylinderGeometry'&&c.position.y<.3).forEach(ol);
  const blob=new T.Mesh(kitchenInit.blobG||(kitchenInit.blobG=new T.CircleGeometry(.28,18)),kitchenInit.blobM||(kitchenInit.blobM=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false})));blob.rotation.x=-Math.PI/2;blob.position.y=.012;g.add(blob);
  g.traverse(m=>{if(m.isMesh&&m.material!==olM&&m!==blob)m.castShadow=true});g.scale.setScalar(1.3);P.add(g);g.userData={arms,head,role:op.role||'',ph:k*1.37};people.push(g);return g};
 const lantern=(x,y,z,arr)=>{box(.2,.28,.2,M('#2a2420',{metalness:.4,roughness:.5}),x,y,z);const gl=new T.Mesh(new T.BoxGeometry(.15,.2,.15),new T.MeshBasicMaterial({color:'#ffc06a',toneMapped:false}));gl.position.set(x,y,z);P.add(gl);const l=new T.PointLight('#ffb35c',1.1,4,2);l.position.set(x,y-.2,z);P.add(l);arr.push([l,Math.random()*9])};
 const lanterns=[],jc=['#c9462c','#e6b23a','#6e8f3a','#8a2f1f','#d98b3a','#2f5a2e'];
 /* ===== COCINA (atrás, elevada) ===== */
 const KZ=zone(2.2,1.3,-4.4);
 slab(8,4.2,M('#ffffff',{map:mk(256,256,tileF,[4,2.1]),roughness:.5}),1.8);
 wallB(8,2.4,0,-2.1);
 box(6.4,.9,.8,steelD,-.4,.45,-1.6);box(6.5,.05,.85,steel,-.4,.92,-1.6);box(6.5,.45,1,steelD,-.4,2.05,-1.55);box(6.5,.05,1.05,steel,-.4,1.82,-1.55);
 const fireM=new T.MeshBasicMaterial({color:'#ff8a2a',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}),fireB=new T.MeshBasicMaterial({color:'#4a8dff',transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false});
 const flames=[],fL=[],pans=[];
 [-2.6,-1.2,.2].forEach((x,i)=>{const a=new T.Mesh(new T.ConeGeometry(.16,.2,12,1,true),fireB);a.position.set(x,1.02,-1.6);P.add(a);const b=new T.Mesh(new T.ConeGeometry(.12,.3,10,1,true),fireM);b.position.set(x,1.06,-1.6);P.add(b);flames.push([a,b,i*2.1]);
  const pn=new T.Group();const bd=new T.Mesh(new T.CylinderGeometry(.3,.25,.12,24,1,true),steelD);bd.castShadow=true;const fd=new T.Mesh(new T.CircleGeometry(.27,22),M(['#c0612b','#e2b04a','#8f3b1f'][i],{roughness:.8}));fd.rotation.x=-Math.PI/2;fd.position.y=.02;const bt=new T.Mesh(new T.CircleGeometry(.25,22),black);bt.rotation.x=-Math.PI/2;bt.position.y=-.06;const hd=new T.Mesh(new T.BoxGeometry(.45,.035,.05),black);hd.position.set(.45,.01,0);pn.add(bd,fd,bt,hd);pn.position.set(x,1.17,-1.6);pn.rotation.y=-.5+i*.6;P.add(pn);pans.push([pn,i*1.7]);
  const l=new T.PointLight('#ff8b3d',1,2.2,2);l.position.set(x,1.35,-1.3);P.add(l);fL.push(l)});
 const kd=cvt(512,300);const kds=new T.Mesh(new T.PlaneGeometry(1.4,.82),new T.MeshBasicMaterial({map:kd.t,toneMapped:false}));kds.position.set(2.2,1.55,-1.97);P.add(kds);box(1.5,.92,.04,black,2.2,1.55,-2);
 box(2.2,.05,.26,woodL,1.6,2.35,-1.92);for(let i=0;i<6;i++){const x=.65+i*.36;if(i%3===2)cy(.045,.055,.32,M('#2f5a2e',{roughness:.15}),x,2.54,-1.92);else{cy(.08,.08,.16,M(jc[i%6],{roughness:.6}),x,2.46,-1.92);cy(.085,.085,.03,steel,x,2.555,-1.92)}}
 box(.9,2,.75,steel,3.45,1,-1.55);box(.04,.8,.05,black,3.02,1.25,-1.16);
 box(5,.9,.6,steelD,-.6,.45,1.4);box(5.1,.05,.65,steel,-.6,.92,1.4);
 const passD=[0,1,2].map(i=>dish(-2.2+i*1.5,.97,1.4,[['#a8432a','#e8c25a','#6a8c3b'],['#d9a441','#7a3c22','#f2ede0'],['#c75b39','#4f7a33','#f0d48a']][i]));
 for(let i=0;i<3;i++){const x=-2.2+i*1.5;cy(.008,.008,.8,black,x,2.1,1.4);cy(.1,.2,.16,M('#2e2a27',{metalness:.5,roughness:.4}),x,1.62,1.4);const bl=new T.Mesh(new T.CircleGeometry(.17,20),new T.MeshBasicMaterial({color:'#ffcf8a',toneMapped:false}));bl.rotation.x=Math.PI/2;bl.position.set(x,1.53,1.4);P.add(bl);const l=new T.PointLight('#ffb36b',1.3,2,2);l.position.set(x,1.4,1.4);P.add(l)}
 const cooks=[person('#f2efe8','#e9e5dc',1,{role:'cook'}),person('#f2efe8','#e9e5dc',1,{role:'cook'}),person('#f2efe8','#3a3430',1,{role:'cook',beard:1})];cooks[0].position.set(-2.2,0,-.7);cooks[1].position.set(-.4,0,-.7);cooks[2].position.set(1.6,0,.6);cooks[0].rotation.y=cooks[1].rotation.y=Math.PI;cooks[2].rotation.y=Math.PI/2;
 const st=cvt(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,.65)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const steam=[];for(let i=0;i<15;i++){const s_=new T.Sprite(new T.SpriteMaterial({map:st.t,transparent:true,depthWrite:false,opacity:0}));s_.userData={x:[-2.6,-1.2,.2][i%3],t:Math.random()};P.add(s_);steam.push(s_)}
 /* ===== BODEGA (atrás a la izquierda, elevada) ===== */
 const BZ=zone(-5.2,1.3,-4.4);
 slab(5,4.2,stoneTop,1.8);wallB(5,2.4,0,-2.1);wallL(4.2,2.4,-2.5,0);
 for(let r=0;r<3;r++)box(3,.05,.55,woodL,-.6,.45+r*.72,-1.6);for(const dx of[-2.1,.9])box(.06,2.1,.55,woodD,dx,1.05,-1.6);
 for(let r=0;r<3;r++)for(let k=0;k<6;k++){const x=-1.85+k*.5,y=.62+r*.72,t=(r+k)%3;if(t===0)box(.38,.3,.4,M('#c9a06a',{roughness:.85}),x,y,-1.6);else if(t===1){const s_=sp(.2,M('#d9c79a',{roughness:.95}),x,y-.02,-1.6);s_.scale.set(1,.85,.8)}else cy(.12,.12,.3,M(jc[k%6],{roughness:.5}),x,y,-1.6)}
 for(let k=0;k<3;k++)box(.5,.4,.5,M('#b98a5a',{roughness:.85}),-1.8+k*.15,.2+k*.4,.8+k*.05);
 box(1.3,.06,.65,woodL,1.2,.78,.6);for(const dx of[-.55,.55])box(.06,.76,.55,woodD,1.2+dx,.38,.6);
 const md=cvt(512,300);const mds=new T.Mesh(new T.PlaneGeometry(.8,.5),new T.MeshBasicMaterial({map:md.t,toneMapped:false}));mds.position.set(1.2,1.12,.4);mds.rotation.x=-.15;P.add(mds);box(.86,.55,.04,black,1.2,1.12,.37);
 const worker=person('#5a4a3a','#3a2c22');worker.position.set(1.2,0,1.3);worker.rotation.y=Math.PI;const worker2=person('#7a2e1f','#3a2c22');worker2.position.set(-.8,0,-.6);worker2.rotation.y=Math.PI;
 shield(-2.38,1.7,1.1,Math.PI/2,'#9c2b1f','#e8dcc2');
 lantern(.2,2.1,0,lanterns);
 /* pasillo entre bodega y cocina */
 S.add(P=new T.Group());box(1,1.8,2.2,stoneSide,-2.25,1.3-.9,-4.4);{const f=new T.Mesh(new T.PlaneGeometry(1,2.2),stoneTop);f.rotation.x=-Math.PI/2;f.position.set(-2.25,1.305,-4.4);f.receiveShadow=true;S.add(f)}
 /* ===== SALÓN con caja (al centro, más bajo) ===== */
 const SZ=zone(1.2,.4,1.9);
 slab(11,6.4,pl([5,3]),1);
 const longT=(x,z,len,tb)=>{box(len,.08,.9,woodL,x,.8,z);for(const dx of[-len/2+.25,len/2-.25])for(const dz of[-.3,.3])box(.09,.76,.09,woodD,x+dx,.38,z+dz);for(const dz of[-.75,.75]){box(len,.07,.3,wood,x,.46,z+dz);for(const dx of[-len/2+.25,len/2-.25])box(.07,.43,.07,woodD,x+dx,.22,z+dz)}
  for(let i=0;i<Math.floor(len/1);i++){const px=x-len/2+.55+i*1;dish(px,.86,z-.2,[['#a8432a','#6a8c3b'],['#d9a441','#7a3c22'],['#c75b39','#f0d48a']][i%3]);cy(.06,.055,.15,woodD,px+.28,.92,z+.22,14);tb.push([px,z])}};
 const tables=[];longT(.6,-1.6,4.4,tables);longT(.6,1.1,4.4,tables);
 const roundT=(x,z)=>{cy(.55,.55,.07,woodL,x,.8,z,28);cy(.07,.11,.76,woodD,x,.38,z,12);for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;cy(.18,.16,.06,wood,x+Math.cos(a)*.85,.46,z+Math.sin(a)*.85,16);cy(.035,.035,.43,woodD,x+Math.cos(a)*.85,.22,z+Math.sin(a)*.85,8)}dish(x-.12,.86,z,['#c75b39','#4f7a33']);tables.push([x,z])};
 roundT(4,-1.8);roundT(4.2,.9);roundT(1.6,2.6);
 const guests=[];tables.forEach(([x,z],i)=>{if(i%2)return;const c=['#5a6f8a','#8a4b3a','#6b7b4a','#9a7a52','#7a5a8a'][i%5];const g=person(c,null,0,{mug:1,role:'guest',helmet:i%6===0,beard:i%3===0});g.position.set(x,-.24,z+.75);g.rotation.y=Math.PI;guests.push(g);if(i%4===0){const g2=person(['#c9a46a','#4a6a5a'][i%2],null,0,{mug:1,role:'guest'});g2.position.set(x+.1,-.24,z-.8);guests.push(g2)}});
 /* caja: mesón con POS e impresora de boletas */
 const CXl=-3.9,CZl=1.6;box(2.6,1,.75,wood,CXl,.5,CZl,Math.PI/2);box(.85,.06,2.7,woodD,CXl,1.03,CZl);
 const pos=cvt(256,160,(x,w,h)=>{x.fillStyle='#14110f';x.fillRect(0,0,w,h);x.fillStyle='#e0703f';x.font='700 22px "Space Grotesk",sans-serif';x.fillText('frig',14,32);x.fillStyle='#efe7da';x.font='500 15px "IBM Plex Mono",monospace';['Lomo a lo pobre   8.900','Pisco sour x2     9.800','Kuchen            3.200'].forEach((l,i)=>x.fillText(l,14,62+i*24));x.fillStyle='#7fe0a6';x.font='700 18px "IBM Plex Mono",monospace';x.fillText('Total   21.900',14,146)});
 const scr=new T.Mesh(new T.PlaneGeometry(.56,.36),new T.MeshBasicMaterial({map:pos.t,toneMapped:false}));scr.position.set(CXl+.1,1.4,CZl-.6);scr.rotation.y=Math.PI/2-.35;scr.rotation.x=0;P.add(scr);cy(.03,.05,.28,black,CXl,1.17,CZl-.6);
 box(.3,.2,.34,M('#e9e5dc',{roughness:.5}),CXl,1.16,CZl+.2);const rc=box(.18,.01,.3,M('#fbf8f1',{roughness:.9}),CXl+.12,1.28,CZl+.2);rc.rotation.z=.9;
 box(.7,.55,1,M('#dfeeea',{roughness:.05,transparent:true,opacity:.35,envMapIntensity:1.5}),CXl,1.33,CZl+.85);for(let j=0;j<2;j++)cy(.13,.13,.1,M(['#d9a441','#8a2f1f'][j],{roughness:.6}),CXl,1.11,CZl+.6+j*.4);
 const cashier=person('#1d1b19','#e0703f');cashier.position.set(CXl-.8,0,CZl);cashier.rotation.y=Math.PI/2;
 const cust=person('#4a6a8a','#4a6a8a');cust.position.set(CXl+.8,0,CZl-.2);cust.rotation.y=-Math.PI/2;
 /* postes con escudos y faroles */
 for(const [x,z] of[[-5.3,-2.9],[5.3,-2.9],[-5.3,3],[5.3,3]]){box(.24,2.6,.24,woodD,x,1.3,z);lantern(x+.25*(x<0?1:-1),2.2,z,lanterns)}
 shield(-5.16,1.6,-2.9,Math.PI/2,'#1f4d6b','#d9b45a');shield(5.3,1.6,-2.76,0,'#e0703f','#2a2622');
 lantern(.6,2.6,-.25,lanterns);lantern(4.1,2.6,-.4,lanterns);
 const sg=cvt(512,160,(x,w,h)=>{x.fillStyle='#3b2516';x.fillRect(0,0,w,h);x.strokeStyle='#c9a46a';x.lineWidth=6;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#e8c98a';x.font='700 84px "Space Grotesk",sans-serif';x.textAlign='center';x.fillText('Frig',w/2,108)});
 box(.12,.62,1.9,woodD,-5.3,2.3,0);const sign=new T.Mesh(new T.PlaneGeometry(1.8,.56),M('#ffffff',{map:sg.t,roughness:.7}));sign.position.set(-5.23,2.3,0);sign.rotation.y=-Math.PI/2;P.add(sign);const sign2=sign.clone();sign2.position.x=-5.37;sign2.rotation.y=Math.PI/2;P.add(sign2);
 /* escaleras salón → cocina */
 S.add(P=new T.Group());
 const stepM=M('#6b6158',{roughness:.9});for(let i=0;i<5;i++)box(1.5,.4+(i+1)*.18+.5,.3,stepM,2.4,(.4+(i+1)*.18-.5)/2,-1.2-i*.3);
 /* ===== TERRAZA (adelante a la izquierda, al nivel del suelo) ===== */
 const TZ=zone(-7.6,0,3.2);
 slab(4.6,4.8,pl([2,2.4]),.5);
 for(let i=0;i<9;i++)box(.07,.6,.07,woodD,-2.25+i*.56,.3,2.35);box(4.6,.06,.08,woodD,0,.62,2.35);for(let i=0;i<9;i++)box(.07,.6,.07,woodD,-2.25,.3,-2.3+i*.58);box(.08,.06,4.7,woodD,-2.25,.62,0);
 const umb=(x,z,c)=>{cy(.03,.03,2.1,woodD,x,1.05,z,8);const top=new T.Mesh(new T.ConeGeometry(1,.45,10,1,true),M(c,{roughness:.85,side:T.DoubleSide}));top.position.set(x,2.15,z);sh_(top);cy(.45,.45,.06,woodL,x,.72,z,24);cy(.05,.08,.7,woodD,x,.35,z,10);for(let k=0;k<3;k++){const a=k*2.1+.3;cy(.16,.15,.06,wood,x+Math.cos(a)*.7,.42,z+Math.sin(a)*.7,14)}dish(x,.78,z,['#d9a441','#6a8c3b'])};
 umb(-.8,-1,'#9c2b1f');umb(1,.9,'#e8dcc2');
 const tg=[person('#6b7b4a',null,0,{mug:1,role:'guest'}),person('#9a7a52',null,0,{mug:1,role:'guest',braid:1}),person('#8a4b3a',null,0,{mug:1,role:'guest',beard:1})];tg[0].position.set(-.8,-.24,-.3);tg[0].rotation.y=Math.PI;tg[1].position.set(1,-.24,1.6);tg[1].rotation.y=Math.PI;tg[2].position.set(.3,-.24,.9);tg[2].rotation.y=Math.PI/2;guests.push(...tg);
 /* escalera terraza → salón */
 S.add(P=new T.Group());
 for(let i=0;i<2;i++)box(.3,.2,1.6,M('#6b6158',{roughness:.9}),-5.05+i*.3,.1+i*.2,3.4);
 /* ===== el entorno: terreno, caminos, bosque, fiordo con muelle y drakkar, patio con fogata, barra de hidromiel ===== */
 S.add(P=new T.Group());
 const noiseTex=(base,spots,rep,bump)=>mk(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const c=spots[i%spots.length];x.fillStyle=c;const r=.6+hs(i,3)*1.8;x.fillRect(hs(i,1)*w,hs(i,2)*h,r,r*(1+hs(i,5)*3))}},rep);
 const grassT=noiseTex('#5f7a33',['#4f6a2a','#6f8c3c','#48612a','#86a048','#6a5a30','#3f5624'],[30,30]);const grassN=nrm(256,256,(x,w,h)=>blobs(x,w,h,260,2,9,41),[30,30],3);
 const ground=new T.Mesh(new T.PlaneGeometry(140,70),M('#ffffff',{map:grassT,normalMap:grassN||undefined,normalScale:new T.Vector2(.9,.9),roughness:.95,envMapIntensity:.25}));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.5,7.6-35);ground.receiveShadow=true;S.add(ground);
 const dirtT=noiseTex('#a08560',['#8c7350','#b59a72','#7a6446','#c2a984'],[2,8]);const dirtM=M('#ffffff',{map:dirtT,bumpMap:dirtT,bumpScale:.04,roughness:.95});
 const path=(x,z,w,d,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),dirtM);m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.position.set(x,-.49,z);m.receiveShadow=true;S.add(m)};
 path(-10.4,1.2,1.6,9);path(9.4,-.4,1.6,7);path(-7.6,7.4,1.4,3.6);path(0,6.2,16,1.4);
 /* fiordo al frente */
 const wg=new T.PlaneGeometry(90,30,60,20);wg.rotateX(-Math.PI/2);const wp=wg.attributes.position,w0=Float32Array.from(wp.array);
 const waterN=nrm(256,256,(x,w,h)=>{blobs(x,w,h,340,3,14,77)},[9,3],4.5);const water=new T.Mesh(wg,new T.MeshStandardMaterial({color:'#0e3a48',roughness:.22,metalness:0,envMap:ENV,envMapIntensity:.55,normalMap:waterN||undefined,normalScale:new T.Vector2(1.1,1.1)}));kitchenInit.waterN=waterN;water.position.set(0,-.58,22.6);water.receiveShadow=true;S.add(water);
 const shore=new T.Mesh(new T.PlaneGeometry(90,1.6),M('#c9b48a',{roughness:.95,map:noiseTex('#c9b48a',['#b8a276','#d8c49a','#a8925f'],[40,1])}));shore.rotation.x=-Math.PI/2;shore.position.set(0,-.495,7.8);S.add(shore);
 const foamT=mk(512,64,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<500;i++){const cx=hs(i,91)*w,cy=h*.35+hs(i,92)*h*.5,r=2+hs(i,93)*7;x.fillStyle=`rgba(255,255,255,${.25+hs(i,94)*.5})`;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}},[12,1]);
 const foam=new T.Mesh(new T.PlaneGeometry(90,1.3),new T.MeshBasicMaterial({map:foamT,transparent:true,opacity:.95,depthWrite:false}));foam.rotation.x=-Math.PI/2;foam.position.set(0,-.46,8.85);S.add(foam);kitchenInit.foam=foam;
 /* muelle */
 const deckM=pl([1,4]);box(1.6,.12,6,deckM,-4.2,-.32,10.2);for(let i=0;i<6;i++)for(const dx of[-.72,.72])cy(.08,.08,1.2,woodD,-4.2+dx,-.8,7.6+i*1.1,8);
 /* drakkar */
 const ship=new T.Group();
 const hull=new T.Mesh(new T.SphereGeometry(1,32,14,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#5b3a22',{roughness:.75,map:mk(512,512,plankF,[1,6])}));hull.scale.set(4.2,1,1.05);hull.castShadow=true;
 const rim=new T.Mesh(new T.TorusGeometry(1,.06,8,48),woodD);rim.rotation.x=Math.PI/2;rim.scale.set(4.2,1.05,1);
 const prow=new T.Mesh(new T.TorusGeometry(.7,.09,8,20,Math.PI*.9),woodD);prow.position.set(4.1,.55,0);prow.rotation.z=-.3;
 const stern=prow.clone();stern.position.x=-4.1;stern.rotation.z=Math.PI+.3;
 const head=new T.Mesh(new T.ConeGeometry(.16,.4,8),woodD);head.position.set(4.55,1.25,0);head.rotation.z=-1.2;
 const mast=new T.Mesh(new T.CylinderGeometry(.07,.09,3.6,10),woodD);mast.position.y=1.7;
 const sailT=cvt(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#efe6d2':'#9c2b1f';x.fillRect(i*32,0,32,h)}x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<40;i++)x.fillRect(0,hs(i,2)*h,w,1)}).t;
 const sail=new T.Mesh(new T.PlaneGeometry(2.6,2,8,4),M('#ffffff',{map:sailT,roughness:.9,side:T.DoubleSide}));sail.position.set(0,2.2,.05);sail.rotation.y=Math.PI/2;sail.castShadow=true;
 const yard=new T.Mesh(new T.CylinderGeometry(.05,.05,3,8),woodD);yard.position.set(0,3.25,0);yard.rotation.x=Math.PI/2;
 ship.add(hull,rim,prow,stern,head,mast,sail,yard);
 for(let i=0;i<9;i++)for(const sd of[-1,1]){const x=-3+i*.75,zz=sd*Math.sqrt(Math.max(0,1-(x/4.2)**2))*1.05;const sh=new T.Mesh(new T.CylinderGeometry(.22,.22,.04,18),M(['#9c2b1f','#e8dcc2','#1f4d6b','#d9b45a'][(i+(sd>0?1:0))%4],{roughness:.6}));sh.rotation.x=Math.PI/2;sh.position.set(x,.08,zz+sd*.03);ship.add(sh)}
 for(let k=0;k<4;k++){const cr=new T.Mesh(new T.BoxGeometry(.5,.4,.5),M('#c9a06a',{roughness:.85,map:mk(256,256,plankF,[1,1])}));cr.position.set(-2+k*.7,.0+(k%2)*.4,0);cr.castShadow=true;ship.add(cr)}
 ship.position.set(-.4,-.5,9.9);ship.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});S.add(ship);
 for(let k=0;k<5;k++)box(.5,.42,.5,M('#c9a06a',{roughness:.85,map:mk(256,256,plankF,[1,1])}),-4.2+(k%2)*.4-.2,-.05+Math.floor(k/2)*.42,7.8+(k%3)*.3);
 const porter=person('#5a4a3a',null,0,{helmet:1,beard:1});porter.userData.arms.forEach(a=>a.rotation.x=-1.1);porter.position.set(-4.2,-.26,9);const porterBox=box(.4,.32,.4,M('#c9a06a',{roughness:.85}),0,0,0);
 /* patio con fogata a la izquierda */
 const PX=-13.4,PZ0=-.4;const ringM=M('#6f665c',{roughness:.95});for(let k=0;k<12;k++){const a=k/12*Math.PI*2;const r=new T.Mesh(new T.DodecahedronGeometry(.2,0),ringM);r.position.set(PX+Math.cos(a)*.65,-.38,PZ0+Math.sin(a)*.65);r.rotation.set(k,k*2,0);sh_(r)}
 for(let k=0;k<3;k++){const lg=cy(.08,.08,.9,woodD,PX,-.36,PZ0,8);lg.rotation.z=Math.PI/2;lg.rotation.y=k*1.05}
 const pitF=[];for(let k=0;k<3;k++){const f=new T.Mesh(new T.ConeGeometry(.22-k*.04,.7-k*.1,10,1,true),k?fireM:new T.MeshBasicMaterial({color:'#ffcc55',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));f.position.set(PX+(k-1)*.12,-.05,PZ0+(k%2)*.1);S.add(f);pitF.push(f)}
 const pitL=new T.PointLight('#ff8a3a',2.2,7,2);pitL.position.set(PX,.6,PZ0);S.add(pitL);
 for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.5;const b=cy(.18,.18,1.5,M('#7a5233',{roughness:.85}),PX+Math.cos(a)*1.7,-.32,PZ0+Math.sin(a)*1.7,10);b.rotation.z=Math.PI/2;b.rotation.y=-a;const g=person(['#6b7b4a','#8a4b3a','#5a6f8a','#9a7a52'][k],null,0,{mug:1,role:'guest',helmet:k%2===0,beard:1});g.position.set(PX+Math.cos(a)*2,-.75,PZ0+Math.sin(a)*2);g.rotation.y=-a-Math.PI/2;guests.push(g)}
 const fur=new T.Mesh(new T.CircleGeometry(.9,24),M('#cdbb9a',{roughness:1}));fur.rotation.x=-Math.PI/2;fur.scale.set(1.4,1,1);fur.position.set(PX+2.6,-.48,PZ0+2.2);S.add(fur);
 const embG=new T.BufferGeometry(),EN=40,embP=new Float32Array(EN*3),emb=[];for(let i=0;i<EN;i++)emb.push({t:Math.random(),o:Math.random()*6});embG.setAttribute('position',new T.BufferAttribute(embP,3));const embers=new T.Points(embG,new T.PointsMaterial({color:'#ffb055',size:.06,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));S.add(embers);
 /* barra de hidromiel a la derecha */
 const BAR=zone(10.2,.4,-.6);slab(4,6,pl([2,3]),1);wallB(4,2.4,0,-3);
 box(3,1,.7,wood,-.2,.5,-1.2);box(3.1,.06,.8,woodD,-.2,1.03,-1.2);for(let k=0;k<3;k++){cy(.04,.04,.4,steel,-1+k*.8,1.25,-1.4,8);cy(.06,.06,.08,M('#d9b45a',{metalness:.7,roughness:.3}),-1+k*.8,1.46,-1.4,10)}
 const barrelM=M('#7a5233',{roughness:.8,map:mk(256,256,plankF,[2,1])});const barrel=(x,y,z,lay)=>{const b=cy(.32,.32,.8,barrelM,x,y,z,18);if(lay)b.rotation.z=Math.PI/2;for(const d of[-.25,.25]){const r=new T.Mesh(new T.TorusGeometry(.33,.025,6,18),steelD);r.position.copy(b.position);if(lay){r.rotation.y=Math.PI/2;r.position.x+=d}else{r.rotation.x=Math.PI/2;r.position.y+=d}P.add(r)}return b};
 barrel(-1.3,.36,-2.5,1);barrel(-.4,.36,-2.5,1);barrel(.5,.36,-2.5,1);barrel(-.85,.95,-2.5,1);barrel(.05,.95,-2.5,1);barrel(1.5,.4,-2.4);barrel(1.5,.4,1.8);barrel(-1.5,.4,2.4);
 for(let k=0;k<4;k++){cy(.17,.15,.06,wood,-1.2+k*.7,.62,-.5,14);cy(.035,.035,.6,woodD,-1.2+k*.7,.3,-.5,8)}
 const bart=person('#3a2417','#e0703f',0,{role:'cook',beard:1});bart.position.set(-.2,0,-1.95);const dr=[person('#4a6a8a',null,0,{mug:1,role:'guest',helmet:1,beard:1}),person('#9a7a52',null,0,{mug:1,role:'guest',braid:1})];dr[0].position.set(-.8,-.1,-.3);dr[0].rotation.y=Math.PI;dr[1].position.set(.6,-.1,-.3);dr[1].rotation.y=Math.PI;guests.push(...dr);
 for(let k=0;k<3;k++)cy(.06,.055,.15,woodD,-.9+k*.7,1.12,-1.1,12);
 const ban=(x,y,z,ry,c)=>{const t=cvt(128,256,(x2,w,h)=>{x2.fillStyle=c;x2.fillRect(0,0,w,h-30);x2.beginPath();x2.moveTo(0,h-30);x2.lineTo(w/2,h);x2.lineTo(w,h-30);x2.fill();x2.strokeStyle='#e8c98a';x2.lineWidth=6;x2.beginPath();x2.moveTo(w/2,40);x2.lineTo(w/2,180);x2.moveTo(w/2,70);x2.lineTo(w/2+30,40);x2.moveTo(w/2,110);x2.lineTo(w/2-30,80);x2.stroke()}).t;const m=new T.Mesh(new T.PlaneGeometry(.6,1.2),M('#ffffff',{map:t,transparent:true,alphaTest:.5,side:T.DoubleSide,roughness:.9}));m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;P.add(m);return m};
 const banners=[ban(-1,1.9,-2.86,0,'#9c2b1f'),ban(1,1.9,-2.86,0,'#1f4d6b')];
 lantern(-.2,2.2,-.8,lanterns);
 S.add(P=new T.Group());for(let i=0;i<2;i++)box(.3,.2,1.6,M('#6b6158',{roughness:.9}),7.95+i*.3,.1+i*.2-.2,-.4);
 /* bosque de pinos y rocas alrededor */
 const free=(x,z)=>{if(z>5.6)return false;if(x>-16.5&&x<14&&z>-7.6&&z<7.4)return false;if(Math.hypot(x-PX,z-PZ0)<3.4)return false;return true};
 const tp=[];for(let i=0;i<900&&tp.length<150;i++){const x=-40+hs(i,11)*80,z=-30+hs(i,12)*37.5;if(free(x,z))tp.push([x,z,.8+hs(i,13)*.9])}
 const trunkG=new T.CylinderGeometry(.09,.13,.8,7),leafG=new T.ConeGeometry(.78,1.5,9),leafG2=new T.ConeGeometry(.58,1.2,9),leafG3=new T.ConeGeometry(.38,.9,9);
 const trI=new T.InstancedMesh(trunkG,M('#4a2f1c',{roughness:.9}),tp.length),lfI=new T.InstancedMesh(leafG,M('#ffffff',{roughness:.85}),tp.length),lf2=new T.InstancedMesh(leafG2,M('#ffffff',{roughness:.85}),tp.length),lf3=new T.InstancedMesh(leafG3,M('#ffffff',{roughness:.85}),tp.length);const tcol=new T.Color(),TC=[['#24492a','#2f5a31','#3c6b38'],['#2b5530','#386a36','#4a7c3f'],['#1f3f27','#2a5230','#386637'],['#33602f','#437238','#578743']];
 const dm=new T.Object3D();tp.forEach(([x,z,sc],i)=>{dm.position.set(x,-.15*sc,z);dm.scale.setScalar(sc);dm.rotation.y=i;dm.updateMatrix();trI.setMatrixAt(i,dm.matrix);dm.position.set(x,(-.5+1.25)*sc*.9,z);dm.updateMatrix();lfI.setMatrixAt(i,dm.matrix);dm.position.set(x,(-.5+1.95)*sc*.9,z);dm.updateMatrix();lf2.setMatrixAt(i,dm.matrix);dm.position.set(x,(-.5+2.6)*sc*.9,z);dm.updateMatrix();lf3.setMatrixAt(i,dm.matrix);const tc=TC[i%4];lfI.setColorAt(i,tcol.set(tc[0]));lf2.setColorAt(i,tcol.set(tc[1]));lf3.setColorAt(i,tcol.set(tc[2]))});
 [trI,lfI,lf2,lf3].forEach(m=>{m.castShadow=true;m.receiveShadow=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;S.add(m)});
 const rkM=M('#6c645b',{roughness:.95});for(let i=0;i<40;i++){const x=-30+hs(i,21)*60,z=-20+hs(i,22)*28;if(!free(x,z))continue;const r=new T.Mesh(new T.DodecahedronGeometry(.3+hs(i,23)*.5,0),rkM);r.position.set(x,-.4,z);r.rotation.set(i,i*2,i*3);sh_(r)}
 for(let i=0;i<14;i++){const x=-15+i*2.2+hs(i,31),z=7.5+hs(i,32)*.4;const r=new T.Mesh(new T.DodecahedronGeometry(.25+hs(i,33)*.3,0),rkM);r.position.set(x,-.45,z);sh_(r)}
 {const bp=[];for(let i=0;i<1200&&bp.length<220;i++){const x=-36+hs(i,51)*72,z=-26+hs(i,52)*33;if(free(x,z))bp.push([x,z,.25+hs(i,53)*.35,i])}
  const bI=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M('#44602c',{roughness:.9}),bp.length),fI=new T.InstancedMesh(new T.SphereGeometry(.06,6,5),M('#ffffff',{roughness:.6}),bp.length*3);const o3=new T.Object3D(),col=new T.Color(),fc=['#e8d54a','#e0703f','#f3efe6','#c9462c','#b58ad8'];let fi=0;
  bp.forEach(([x,z,r,i],k)=>{o3.position.set(x,-.5+r*.5,z);o3.scale.set(r*1.3,r*.8,r*1.3);o3.rotation.set(0,i,0);o3.updateMatrix();bI.setMatrixAt(k,o3.matrix);bI.setColorAt(k,col.set(['#3f5a28','#4e6b30','#5b7a34','#36502a'][i%4]));for(let j=0;j<3;j++){o3.position.set(x+(hs(i,j+60)-.5)*1.4,-.47,z+(hs(i,j+63)-.5)*1.4);o3.scale.setScalar(1);o3.updateMatrix();fI.setMatrixAt(fi,o3.matrix);fI.setColorAt(fi,col.set(fc[(i+j)%5]));fi++}});
  [bI,fI].forEach(m=>{m.castShadow=true;m.receiveShadow=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;S.add(m)})}
 /* flujo de datos de Frig: pulsos de luz que viajan de la caja a la cocina, de la cocina al salón y de la caja a la bodega */
 {const pg=new T.SphereGeometry(.16,14,12),pm=new T.MeshBasicMaterial({color:'#ffb066',toneMapped:false}),rm=new T.MeshBasicMaterial({color:'#ffb066',transparent:true,opacity:.8,toneMapped:false,depthWrite:false,side:T.DoubleSide});
  const caja=new T.Vector3(-2.6,1.8,3.3),kds=new T.Vector3(4.4,3.0,-6.2),salon=new T.Vector3(1.8,1.4,1.9),bod=new T.Vector3(-4,2.4,-4.2),bar=new T.Vector3(10,1.6,-1.6);
  const arcs=[[caja,kds],[kds,salon],[caja,bod],[caja,bar]].map(([a,b],i)=>{const m=a.clone().add(b).multiplyScalar(.5);m.y+=3.2;const cur=new T.QuadraticBezierCurve3(a,m,b);const line=new T.Mesh(new T.TubeGeometry(cur,48,.04,6,false),new T.MeshBasicMaterial({color:'#ff9a4a',transparent:true,opacity:.5,toneMapped:false,depthWrite:false}));S.add(line);
   const dots=[0,1,2].map(()=>{const d=new T.Mesh(pg,pm);S.add(d);return d});const ring=new T.Mesh(new T.RingGeometry(.25,.36,28),rm.clone());ring.rotation.x=-Math.PI/2;ring.position.copy(b);S.add(ring);return{cur,dots,ring,ph:i*.6,line}});
  kitchenInit.arcs=arcs}
 kitchenInit.env={water,wp,w0,ship,sail,porter,porterBox,pitF,pitL,emb,embP,embG,PX,PZ0,banners};
 /* ===== luces ===== */
 S.add(new T.HemisphereLight('#ffe8c8','#2e3a22',.3));{const fill=new T.DirectionalLight('#9fb8d8',.35);fill.position.set(14,8,-10);S.add(fill)}
 const sun=new T.DirectionalLight('#ffe9c9',2.45);sun.position.set(-10,18,12);sun.target.position.set(-1,0,1);S.add(sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-20;sc.right=20;sc.top=17;sc.bottom=-15;sc.near=1;sc.far=70;sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;S.add(sun);
 /* pantallas */
 const ord=o.orders;let kdi=0;const t0k=performance.now();
 const drawKds=()=>{const x=kd.x,w=512,h=300,now=performance.now();x.fillStyle='#0d1714';x.fillRect(0,0,w,h);x.fillStyle='#e0703f';x.font='700 24px "Space Grotesk",sans-serif';x.textAlign='left';x.fillText('COCINA',18,36);for(let i=0;i<4;i++){const e=ord[(kdi+i)%ord.length],y=54+i*60,s_=Math.floor((now-t0k)/1000+i*47+kdi*13)%600;x.fillStyle=i===0?'#1d3a2f':'#13241f';x.fillRect(12,y,w-24,50);x.textAlign='left';x.fillStyle='#f3efe6';x.font='600 19px "IBM Plex Mono",monospace';x.fillText(e[0],24,y+22);x.fillStyle='#b9cfc4';x.font='400 16px "IBM Plex Mono",monospace';x.fillText(e[1],24,y+42);x.textAlign='right';x.fillStyle=s_>420?'#ff9b62':'#7fe0a6';x.font='700 21px "IBM Plex Mono",monospace';x.fillText(String(Math.floor(s_/60)).padStart(2,'0')+':'+String(s_%60).padStart(2,'0'),w-24,y+32)}kd.t.needsUpdate=true};drawKds();
 const drawMods=g=>{const x=md.x,w=512,h=300;x.fillStyle='#14110f';x.fillRect(0,0,w,h);x.fillStyle='#f0a15f';x.font='700 24px "Space Grotesk",sans-serif';x.textAlign='left';x.fillText('Módulos en uso',20,38);o.mods.slice(0,6).forEach((m,i)=>{const y=62+i*38;x.fillStyle='#efe7da';x.font='500 16px "IBM Plex Mono",monospace';x.fillText(m.label,20,y+14);x.fillStyle='#2b2521';x.fillRect(260,y+2,190,14);x.fillStyle='#e0703f';x.fillRect(260,y+2,190*m.branches/o.branches*g,14);x.textAlign='right';x.fillStyle='#fff';x.font='700 17px "Space Grotesk",sans-serif';x.fillText(String(Math.round(m.branches*g)),w-16,y+15);x.textAlign='left'});md.t.needsUpdate=true};drawMods(0);
 /* garzones: del pase de la cocina, escalera abajo, a las mesas */
 S.add(P=new T.Group());
 const waiters=[person('#1d1b19','#7a2e1f',0,{tray:1,role:'waiter'}),person('#1d1b19','#7a2e1f',0,{tray:1,role:'waiter',braid:1}),person('#2f3b2e','#7a2e1f',0,{tray:1,role:'waiter'})];
 const KP=[2.2-1.2,1.3,-4.4+2.1];
 const routes=[[[KP[0],1.3,KP[2]],[2.4,1.3,-1.85],[2.4,.4,-.4],[1.8,.4,.9],[5.2,.4,1.1]],[[KP[0]-1.4,1.3,KP[2]],[2.4,1.3,-1.85],[2.4,.4,-.4],[0,.4,1.9],[-1.6,.4,2.6]],[[KP[0]+1.2,1.3,KP[2]],[2.4,1.3,-1.85],[2.4,.4,-.4],[4.6,.4,.1],[3.2,.4,4.2]]];
 /* etiquetas: cada cifra real sobre su zona */
 const W_=v=>new T.Vector3(...v);
 const anchors={Venta:W_([1.2-3.9,.4+1.9,1.9+1.2]),Boleta:W_([1.2-3.9,.4+1.5,1.9+2.3]),Cocina:W_([2.2+2.2,1.3+2.4,-4.4-1.9]),Negocios:W_([-7.6,2.6,3.2]),Ritmo:W_([1.8,.4+1.6,1.9-.3]),'Módulos':W_([-5.2+1.2,1.3+1.8,-4.4+.4])};
 const LB=document.createElement('div');LB.className='k3labs';sec.querySelector('.ixb').appendChild(LB);
 const labs=o.cards.map((c,k)=>{const d=document.createElement('div');d.className='k3lab';d.style.setProperty('--k',k);d.innerHTML=`<div><i>${esc(c.tag)}</i><b>0</b><span>${esc(c.l)}</span></div>`;LB.appendChild(d);return{d,b:d.querySelector('b'),c,a:anchors[c.tag]||W_([0,2,0])}});
 const v=new T.Vector3();let W=1,H=1;
 let OX=0,OY=0;const place=()=>{const L=labs.map(l=>{v.copy(l.a).project(C);return{l,x:(v.x+1)/2*W+OX,y:(1-v.y)/2*H+OY,w:l.d.offsetWidth||150,h:(l.d.offsetHeight||60)+12}});
  for(let it=0;it<30;it++){let mv=false;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],ox=(a.w+b.w)/2+8-Math.abs(a.x-b.x),oy=(a.h+b.h)/2-Math.abs((a.y-a.h/2)-(b.y-b.h/2));if(ox>0&&oy>0){mv=true;if(ox<oy*1.2){const d=ox/2*(a.x<b.x?-1:1);a.x+=d;b.x-=d}else{const d=oy/2*(a.y<b.y?-1:1);a.y+=d;b.y-=d}}}if(!mv)break}
  L.forEach(o=>{o.l.d.style.left=o.x.toFixed(1)+'px';o.l.d.style.top=o.y.toFixed(1)+'px'})};
 const layout=()=>{W=Math.max(1,cv.clientWidth||cv.getBoundingClientRect().width);H=Math.max(1,cv.clientHeight||cv.getBoundingClientRect().height);R.setSize(W,H,false);const bg=cv.parentNode||{};OX=bg.offsetLeft||0;OY=bg.offsetTop||0;const ixb=sec.querySelector('.ixb'),VW=(ixb&&ixb.clientWidth)||W,VH=(ixb&&ixb.clientHeight)||H;
  C.position.set(30,26,30);C.up.set(0,1,0);C.lookAt(0,0,0);C.updateMatrixWorld();
  const inv=C.matrixWorldInverse,pts=[];for(const x of[-10.5,12.8])for(const y of[-.6,3.4])for(const z of[-7,8])pts.push(new T.Vector3(x,y,z).applyMatrix4(inv));
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)});
  const hd=sec.querySelector('.ixhd'),hb=hd?(hd.offsetTop+hd.offsetHeight||hd.getBoundingClientRect().bottom):VH*.3,narrow=VW<760;
  const top=Math.min(VH*.5,hb+(narrow?30:16))-OY,bot=VH+(narrow?0:10)-OY,lft=(narrow?-VW*.1:VW*.0)-OX,rgt=(narrow?VW*1.1:VW)-OX;
  const s=Math.min((rgt-lft)/(x1-x0),(bot-top)/(y1-y0)*1.18);const cxv=(x0+x1)/2,cyv=(y0+y1)/2,ccx=(lft+rgt)/2,ccy=(top+bot)/2;
  C.left=cxv-ccx/s;C.right=C.left+W/s;C.top=cyv+ccy/s;C.bottom=C.top-H/s;C.updateProjectionMatrix();C.updateMatrixWorld();place();sec.classList.toggle('k3nar',narrow)};
 const along=(pts,u)=>{const n=pts.length-1,sg_=Math.min(n-1,Math.floor(u*n)),f=u*n-sg_,a=pts[sg_],b=pts[sg_+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,Math.atan2(b[0]-a[0],b[2]-a[2])]};
 const t0=performance.now();let last=0,kdT=0;const reduce_=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 let built=false,tv=0;const frame=t=>{requestAnimationFrame(frame);if(!sec.classList.contains('live')||document.hidden)return;if(!tv)tv=t;let s=(t-tv)/1000;const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!built&&kitchenInit.build)built=kitchenInit.build(s);
  const cp=Math.min(1,Math.max(0,(s-2.6)/1.6)),e=1-Math.pow(1-cp,3);
  if(cp<1||!frame.done){labs.forEach(l=>{const n=l.c.n*e;l.b.textContent=l.c.d?n.toFixed(1).replace('.',','):fmt(n)});drawMods(e);if(cp>=1)frame.done=true}
  if(!reduce_){flames.forEach(([a,b,p],i)=>{const f=.85+Math.sin(s*23+p)*.09+Math.sin(s*37+p*2)*.06;a.scale.set(1,f,1);b.scale.set(1,f*1.1,1);fL[i].intensity=1+Math.sin(s*19+p)*.3});
   pans.forEach(([pn,p])=>{const q=(s*.4+p)%5;pn.position.y=1.17+(q<.5?Math.sin(q/.5*Math.PI)*.06:0);pn.rotation.z=q<.5?Math.sin(q/.5*Math.PI)*.2:0});
   steam.forEach(sp_=>{const u=sp_.userData;u.t+=dt*.3;if(u.t>1)u.t=0;const k=u.t;sp_.position.set(u.x+Math.sin(k*5+u.x)*.1,1.3+k*1.1,-1.5);const z=.22+k*.6;sp_.scale.set(z,z,1);sp_.material.opacity=Math.sin(k*Math.PI)*.5});
   cooks.forEach((c,i)=>{c.position.y=Math.abs(Math.sin(s*3+i))*.02;c.rotation.z=Math.sin(s*2+i)*.03});
   waiters.forEach((w,i)=>{const per=10+i*1.9,u=((s+i*3.3)/per)%1,uu=u<.5?u*2:2-u*2,[x,y,z,a]=along(routes[i],Math.min(.999,uu));w.position.set(x,y+Math.abs(Math.sin(s*8+i))*.03,z);w.rotation.y=u<.5?a:a+Math.PI});
   const S0=s;{s=Math.floor(S0*12)/12}
   people.forEach(p=>{const u=p.userData,ph=u.ph,A=u.arms;u.head.rotation.y=Math.sin(s*.7+ph)*.35;
    if(u.role==='guest'){const c=(s*.35+ph)%6;const up=c<1.2?Math.sin(c/1.2*Math.PI):0;A[1].rotation.x=-.4-up*2.2;A[0].rotation.x=-.5;p.rotation.z=Math.sin(s*1.3+ph)*.02;u.head.rotation.x=-up*.2}
    else if(u.role==='cook'){A[1].rotation.x=-.9+Math.sin(s*5+ph)*.35;A[0].rotation.x=-.7+Math.sin(s*3+ph)*.15}
    else if(u.role==='waiter'){A[0].rotation.x=Math.sin(s*8+ph)*.5}});
   lanterns.forEach(([l,p])=>{l.intensity=1.05+Math.sin(s*9+p)*.06+Math.sin(s*23+p)*.04});
   passD.forEach((d,i)=>{const q=((s/6+i/3)%1);d.visible=q<.85});
   (kitchenInit.arcs||[]).forEach(a=>{const per=2.6;a.dots.forEach((d,j)=>{const u=((S0+a.ph)/per+j*.12)%1;d.position.copy(a.cur.getPoint(u));d.scale.setScalar(j?.6-j*.15:1)});const q=((S0+a.ph)/per)%1,k=q>.9?(q-.9)*10:0;a.ring.scale.setScalar(.6+k*2.4);a.ring.material.opacity=k?(1-k)*.9:0;a.line.material.opacity=.35+Math.sin(S0*3+a.ph)*.15});
   const E=kitchenInit.env;if(E){const a=E.wp.array,b=E.w0;for(let i=0;i<a.length;i+=3){a[i+1]=b[i+1]+Math.sin(b[i]*.45+S0*1.2)*.06+Math.cos(b[i+2]*.6+S0*.9)*.05}E.wp.needsUpdate=true;
    if(kitchenInit.waterN){kitchenInit.waterN.offset.set(S0*.012,S0*.02)}if(kitchenInit.foam){const f=kitchenInit.foam;f.material.map.offset.x=S0*.01;f.position.z=8.75+Math.sin(S0*.8)*.12;f.material.opacity=.6+Math.sin(S0*.8)*.25}
    E.ship.position.y=-.5+Math.sin(s*.9)*.05;E.ship.rotation.x=Math.sin(s*.7)*.025;E.ship.rotation.z=Math.sin(s*.5)*.015;
    const sp2=E.sail.geometry.attributes.position;if(!E.s0)E.s0=Float32Array.from(sp2.array);for(let i=0;i<sp2.count;i++){const x0=E.s0[i*3],y0=E.s0[i*3+1];sp2.array[i*3+2]=Math.sin(x0*1.4+s*2)*.06*(1-(y0+1)/2)+(1-Math.abs(x0)/1.3)*.18}sp2.needsUpdate=true;
    const q=(s/8)%1,from=[-.4+(-2),-.2,9.9],to=[-4.2,-.26,7.4];const u=q<.5?q*2:2-q*2;E.porter.position.set(from[0]+(to[0]-from[0])*u+0,-.26,from[2]+(to[2]-from[2])*u);E.porter.rotation.y=q<.5?Math.PI:0;E.porterBox.position.set(E.porter.position.x,.75,E.porter.position.z+(q<.5?-.25:.25));E.porterBox.visible=q<.5;
    E.pitF.forEach((f,i)=>{f.scale.set(1,.85+Math.sin(s*17+i*2)*.18,1);f.rotation.y=s*2+i});E.pitL.intensity=2+Math.sin(s*13)*.4+Math.sin(s*29)*.25;
    for(let i=0;i<E.emb.length;i++){const d=E.emb[i];d.t+=dt*.4;if(d.t>1){d.t=0;d.o=Math.random()*6}E.embP[i*3]=E.PX+Math.sin(d.o+d.t*6)*.3*d.t;E.embP[i*3+1]=-.2+d.t*2.4;E.embP[i*3+2]=E.PZ0+Math.cos(d.o+d.t*5)*.3*d.t}E.embG.attributes.position.needsUpdate=true;
    E.banners.forEach((b,i)=>{b.rotation.x=Math.sin(s*1.6+i)*.05})}}
  if(t-kdT>1000){kdT=t;if(Math.floor(s)%4===0)kdi++;drawKds()}
  R.render(S,C)};
 /* armado por partes: el terreno y el bosque crecen, las plataformas caen en orden, después muebles, gente y cifras */
 const BUILD=[];const zOrder=[ZN[3],ZN[2],ZN[1],ZN[0],ZN[4]].filter(Boolean);
 zOrder.forEach((g,i)=>BUILD.push({o:g,d:.5+i*.28,k:'drop',y:g.position.y}));
 S.children.forEach(o=>{if(o.isInstancedMesh)BUILD.push({o,d:.15,k:'grow'});else if(o.isGroup&&!ZN.includes(o)&&!people.includes(o))BUILD.push({o,d:1.9,k:'drop',y:o.position.y})});
 people.forEach((p,i)=>BUILD.push({o:p,d:2.1+(i%12)*.06,k:'pop',s0:p.scale.x}));
 const backE=x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
 const doBuild=s=>{let all=true;BUILD.forEach(b=>{const p=Math.min(1,Math.max(0,(s-b.d)/.75));if(p<1)all=false;const o=b.o;if(b.k==='drop'){o.visible=p>0;const e=p<1?backE(p):1;o.position.y=b.y+(1-e)*4;const sc=.9+.1*Math.min(1,e);o.scale.set(sc,sc,sc)}else if(b.k==='grow'){const e=p<1?backE(p):1;o.scale.y=Math.max(.001,e);o.visible=p>0}else{const e=p<1?backE(p):1;o.scale.setScalar(Math.max(.001,b.s0*e));o.visible=p>0}});return all};
 kitchenInit.build=reduce_?null:doBuild;
 layout();const ro=window.ResizeObserver?new ResizeObserver(()=>layout()):null;if(ro)ro.observe(cv);window.addEventListener('resize',layout);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{frame.done=false;drawKds();layout()});
 requestAnimationFrame(frame)}

function drawFood(swap){
 theme();hero();dish(swap);card(true);plan();if(sec!==0||!tkMax)requestAnimationFrame(()=>fit(true));
 for(const b of $('#foods').children)b.setAttribute('aria-pressed',String(b.dataset.food===food));
}
function setFood(k,user){
 if(!F[k]||k===food)return;
 food=k;tk++;if(user){picked=true;try{localStorage.setItem('frig-food',k)}catch(e){}}
 drawFood(true);
}
/* escenas con zoom */

/* v3.33 el local del recorrido: el mismo cuarto del inicio, con todos los equipos; los apagados quedan en gris */
/* el producto de ejemplo recorre el local: miniatura y un globo por equipo que dice qué le pasa */
function prodMini(k){const sT=TZ,sP=PI_;PI_=0;let a='';try{a=A[food](0)}catch(e){a=''}TZ=sT;PI_=sP;return `<g transform="scale(${k})">${a}</g>`}
function rbubs(on,col){const d=F[food],kd=KIND(d.t),pay=d.pay.toLowerCase();
 const L=[[d.n,d.tot],[d.t,{mesa:'Cuenta abierta',delivery:'Con dirección',numero:'Nº '+tk,barra:'Cuenta abierta',caja:'Lector de código'}[kd]],[d.pr,'Prepara '+d.el],['Cobro '+pay,d.tot],['Boleta electrónica','Aceptada por el SII'],['Descuenta insumos',d.ing.join(' · ')],['Ventas del día','+1 '+d.n.toLowerCase()]];
 const pm=prodMini(.06);
 const ic=i=>i===3?`<circle r="3.4" fill="#e3a92a" stroke="#a87a14" stroke-width=".5"/><text y="1.3" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="3.8" font-weight="700" fill="#fff">$</text>`
  :i===4?`<rect x="-2.5" y="-3.4" width="5" height="6.8" rx=".5" fill="#fff" stroke="${col}" stroke-width=".5"/><path d="M-1.4-1.6h2.8M-1.4 0h2.8M-1.4 1.6h1.8" stroke="${col}" stroke-width=".45"/>`
  :i===6?`<g fill="${col}"><rect x="-3" y="0" width="1.6" height="3"/><rect x="-.8" y="-1.6" width="1.6" height="4.6"/><rect x="1.4" y="-3.4" width="1.6" height="6.4"/></g>`
  :`<circle r="4.6" fill="#f4efe5"/><g clip-path="url(#rbc)"><g transform="translate(0 2.4)">${pm}</g></g>`;
 return `<g class="rbubs"><clipPath id="rbc"><circle r="4.6"/></clipPath>`+on.map(i=>{const [x,y,z]=RSLOT[i],[ax,ay]=P(x,y,z),[a,b]=L[i],w=Math.round(Math.max(a.length*2.2,b.length*1.85)+18),h=12,x0=-w/2;
  return `<g class="rbub" data-m="${i}" transform="translate(${f1(ax)} ${f1(ay+5)})"><g class="rbi"><path d="M-2.4 3.2L0 0L2.4 3.2Z" fill="#fffdf8" stroke="${col}" stroke-width=".6"/><rect x="${x0}" y="3" width="${w}" height="${h}" rx="2.6" fill="#fffdf8" stroke="${col}" stroke-width=".6"/><path d="M-2 3.4h4" stroke="#fffdf8" stroke-width="1"/><g transform="translate(${f1(x0+6.5)} 9)">${ic(i)}</g><text x="${f1(x0+13)}" y="8.2" font-family="IBM Plex Mono,monospace" font-size="3.6" font-weight="700" fill="#1b1e19">${esc(a)}</text><text x="${f1(x0+13)}" y="12.6" font-family="IBM Plex Mono,monospace" font-size="3" fill="#5c6157">${esc(b)}</text></g></g>`}).join('')+`</g>`}
/* v3.48 el producto vive en el local: viaja de equipo en equipo y cada equipo muestra lo que le hace, en isométrico */
function rfx(on,col){const d=F[food],kd=KIND(d.t),M='font-family="IBM Plex Mono,monospace"',hot=d.hot;
 const pill=(x,y,t,c,dl)=>{const w=Math.round(String(t).length*1.4+5.5);return `<g class="rfa rpl" style="--d:${dl||'.35s'}"><path d="M0 0L${f1(x)} ${f1(y)}" stroke="${c}" stroke-width=".6" stroke-dasharray="1.2 1.2" opacity=".7"/><g transform="translate(${f1(x)} ${f1(y)})"><rect x="${x<0?-w:0}" y="-2.8" width="${w}" height="5.6" rx="2.8" fill="${c}"/><text x="${f1(x<0?-w/2:w/2)}" y=".85" text-anchor="middle" ${M} font-size="2.4" font-weight="700" fill="#fff">${esc(String(t))}</text></g></g>`};
 const cube=(cx,cy,a,c)=>{const h=a*.58;return `<path d="M${f1(cx)} ${f1(cy-h)}l${f1(a)} ${f1(-h)}l${f1(-a)} ${f1(-h)}l${f1(-a)} ${f1(h)}z" fill="${sh(c,1.35)}"/><path d="M${f1(cx)} ${f1(cy-h)}l${f1(-a)} ${f1(-h)}v${f1(a)}l${f1(a)} ${f1(h)}z" fill="${sh(c,.95)}"/><path d="M${f1(cx)} ${f1(cy-h)}l${f1(a)} ${f1(-h)}v${f1(a)}l${f1(-a)} ${f1(h)}z" fill="${sh(c,.7)}"/>`};
 const ring=(r,dl)=>`<ellipse class="rfr" style="--d:${dl}" cx="0" cy="0" rx="${r}" ry="${f1(r*.58)}" fill="none" stroke="${col}" stroke-width=".9"/>`;
 const big=kd==='numero'?'Nº '+tk:d.t,G='#2e8b57';
 const S=[
  ring(5,'0s')+ring(5,'.5s')+pill(26,-10,'1 × '+d.n,col),
  ring(7,'0s'),
  (hot?`<g class="rfa rsteam" style="--d:.1s" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".9"><path d="M-5-8q-3-4 0-8t0-8"/><path d="M0-10q-3-4 0-8t0-8"/><path d="M5-8q-3-4 0-8t0-8"/></g>`:`<g class="rfa rchill" style="--d:.1s" fill="#9fd6ee"><path d="M-7-14l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z"/><path d="M7-20l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z"/></g>`)+pill(-26,-12,d.pr,hot?'#d9641f':'#3c8fb5'),
  `<g class="rfa rcoin" style="--d:.1s"><ellipse cx="0" cy="-6" rx="4.4" ry="2.5" fill="#a87a14"/><ellipse cx="0" cy="-7.4" rx="4.4" ry="2.5" fill="#e3a92a"/><ellipse cx="0" cy="-8.8" rx="4.4" ry="2.5" fill="#a87a14"/><ellipse cx="0" cy="-10.2" rx="4.4" ry="2.5" fill="#f0c04a"/></g>`+pill(26,-12,d.tot+' ✓',G),
  `<g class="rfa rslip" style="--d:.1s"><path d="M-4-6l8-4.6v-12l-8 4.6z" fill="#fffdf8" stroke="#1b1e19" stroke-opacity=".25" stroke-width=".4"/><path d="M-2.6-10.6l5-2.9M-2.6-13l5-2.9M-2.6-15.4l3.4-2" stroke="#8a8f86" stroke-width=".45"/></g>`+pill(26,-14,'Boleta · SII ✓',G),
  `<g class="rfa rbox" style="--d:.1s">${cube(-8,-8,3.4,'#c9a36b')}${cube(0,-13,3.4,'#b98d55')}${cube(8,-8,3.4,'#d8b37c')}</g>`+pill(-26,-14,'−1 '+d.ing[0].toLowerCase(),col),
  `<g class="rfa rbars" style="--d:.1s">${[[-7,5],[-2.3,8],[2.3,6.5],[7,11]].map(([x,h],j)=>`<rect class="rbar" style="--d:${(.15+j*.08).toFixed(2)}s" x="${x-1.6}" y="${-8-h}" width="3.2" height="${h}" rx=".6" fill="${j===3?col:'#cfc7b6'}"/>`).join('')}</g>`+pill(26,-14,'+1 venta del día',col)
 ];
 return `<g class="rfxs">`+[0,1,2,3,4,5,6].map(i=>{const [x,y,z]=PSLOT[i],[ax,ay]=P(x,y,z+7);return `<g class="rfx${on.includes(i)?'':' off'}" data-m="${i}" transform="translate(${f1(ax)} ${f1(ay)})">${S[i]}</g>`}).join('')+`</g>`}
function rtokPos(q){q=cl(q,0,6);const i0=Math.floor(q),i1=Math.min(6,i0+1),t=ez(cl((q-i0-.15)/.7)),a=stn(i0),b=stn(i1);return [lp(a[0],b[0],t),lp(a[1],b[1],t)-34-14*Math.sin(Math.PI*t)]}
function rtokState(q){q=cl(q,0,6);const i0=Math.floor(q),i1=Math.min(6,i0+1),t=ez(cl((q-i0-.15)/.7)),a=stn(i0),b=stn(i1);return {s:t<.5?i0:i1,mv:Math.sin(Math.PI*t),dir:Math.sign(b[0]-a[0])||1}}
/* el producto cambia según la etapa: pedido (fantasma), con su etiqueta, se cocina (toma color), pagado, con boleta, descuenta insumos, se vuelve dato */
function rtokArt(col){const d=F[food],kd=KIND(d.t),hot=d.hot,pm=prodMini(.22),big=kd==='numero'?'Nº '+tk:d.t,M='font-family="IBM Plex Mono,monospace"',w=Math.round(big.length*2+8);
 return `<g class="rtfx rtfx0"><ellipse cx="0" cy="8" rx="17" ry="8" fill="none" stroke="${col}" stroke-width="1" stroke-dasharray="2.4 2"/></g>`
 +`<g class="rtp rtgray" filter="url(#rtgf)" opacity=".6"><g transform="translate(0 8)">${pm}</g></g><g class="rtp rtcol"><g transform="translate(0 8)">${pm}</g></g>`
 +`<g class="rtfx rtfx2">${hot?`<g stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" class="rtst"><path d="M-5-14q-3-4 0-8t0-8"/><path d="M1-16q-3-4 0-8t0-8"/><path d="M7-14q-3-4 0-8t0-8"/></g><ellipse cx="0" cy="4" rx="18" ry="9" fill="#ff8a3d" opacity=".22"/>`:`<g fill="#9fd6ee" class="rtst"><path d="M-12-12l1.3 2.8 2.8 1.3-2.8 1.3-1.3 2.8-1.3-2.8-2.8-1.3 2.8-1.3z"/><path d="M12-18l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></g><ellipse cx="0" cy="4" rx="18" ry="9" fill="#7fc6e4" opacity=".22"/>`}</g>`
 +`<g class="rtfx rtfx1" transform="translate(13 -10)"><path d="M0 0L-5 4" stroke="${col}" stroke-width=".7"/><rect x="0" y="-4" width="${w}" height="8" rx="4" fill="${col}"/><text x="${w/2}" y="1.2" text-anchor="middle" ${M} font-size="3.5" font-weight="700" fill="#fff">${esc(big)}</text></g>`
 +`<g class="rtfx rtfx4" transform="translate(-19 -2)"><path d="M0-9h7v12l-1.2-1-1.2 1-1.1-1-1.2 1-1.1-1-1.2 1z" fill="#fffdf8" stroke="#1b1e19" stroke-opacity=".3" stroke-width=".4"/><path d="M1.4-6h4.2M1.4-3.8h4.2M1.4-1.6h2.6" stroke="#8a8f86" stroke-width=".5"/></g>`
 +`<g class="rtfx rtfx3" transform="translate(-14 -16)"><circle r="4.6" fill="#2e8b57"/><path d="M-2-.2l1.4 1.5 2.8-3" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`
 +`<g class="rtfx rtfx5">${[[-9,'#c9a36b'],[-3,'#5c9a35'],[4,'#e8432c'],[10,'#e3a92a']].map(([x,c],j)=>`<path class="rtbit" style="--d:${(j*.12).toFixed(2)}s" transform="translate(${x} 0)" d="M0-2.4L4 0L0 2.4L-4 0Z" fill="${c}"/>`).join('')}</g>`
 +`<g class="rtfx rtfx6">${[-1,0,1].flatMap(a=>[-1,0,1].map(b=>`<path class="rtpx" style="--d:${((a+b+2)*.07).toFixed(2)}s" transform="translate(${f1((a-b)*6)} ${f1((a+b)*3.4-6)})" d="M0-3.2L5.6 0L0 3.2L-5.6 0Z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width=".6"/>`)).join('')}<g transform="translate(-34 -16)"><rect x="0" y="-5" width="16" height="10" rx="5" fill="${col}"/><text x="8" y="1.6" text-anchor="middle" ${M} font-size="4.8" font-weight="700" fill="#fff">+1</text></g></g>`}
function rroom(){const el=$('#rroom');if(!el)return;
 const bz=gen?'gen':F[food].biz,on=modsOf(bz),col=gen?FRIGC:BIZ[bz].c;
 GRD.clear();PI_=0;TZ=0;
 const rm=roomArt(bz,col,on),tok=prodMini(.075),fw=roomFlow(on,col,tok),bub=rbubs(on,col);
 const devs=[0,1,2,3,4,5,6].map(i=>{const [x,y,z]=RSLOT[i];return {i,...devArt(i,col,bz,[x,y],z)}});
 const zof=(x,y)=>{let b=0,bd=1e9;for(let i=0;i<7;i++){const dd=Math.hypot(RSLOT[i][0]-x,RSLOT[i][1]-y);if(dd<bd){bd=dd;b=i}}return [b,Math.min(.6,bd*.012)]};
 RLK=fw.lk||{};
 const all=[...rm.items.map((t,j)=>{const [z,pd]=zof(t.x,t.y);return {k:t.x+t.y,s:`<g class="hit pz" data-z="${z}" style="--k:${j};--pd:${pd.toFixed(2)}s">${t.s}</g>`}}),...devs.map(d=>({k:d.x+d.y+.5,s:`<g class="rdv pz${on.includes(d.i)?'':' off'}" data-m="${d.i}" data-z="${d.i}">${d.s}</g>`}))].sort((p,q)=>p.k-q.k);
 const spl=[0,1,2,3,4,5,6].map(i=>{const [x,y]=RSLOT[i],a=13,pts=[[x-a,y-a],[x+a,y-a],[x+a,y+a],[x-a,y+a]].map(([u,v])=>P(u,v,.2));return `<path class="rspl${on.includes(i)?'':' off'}" data-z="${i}" d="M${pts.map(([u,v])=>f1(u)+' '+f1(v)).join('L')}Z" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-opacity=".45" stroke-width=".7"/>`}).join('');
 const rings=devs.map(d=>{const [a,c]=P(d.x,d.y,RSLOT[d.i][2]);return `<ellipse class="rring${on.includes(d.i)?'':' off'}" data-m="${d.i}" cx="${f1(a)}" cy="${f1(c)}" rx="13" ry="7.5" fill="none" stroke="${col}" stroke-width="1.3"/>`}).join('');
 const defs=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('');
 el.innerHTML=`<svg class="rrs" viewBox="-235 -232 470 372"><defs>${defs}</defs><g transform="translate(0 -6) scale(${ISC})">${pscene(bz,col,on)}${rfx(on,col)}</g><filter id="rtgf"><feColorMatrix type="saturate" values="0"/></filter><g class="rtrail">${[1,2,3,4,5].map(k=>`<circle r="${f1(3-k*.4)}" fill="${col}" opacity="${(.55-k*.09).toFixed(2)}"/>`).join('')}</g>${[0,1,2,3,4,5,6].map(i=>{const [x,y]=bpos(i);return `<g class="rbad${on.includes(i)?'':' off'}" data-m="${i}" transform="translate(${f1(x)} ${f1(y)})" style="--i:${i}"><g class="rbl"><rect x="9" y="-6.5" width="${f1(STEPS[i].l.length*4.1+11)}" height="13" rx="6.5"/><text x="14.5" y="2.4">${STEPS[i].l}</text></g><g class="rbi"><circle r="6.5"/><text y="2.5" text-anchor="middle">${i+1}</text></g></g>`}).join('')}<g class="rtok at0 s0"><ellipse class="rtsh" cx="0" cy="22" rx="13" ry="5" fill="#1b1e19" opacity=".14"/><g class="rtb"><g class="rtm">${rtokArt(col)}</g></g></g></svg>`;
 rcur();if(CAM)camApply(pos())}
function rroomMods(){const el=$('#rroom');if(!el||!el.querySelector)return;const bz=gen?'gen':F[food].biz,on=modsOf(bz),col=gen?FRIGC:BIZ[bz].c;
 el.querySelectorAll('[data-m]').forEach(n=>n.classList.toggle('off',!on.includes(+n.dataset.m)));
 const g=el.querySelector('.rfl');if(g){const fw=roomFlow(on,col,prodMini(.075));RLK=fw.lk||{};g.innerHTML=fw.base+fw.pk;rpaint();g.classList.remove('drw');void g.getBoundingClientRect();g.classList.add('drw')}}
function heroSilent(){const svg=document.querySelector('#hsc svg.hrs');if(!svg||!svg.querySelector||!svg.querySelector('#hin'))return;const p=sceneParts();svg.querySelector('#hdefs').innerHTML=p.defs;svg.querySelector('#hin').innerHTML=p.inner;svg.querySelector('#hbdl').innerHTML=p.badges}
function rcur(){const el=$('#rroom');if(!el||!el.querySelectorAll)return;el.querySelectorAll('[data-m]').forEach(n=>n.classList.toggle('cur',+n.dataset.m===step));rpaint()}
/* cámara: al bajar, el local se aleja hacia el hueco entre la impresora y la pantalla, después te acercas
   hasta el negocio y entras en el mismo cuarto del recorrido; cada paso camina hasta su equipo */
let CAM=null;
const VBX=-235,VBY=-232,ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(v,a,b)=>Math.max(a==null?0:a,Math.min(b==null?1:b,v)),lp=(a,b,t)=>a+(b-a)*t;
function bpos(i){const [x,y]=PSLOT[i],a=12,[u,v]=P(x-a-1,y+a+5.4,0);return [u*ISC,-6+v*ISC]}
function stn(i){const [x,y,z]=PSLOT[i];const [a,b]=P(x,y,z+9);return [a*ISC,-6+b*ISC]}
/* v3.53 cámara inmersiva: en cada paso se acerca al equipo; entre pasos se aleja, muestra el local y vuela al siguiente */
let RZ=innerWidth>900?1.18:1.5;
function rcam(q){q=cl(q,0,6);const i0=Math.floor(q),i1=Math.min(6,i0+1),t=ez(cl((q-i0-.15)/.7)),a=stn(i0),b=stn(i1),w=Math.sin(Math.PI*t),ks=CAM.ks,mx=lp(a[0],b[0],t),my=lp(a[1],b[1],t)-16;return {c:[lp(mx,0,w*.55),lp(my,PCY,w*.55)],k:lp(ks*RZ,ks,Math.pow(w,.7))}}
function camMeasure(){
 const hs=document.querySelector('#hsc svg.hrs'),rs=document.querySelector('#rroom svg'),hz=$('#hsc'),w=$('#fplan')||$('#dish'),pr=$('.hright .printer'),md=$('#model');
 if(!hs||!rs||!w||!pr||!md||!hs.getBoundingClientRect||!hz.getBoundingClientRect)return;
 hs.style.transform='';rs.style.transform='';const rrq=$('#rroom'),ptr=rrq&&rrq.style?rrq.style.translate:'';if(rrq&&rrq.style)rrq.style.translate='';
 const r0=hs.getBoundingClientRect(),hr=hz.getBoundingClientRect(),r1=rs.getBoundingClientRect(),rw=w.getBoundingClientRect(),a=pr.getBoundingClientRect(),b=md.getBoundingClientRect();
 if(!(r0.width>0)||!(rw.width>0)||!(hz.offsetWidth>0))return;
 const k0=Math.min(r0.width/470,r0.height/372);
 CAM={r0,k0,O0:[r0.left+(r0.width-470*k0)/2,r0.top+(r0.height-372*k0)/2],kh:hr.width/hz.offsetWidth,r1,ks:rw.width/330,T:[rw.left+rw.width/2,rw.top+rw.height*.58],G:[(a.right+b.left)/2,a.top+a.height*.45]};
 {const rr=$('#rroom');if(rr&&rr.getBoundingClientRect){const q=rr.getBoundingClientRect();rr.style.setProperty('--mcx',f1(rw.left+rw.width/2-q.left)+'px');rr.style.setProperty('--mcy',f1(rw.top+rw.height*.55-q.top)+'px');rr.style.setProperty('--mrx',f1(rw.width*.78)+'px');rr.style.setProperty('--mry',f1(Math.max(rw.height*.75,vh()*.36))+'px')}}
 /* v3.59 el local ocupa la pantalla: la cámara encuadra a la izquierda del panel y el local es más grande */
 if(false){const hd=document.querySelector('header'),gd=$('#guide'),tp=(hd&&hd.getBoundingClientRect?hd.getBoundingClientRect().bottom:72)+14,W=innerWidth,H=vh()-tp-18;
  let gl=W*.6;if(gd&&gd.getBoundingClientRect){const tr=gd.style.translate;gd.style.translate='none';const g=gd.getBoundingClientRect();gd.style.translate=tr;if(g.width>0)gl=g.left}
  const LW=Math.max(320,gl-28);CAM.ks=Math.min(LW*.96/470,H*.98/372)/.98;CAM.T=[LW/2+10,tp+H*.5]}
 if(rrq&&rrq.style)rrq.style.translate=ptr;camApply(pos())}
function camApply(p){if(!CAM)return;const hs=document.querySelector('#hsc svg.hrs'),rr=$('#rroom'),rs=rr&&rr.querySelector?rr.querySelector('svg'):null;if(!hs||!rs)return;
 const q=Math.max(0,p-1),R=camR(q),T=CAM.T;
 rs.style.transform=`translate(${f1(T[0]-R.k*(R.c[0]-VBX)-CAM.r1.left)}px,${f1(T[1]-R.k*(R.c[1]-VBY)-CAM.r1.top)}px) scale(${R.k.toFixed(4)})`;
 rr.style.setProperty('--rin',cl(q/.35).toFixed(3));
 {const tk_=rs.querySelector('.rtok');if(tk_&&tk_.setAttribute){const [x,y]=rtokPos(q),S=rtokState(q);tk_.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);
  if(tk_.dataset.s!==String(S.s)){tk_.dataset.s=S.s;for(let i=0;i<7;i++){tk_.classList.toggle('s'+i,S.s>=i);tk_.classList.toggle('at'+i,S.s===i)}}
  const m=tk_.querySelector('.rtm');if(m)m.setAttribute('transform',`rotate(${f1(S.dir*9*S.mv)}) scale(${(1+.1*S.mv).toFixed(3)} ${(1-.08*S.mv).toFixed(3)})`);
  const tr=rs.querySelector('.rtrail');if(tr){tr.style.opacity=S.mv.toFixed(2);tr.querySelectorAll('circle').forEach((c,k)=>{const [cx,cy]=rtokPos(q-(k+1)*.035);c.setAttribute('cx',f1(cx));c.setAttribute('cy',f1(cy+14))})}}}
 const hand=p>=.985;rr.classList.toggle('on',hand);if(hand&&!introDone){if(!goA&&p<1.2)introStart();else if(p>=1.2){introDone=true;INK=1;rpaint()}}hs.style.opacity=hand?'0':'';
 {const hg=introDone?0:cl((p-.5)/.45);hs.style.filter=hg>.01&&p<1?`grayscale(${hg.toFixed(2)}) brightness(${(1+hg*.1).toFixed(3)})`:''}
 if(p<=0||p>=1){hs.style.transform='';return}
 const A=.4,c0=[0,-46],k0=CAM.k0,X0=[CAM.O0[0]+k0*(c0[0]-VBX),CAM.O0[1]+k0*(c0[1]-VBY)],sA=k0*.3;let X,s,c;
 {const e=ez(p),R0=camR(0);s=k0*Math.pow(R0.k/k0,e);X=[lp(X0[0],T[0],e),lp(X0[1],T[1],e)];c=[lp(c0[0],R0.c[0],e),lp(c0[1],R0.c[1],e)]}
 const sc=s/k0,r0=CAM.r0,tx=(X[0]-s*(c[0]-VBX)-r0.left-sc*(CAM.O0[0]-r0.left))/CAM.kh,ty=(X[1]-s*(c[1]-VBY)-r0.top-sc*(CAM.O0[1]-r0.top))/CAM.kh;
 hs.style.transformOrigin='0 0';hs.style.transform=`translate(${f1(tx)}px,${f1(ty)}px) scale(${sc.toFixed(4)})`}

/* v3.55 recorrido guiado: al llegar al local se ve el flujo completo (7 pasos numerados) y después la cámara entra al paso 1.
   Cada gesto avanza un paso; cada paso tiene un mensaje claro y una acción que la persona toca. */
const OVR=()=>({c:[0,PCY+4],k:CAM.ks*.98});
function camR(q){const R=rcam(q);if(INK>=1||reduce)return R;const O=OVR(),e=ez(cl(INK));return {c:[lp(O.c[0],R.c[0],e),lp(O.c[1],R.c[1],e)],k:O.k*Math.pow(R.k/O.k,e)}}
function introStart(){if(reduce||!CAM){INK=1;introDone=true;return}introDone=true;introOn=true;cancelAnimationFrame(introA);
 const rr=$('#rroom'),k0=INK,t0=performance.now(),back=k0>.01?650:0;if(rr&&rr.classList)rr.classList.remove('intro');let lit=false;guide();
 const st=n=>{const t=n-t0;if(t<back)INK=k0*(1-ez(t/back));else{const u=t-back;if(!lit&&rr&&rr.classList){lit=true;void rr.getBoundingClientRect();rr.classList.add('intro');const fl=rr.querySelector('.rfl');if(fl&&fl.classList){fl.classList.remove('drw');void fl.getBoundingClientRect();fl.classList.add('drw')}}INK=u<1700?0:ez(cl((u-1700)/1300));if(u>=1700&&introOn&&!st.p){st.p=1;introOn=false;rpaint();introOn=true}}
  camApply(pos());if(t<back+3000)introA=requestAnimationFrame(st);else introEnd()};
 introA=requestAnimationFrame(st)}
function introEnd(){cancelAnimationFrame(introA);introA=0;INK=1;introOn=false;rpaint();const rr=$('#rroom');if(rr&&rr.classList)setTimeout(()=>rr.classList.remove('intro'),300);camApply(pos());guide()}
function introSkip(){if(!introOn)return;cancelAnimationFrame(introA);const k0=INK,t0=performance.now();introOn=false;guide();rpaint();
 const st=n=>{const t=cl((n-t0)/500);INK=k0+(1-k0)*ez(t);camApply(pos());if(t<1)introA=requestAnimationFrame(st);else introEnd()};introA=requestAnimationFrame(st)}
const pron=d=>/^las /.test(d.el)?'las':/^los /.test(d.el)?'los':/^la /.test(d.el)?'la':'lo';
function ghead(i){const d=FD(),kd=KIND(d.t);
 return [`Vendes ${d.el}`,
  gen?'Atiendes el pedido':{mesa:`Atiendes la ${d.t}`,delivery:'Despachas el delivery',numero:`Le das el número ${tk}`,barra:'Abres la cuenta en la barra',caja:`Lo pasas por la ${d.t}`}[kd],
  `${d.pr} ${pron(d)} prepara`,`Cobras ${d.tot}`,'Emites la boleta electrónica','El inventario se actualiza solo','Cierras el día con datos claros'][i]}
function glabel(i){const d=FD(),kd=KIND(d.t);
 return [`Marcar ${d.el}`,gen?'Asignar el pedido':{mesa:'Abrir la cuenta',delivery:'Asignar repartidor',numero:`Dar el número ${tk}`,barra:'Abrir la cuenta',caja:'Leer el código'}[kd],
  'Marcar como listo',`Cobrar ${d.tot}`,'Emitir la boleta','Descontar insumos','Cerrar el día'][i]}
function guide(){const g=$('#guide');if(!g)return;const d=FD(),b={name:BN()},no=String(tk).padStart(4,'0');{const ps=g.dataset?g.dataset.s:null,dir=ps!=null&&ps!==''&&+ps>step?-1:1;if(g.dataset)g.dataset.s=introOn?'':step;if(g.style&&g.style.setProperty)g.style.setProperty('--gy',(dir*16)+'px')}
 if(introOn){g.className='guide intro';g.innerHTML=`<p class="geb"><span>Así viaja un pedido</span></p><h2 class="gh">De la venta al cierre, en 7 pasos.</h2><p class="gt">Sigue la comanda #${no} de ${esc(d.el)} por ${gen?'tu local':'el local de '+esc(b.name)}.</p><ol class="gchips">${STEPS.map((x,i)=>`<li style="--i:${i}" class="${isOn(i)?'':'off'}"><b>${i+1}</b><span>${esc(x.l)}</span></li>`).join('')}</ol><div class="gact"><button type="button" class="btn gdo" data-gintro>Empezar por la venta<i aria-hidden="true">→</i></button></div>`;restart(g);return}
 const i=step,on=isOn(i),s=stepInfo(i),n=nextOn(i),last=n<0;
 const sw=i===0?'':`<div class="mod gsw"><button type="button" class="sw" data-mod="${i}" aria-pressed="${on}" aria-label="${on?'Apagar':'Prender'} ${esc(s.m)} en ${esc(b.name)}"><i></i></button><span>${on?'Prendido':'Apagado'} en ${esc(b.name)}</span></div>`;
 const lab=on?glabel(i):`Seguir a ${last?'los clientes':STEPS[n].l}`;
 g.className='guide'+(on?'':' off');
 const prog=`<div class="gprog" role="group" aria-label="Pasos del recorrido">${STEPS.map((x,j)=>`<button type="button" data-go="${j+1}" class="${j<i?'done':''}${j===i?' on':''}${isOn(j)?'':' off'}" title="${j+1}. ${esc(x.l)}" aria-label="Paso ${j+1}: ${esc(x.l)}"${j===i?' aria-current="step"':''}><b>${j+1}</b></button>`).join('<i></i>')}</div>`;
 g.innerHTML=prog+`<p class="geb"><span class="gn">${String(i+1).padStart(2,'0')}</span><span>/ 07</span><span class="gmd">${esc(s.m)}</span></p><h2 class="gh">${esc(on?ghead(i):`${b.name} se salta este paso`)}</h2><p class="gt">${esc(capNow())}</p><div class="gact"><button type="button" class="btn gdo" data-gdo>${esc(lab)}<i aria-hidden="true">→</i></button>${i>0?`<button type="button" class="gbk" data-go="${i}">Atrás</button>`:''}<button type="button" class="gauto" data-gauto>${(()=>{try{return auto}catch(e){return false}})()?'Pausar':'Ver solo'}</button></div>${sw}`;
 restart(g);setTimeout(()=>g.querySelectorAll('[data-w]').forEach(x=>x.style.width=x.dataset.w+'%'),450)}
function gdo(btn){if(btn.classList.contains('ok'))return;const i=step;btn.classList.add('ok');btn.innerHTML='Hecho<i aria-hidden="true">✓</i>';
 const rr=$('#rroom');if(rr&&rr.classList&&isOn(i)){rr.classList.remove('act');void rr.getBoundingClientRect();rr.classList.add('act');setTimeout(()=>rr.classList.remove('act'),900);
  const sv=rr.querySelector('svg.rrs');if(sv&&sv.insertAdjacentHTML){const [x,y]=stn(i),tx='✓ '+STEPS[i].s,w=tx.length*4.6+14;sv.insertAdjacentHTML('beforeend',`<g class="rpop" transform="translate(${f1(x)} ${f1(y-64)})"><g class="rpi"><rect x="${f1(-w/2)}" y="-8" width="${f1(w)}" height="16" rx="8"/><text y="3" text-anchor="middle">${esc(tx)}</text></g></g>`);const pp=sv.lastElementChild;setTimeout(()=>{if(pp&&pp.remove)pp.remove()},1500)}}
 if(auto)setAuto(false);
 setTimeout(()=>{if(step!==i)return;const nx=nextOn(i);glide=1;go(nx<0?8:nx+1)},reduce?0:620)}
{const gg=$('#guide');if(gg&&gg.addEventListener)gg.addEventListener('click',e=>{const a=e.target.closest('[data-gdo]');if(a){gdo(a);return}if(e.target.closest('[data-gintro]'))introSkip();if(e.target.closest('[data-gauto]')){ab.click();guide()}})}

/* v3.56 el local se toca: cada equipo o insignia lleva a su paso; al pasar el mouse se ve su nombre */
function rhov(m){const rr=$('#rroom');if(!rr||!rr.querySelectorAll)return;rr.querySelectorAll('.rbad').forEach(b=>b.classList.toggle('hov',m!=null&&b.dataset.m===String(m)));rr.classList.toggle('hovr',m!=null)}
{const rr=$('#rroom');if(rr&&rr.addEventListener){
 rr.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('.rbad,.rdv'):null;if(!t)return;const m=+t.dataset.m;if(introOn){introSkip();return}if(auto)setAuto(false);if(m===step)return;glide=1;gT0=performance.now();go(m+1)});
 rr.addEventListener('mouseover',e=>{const t=e.target&&e.target.closest?e.target.closest('.rbad,.rdv'):null;rhov(t?t.dataset.m:null)});
 rr.addEventListener('mouseleave',()=>rhov(null))}}
/* el local sigue un poco al mouse, para que se sienta vivo */
let pmx=0,pmy=0,ptx=0,pty=0,pA=0;
function pstep(){ptx+=(pmx-ptx)*.07;pty+=(pmy-pty)*.07;const rr=$('#rroom');if(rr&&rr.style)rr.style.translate=`${(ptx*-20).toFixed(1)}px ${(pty*-14).toFixed(1)}px`;pA=Math.abs(pmx-ptx)+Math.abs(pmy-pty)>.002?requestAnimationFrame(pstep):0}
if(!reduce&&matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{if(document.body.classList.contains('off-route'))return;pmx=e.clientX/(innerWidth||1)-.5;pmy=e.clientY/(innerHeight||1)-.5;if(!pA)pA=requestAnimationFrame(pstep)},{passive:true});

/* v3.57 el local parte en los colores de Frig y se va pintando por donde pasa el pedido */
function rpaint(){const el=$('#rroom');if(!el||!el.querySelectorAll)return;const v=(!introDone||introOn)?-1:step;
 el.querySelectorAll('[data-z]').forEach(n=>n.classList.toggle('pt',+n.dataset.z<=v));
 if(el.style&&el.style.setProperty)el.style.setProperty('--pg',(Math.max(0,v)/6).toFixed(3));if(el.classList)el.classList.toggle('full',v>=6);
 const p=el.querySelector('.rpth');if(p&&p.style){let f=0;for(let j=v;j>=0;j--)if(RLK[j]!=null){f=RLK[j];break}p.style.strokeDashoffset=(1000*(1-f)).toFixed(0)}}
const vh=()=>window.innerHeight||1;
/* el inicio ocupa HX pantallas de scroll: el paso al recorrido avanza con la rueda, sin saltar */
const HX=reduce?1:1.7;document.documentElement.style.setProperty('--hx',HX);
function pos(){const y=window.scrollY||0,v=vh(),h=HX*v;return y<h?y/h:1+(y-h)/v}
function topOf(i){return i<=0?0:(HX+i-1)*vh()}
function origin(sc,el){if(!el)return;const r=el.getBoundingClientRect();sc.style.transformOrigin=`${r.left+r.width/2}px ${r.top+r.height/2}px`}
let maxRoute=0;
function fixCard(){const cd=$('#card');if(!cd||!cd.offsetWidth)return;const k=cd.cloneNode(false);k.removeAttribute('id');k.style.cssText=`position:absolute;visibility:hidden;left:0;top:0;width:${cd.offsetWidth}px;min-height:0;transform:none`;cd.parentNode.appendChild(k);let m=0;const sv=note;note='Para emitir la boleta hace falta el cobro, así que Cobrar también se prendió.';for(let i=0;i<7;i++)for(const f of i?[true,false]:[true]){k.innerHTML=cardHTML(i,f);m=Math.max(m,k.offsetHeight)}k.remove();note=sv;cd.style.minHeight=m+'px'}
function bounds(){
 /* zona libre real: bajo el header y sobre la barra de comidas, medida en el layout (no en innerHeight, que en vistas dentro de apps miente) */
 const hd=document.querySelector('header'),fb0=$('#foods'),fb=fb0&&fb0.offsetHeight>0?fb0:null,fbt=fb&&fb.firstElementChild?fb.offsetTop+fb.firstElementChild.offsetTop:9e9;
 const pb=$('#vprobe'),pbt=pb&&pb.offsetTop>0?pb.offsetTop:vh(),vv=window.visualViewport,lim=Math.min(fb?fb.offsetTop+fb.offsetHeight:pbt,vv?vv.height+vv.offsetTop:vh(),vh());
 const T=(hd?hd.offsetTop+hd.offsetHeight:0)+(innerWidth<=900?10:18),B=Math.min(fbt,lim)-(innerWidth<=900?10:16);
 const B0=lim-(innerWidth<=900?12:(document.body.classList&&document.body.classList.contains('shup')?72:22));
 return [T,Math.max(T+200,B),Math.max(T+200,B0)];
}
function fit(reset){
 if(reset)maxRoute=0;
 const [T,Bf,B0]=bounds();
 scenes.forEach((sc,i)=>{const c=sc.firstElementChild;if(!c)return;if(sc.id==='s-plan'){c.style.transform='none';return}const prev=c.style.transform;c.style.transition='none';c.style.transform='none';
  const Bt=i===0?B0:Bf,cs=getComputedStyle(sc),aw=sc.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=Bt-T;
  if(i===1)fixCard();let h=Math.max(c.scrollHeight,c.offsetHeight);if(i===1){maxRoute=Math.max(maxRoute,h);h=maxRoute}
  const k=Math.min(1,ah/Math.max(1,h),aw/Math.max(1,c.scrollWidth));
  /* arriba fijo: el bloque se centra en la zona libre y no se mueve aunque cambie su alto */
  const top=T+Math.max(0,(ah-h*k)/2),ty=top-c.offsetTop;
  const t=(Math.abs(ty)<.5&&k>=.995)?'none':`translateY(${Math.round(ty)}px) scale(${k.toFixed(3)})`;
  c.style.transformOrigin='50% 0';
  c.style.transform=prev;void c.offsetWidth;c.style.transition='';c.style.transform=t});
}
function heroOrigin(){const p=$('.hright .printer'),m=$('#model');if(!p||!m||!p.getBoundingClientRect)return;const a=p.getBoundingClientRect(),b=m.getBoundingClientRect();if(!a.width)return origin(scenes[0],$('#hsc'));const gx=((a.right+b.left)/2).toFixed(0),gy=(a.top+a.height*.42).toFixed(0);scenes[0].style.transformOrigin=`${gx}px ${gy}px`;const hd=$('#hdata');if(hd&&hd.style){hd.style.setProperty('--gx',gx+'px');hd.style.setProperty('--gy',gy+'px')}}
function setOrigins(){fit(true);scenes.forEach(s=>{s.style.transform='none'});heroOrigin();origin(scenes[1],$('#card'));origin(scenes[2],$('#ixl .ixtks'));camMeasure();frame()}
function show(sc,d){
 if(d<=-1||d>=1){sc.style.visibility='hidden';sc.classList.remove('live');return false}
 sc.style.visibility='visible';
 if(reduce){sc.style.opacity=Math.abs(d)<.5?1:0;sc.style.transform='none'}
 else if(d<0){const t=1+d,e=1-Math.pow(1-t,3);sc.style.opacity=Math.max(0,(t-.3)/.7);sc.style.transform=`scale(${.7+.3*e})`;sc.style.filter=t<.95?`blur(${((1-t)*6).toFixed(1)}px)`:'none'}
 else if(sc.id==='s-hero'){sc.style.transform='none';sc.style.filter='none';sc.style.opacity=1}
 else if(sc.id==='s-route'&&d<0){sc.style.transform='none';sc.style.filter='none';sc.style.opacity=1;sc.style.setProperty('--ri',Math.min(1,-d/.2).toFixed(3))}
 else{const e=d*d;sc.style.opacity=Math.max(0,1-d*1.8);sc.style.transform=`scale(${1+e*7+d*1.5})`;sc.style.filter=d>.05?`blur(${(d*7).toFixed(1)}px)`:'none'}
 if(sc.id==='s-route'&&d>=0)sc.style.setProperty('--ri','0');if(sc.id==='s-route'&&Math.abs(d)<.5){const u=document.getElementById('ubg');if(u&&!u.classList.contains('in'))u.classList.add('in')}
 sc.style.pointerEvents=Math.abs(d)<.25?'auto':'none';if(sc.id==='s-hero')sc.style.setProperty('--sd',d.toFixed(3));
 if(Math.abs(d)<.15){if(!sc.classList.contains('live'))sc.classList.add('live');return true}
 if(Math.abs(d)>.6)sc.classList.remove('live');
 return false;
}
function frame(){
 const p=pos();
 show(scenes[0],p);camApply(p);
 show(scenes[1],p<1?p-1:p>7?p-7:0);
 {const lv=show(scenes[2],p-8);if(lv)countUp();const ix=$('#ixl');if(ix&&ix.classList){const on=scenes[2].classList.contains('live');if(on&&!ix.classList.contains('in')){void ix.offsetWidth;ix.classList.add('in')}else if(!on&&ix.classList.contains('in'))ix.classList.remove('in')}}
 {show(scenes[3],p-9);const pl=$('#pll');if(pl&&pl.classList){const on=scenes[3].classList.contains('live');if(on&&!pl.classList.contains('in')){void pl.offsetWidth;pl.classList.add('in')}else if(!on&&pl.classList.contains('in'))pl.classList.remove('in')}}
 const q=Math.max(0,Math.min(6,p-1)),ns=Math.round(q);
 $('#rail').style.setProperty('--rp',(q/6).toFixed(3));
 {const ds=$('#dish');if(ds){const f=q-Math.round(q);ds.style.setProperty('--qs',f.toFixed(3));ds.style.setProperty('--qa',Math.abs(f).toFixed(3))}}
 if(ns!==step&&p>.5&&p<7.5){step=ns;flags();card();react()}
 if(p>.5&&p<1.6){if(!F4._in){F4._in=1;try{F4.replay()}catch(e){}}}else if(p<.08)F4._in=0;
 {const b=document.body,oh=p>1.02,orr=p<.9||p>7.6;if(b.classList.contains('off-hero')!==oh)b.classList.toggle('off-hero',oh);if(b.classList.contains('off-route')!==orr)b.classList.toggle('off-route',orr)}
 const c=Math.round(p),s=c===0?0:c>=9?3:c===8?2:1;$('header').style.setProperty('--hp',Math.max(0,Math.min(1,p/(N-1))).toFixed(3));
 if(s!==sec){if(s===1&&sec===0&&step===0)build();if(s===0&&sec>0){model();shelfSync()}sec=s;document.body.classList.toggle('at-hero',s===0);navSync(s,p)}
}
let ht=0;
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;frame()})},{passive:true});
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{document.documentElement.style.setProperty('--vh',vh()+'px');setOrigins();navSync(sec,pos());const t=innerWidth<innerHeight*.9;if(t!==heroTall){heroTall=t;heroBg();heroIn()}},120)});
let heroTall=innerWidth<innerHeight*.9;
let goA=0;
function go(i,jump){i=Math.max(0,Math.min(N-1,i));goT=i;const to=topOf(i),from=window.scrollY||0;cancelAnimationFrame(goA);clearTimeout(go._j);{const j0=$('#jfade');if(j0&&j0.classList)j0.classList.remove('on')}
 if(jump&&!reduce&&!glide&&Math.abs(i-Math.round(pos()))>1&&(i>=8||Math.round(pos())>=1)){const jf=$('#jfade');if(jf&&jf.classList){jf.classList.add('on');clearTimeout(go._j);go._j=setTimeout(()=>{const html=document.documentElement;html.style.scrollSnapType='none';window.scrollTo(0,to);requestAnimationFrame(()=>{html.style.scrollSnapType='';jf.classList.remove('on');release()})},230);return}}
 /* entrar o salir del inicio va lento, para que se vea cómo se abren las piezas */
 if(reduce){window.scrollTo({top:to,behavior:'auto'});return}
 const rt=Math.round(pos())>=1&&i>=1,html=document.documentElement,T=rt?Math.min(1500,820+Math.abs(to-from)/vh()*200):Math.min(3200,700+Math.abs(to-from)/vh()*720),t0=performance.now();html.style.scrollSnapType='none';
 const st=n=>{const k=Math.min(1,(n-t0)/T),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;window.scrollTo(0,from+(to-from)*e);if(k<1)goA=requestAnimationFrame(st);else{goA=0;release();html.style.scrollSnapType=''}};
 goA=requestAnimationFrame(st)}
/* v3.50 del inicio al local no se baja: un gesto y la cámara entra sola, con los ingredientes metiéndose al local */
let glide=0,ty0=null;
function release(){const chk=()=>{if(performance.now()-lastIn>240)glide=0;else setTimeout(chk,80)};setTimeout(chk,140)}
function glideTo(i){if(glide||reduce)return;glide=1;gT0=performance.now();go(i);setTimeout(()=>{if(!goA)glide=0},3000)}
function glideAsk(dir,e){const p=pos();if(glide){e.preventDefault();return true}
 if(introOn&&p>.9&&p<1.2){e.preventDefault();if(dir>0)introSkip();return true}
 if(dir>0&&p<.95){e.preventDefault();glideTo(1);return true}
 if(dir<0&&p>.03&&p<1.06){e.preventDefault();glideTo(0);return true}
 if(p>=.95){const nx=Math.max(0,Math.min(N-1,Math.round(p)+dir));if(nx===Math.round(p)&&p>N-1.1)return false;e.preventDefault();glideTo(nx);return true}return false}
if(!reduce){addEventListener('wheel',e=>{const now=performance.now(),a=Math.abs(e.deltaY),fresh=a>12&&(a>wA*1.8||now-lastIn>200);wA=a;lastIn=now;if(a<3&&!glide)return;
 if(glide&&fresh&&now-gT0>200&&goT>=1&&goT<=N-1&&pos()>.95&&!introOn){e.preventDefault();const t=Math.max(1,Math.min(N-1,goT+Math.sign(e.deltaY)));if(t!==goT){gT0=now;go(t)}return}
 glideAsk(Math.sign(e.deltaY),e)},{passive:false});
 addEventListener('touchstart',e=>{tsT=performance.now();ty0=e.touches&&e.touches[0]?e.touches[0].clientY:null},{passive:true});
 addEventListener('touchmove',e=>{lastIn=performance.now();if(ty0==null||!e.touches||!e.touches[0])return;const dy=ty0-e.touches[0].clientY;if(glide){e.preventDefault();if(tsT>gT0+150&&Math.abs(dy)>22&&goT>=1&&goT<=N-1&&!introOn){const t=Math.max(1,Math.min(N-1,goT+Math.sign(dy)));gT0=performance.now();ty0=null;if(t!==goT)go(t)}return}if(Math.abs(dy)>22){if(glideAsk(Math.sign(dy),e))ty0=null}},{passive:false});
 addEventListener('keydown',e=>{const t=e.target,k=e.key;if(e.altKey||e.ctrlKey||e.metaKey)return;if(t&&t.closest&&t.closest('input,textarea,select,dialog'))return;const onBtn=t&&t.closest&&t.closest('button,a,[role=button]');if(k==='Home'||k==='End'){e.preventDefault();glideTo(k==='Home'?0:N-1);return}if(k===' '&&onBtn)return;const dir=k==='ArrowDown'||k==='PageDown'||(k===' '&&!e.shiftKey)?1:k==='ArrowUp'||k==='PageUp'||(k===' '&&e.shiftKey)?-1:0;if(dir)glideAsk(dir,e)})}
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>{if(goA&&!glide){cancelAnimationFrame(goA);goA=0;document.documentElement.style.scrollSnapType=''}},{passive:true}));
/* ventanas: ingreso, demo de cada negocio y suscripción */
const dlg=$('#dlg');
function openDlg(kind){
 const b=B();let html;
 if(kind==='login')html=`<p class="k">Ingreso</p><h3 id="dlg-t" style="margin-top:6px">Entra a tu panel de Frig</h3><form id="f"><label for="u">Correo o usuario</label><input id="u" autocomplete="off"><label for="pw">Contraseña</label><input id="pw" type="password" autocomplete="off"><div class="rule"></div><button class="btn on" style="width:100%">Entrar</button><p class="msg" id="m" role="status"></p></form>`;
 else if(kind==='demo')html=`<div class="dlg-biz"><span class="mono">${esc(b.mono)}</span><div><div class="bizname" id="dlg-t">${esc(b.name)}</div><div class="bizrub">Demo de ${esc(b.rubro.toLowerCase())}, con su logo y su color</div></div></div><form id="f"><div class="rule"></div><p class="k">El usuario y la clave de la demo los pone tu sitio. Entras a un negocio de ejemplo con datos de prueba.</p><button class="btn on" style="width:100%;margin-top:14px;background:var(--biz);border-color:var(--biz)">Entrar a la demo</button><p class="msg" id="m" role="status"></p></form>`;
 else html=`<p class="k">Suscripción · ${esc(PLAN.display_name)}</p><h3 id="dlg-t" style="margin-top:6px">Suscribe tu negocio</h3><form id="f"><label for="b">Nombre del negocio</label><input id="b" autocomplete="off"><label for="r">Rubro</label><input id="r" autocomplete="off" value="${esc(b.rubro)}"><label for="e">Correo</label><input id="e" type="email" autocomplete="off"><div class="rule"></div><div class="row k"><span>${esc(PLAN.display_name)}</span><span>${PLAN.price_uf==null?'··':esc(PLAN.price_uf)} UF / mes</span></div><button class="btn on" style="width:100%;margin-top:14px">Continuar al pago</button><p class="msg" id="m" role="status"></p></form>`;
 $('#dlg-body').innerHTML=html;
 $('#f').addEventListener('submit',ev=>{ev.preventDefault();$('#m').textContent=kind==='checkout'?'Prototipo: en el sitio real aquí sigue el pago y el acceso llega a tu correo.':'Prototipo: en el sitio real esto te lleva al panel.'});
 try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}
 setTimeout(()=>{const i=dlg.querySelector('input,form .btn');if(i)i.focus()},300);
}
const closeDlg=()=>{if(dlg.close)dlg.close();else dlg.removeAttribute('open')};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))closeDlg()});
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();openDlg(o.dataset.open);return}
 const m=e.target.closest('[data-mod]');if(m){e.preventDefault();toggleMod(+m.dataset.mod);return}
 const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(+g.dataset.go,true);return}
 const cz=e.target.closest('[data-case]');if(cz){pickCase(cz.dataset.case);return}
 const f=e.target.closest('[data-food]');if(f){const c0=Math.round(pos());gen=false;setFood(f.dataset.food,true);if(c0>=1&&c0<=7)setTimeout(()=>go(1,true),60)}
});
addEventListener('keydown',e=>{if(e.defaultPrevented||dlg.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select'))return;const c=Math.round(pos());if(['ArrowDown','PageDown'].includes(e.key)){e.preventDefault();go(c+1)}else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(c-1)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:N-1,true)}});
/* recorrido automático: avanza solo, se pausa con el botón o cuando la persona toma el control */
const ab=$('#auto');let auto=false,at=0;
function setAuto(on){on=false;auto=on;ab.setAttribute('aria-pressed',String(on));ab.classList.toggle('on',on);ab.querySelector('span').textContent=on?'Pausar el recorrido':'Ver el recorrido solo';clearTimeout(at);if(on)tick();else ab.classList.remove('run')}
function tick(){clearTimeout(at);if(!auto)return;const c=Math.round(pos()),si=c-1,ms=si>=0&&si<7&&!isOn(si)?2600:si===2||(si===3&&!isOn(2))?5200:si===6?4600:3800;ab.style.setProperty('--ams',ms+'ms');ab.classList.remove('run');void ab.offsetWidth;ab.classList.add('run');at=setTimeout(()=>{if(!auto)return;if(dlg.open||document.hidden){tick();return}const k=Math.round(pos()),nx=k<1||k>7?-1:nextOn(k-1);go(nx<0?1:nx+1);setTimeout(tick,reduce?50:700)},ms)}
ab.addEventListener('click',()=>{setAuto(!auto);if(auto){const c=Math.round(pos());if(c<1||c>7)go(1)}});
$('#hero-go').addEventListener('click',()=>setAuto(true));
/* pasar el mouse o tocar un equipo, su insignia o su fila del modelo los resalta juntos */
const hiM=m=>{const on=m!=null;$('#hsc').classList.toggle('foc',on);document.querySelectorAll('#hsc [data-m],#model li[data-m]').forEach(n=>n.classList.toggle('hi',on&&n.dataset.m===String(m)))};
let hiCur=null;['#hsc','#model'].forEach(sel=>$(sel).addEventListener('click',e=>{const t=e.target.closest('[data-m]');const m=t?t.dataset.m:null;hiCur=(m===hiCur)?null:m;hiM(hiCur);e.stopPropagation()}));
document.addEventListener('click',e=>{if(hiCur!==null&&!e.target.closest('#hsc,#model')){hiCur=null;hiM(null)}});
['wheel','touchstart'].forEach(t=>addEventListener(t,()=>{if(auto)setAuto(false)},{passive:true}));
addEventListener('keydown',e=>{if(auto&&!e.target.closest('#auto'))setAuto(false)});
$('#rail').addEventListener('click',()=>{if(auto)setAuto(false)});
/* en el inicio, mientras nadie elige, la comida va rotando para mostrar que sirve a cualquier rubro */
let hover=false;$('#s-hero').addEventListener('pointerenter',()=>hover=true);$('#s-hero').addEventListener('pointerleave',()=>hover=false);
/* la portada parte en el caso general: ya no rota sola, la persona elige su rubro en la cartelera */
if(matchMedia('(pointer:fine)').matches&&!reduce){const hb=$('#hbg');let tx=0,ty=0,cx=0,cy=0,raf=0;const step=()=>{cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;const ln=hb.querySelector('.hnear'),lf=hb.querySelector('.hfar');if(ln)ln.style.translate=`${f1(-cx*22)}px ${f1(-cy*14)}px`;if(lf)lf.style.translate=`${f1(-cx*7)}px ${f1(-cy*5)}px`;raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(step):0};addEventListener('pointermove',e=>{const ok=pos()<.5;tx=ok?e.clientX/innerWidth*2-1:0;ty=ok?e.clientY/innerHeight*2-1:0;if(!raf)raf=requestAnimationFrame(step)},{passive:true})}
if(matchMedia('(pointer:fine)').matches&&!reduce){const t=$('#htk');addEventListener('pointermove',e=>{if(pos()>.12)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;t.style.transform=`rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*7).toFixed(2)}deg)`},{passive:true})}
document.documentElement.style.setProperty('--vh',vh()+'px');
/* ingredientes sueltos del fondo del inicio: con brillo, vetas y gotas para que se vean frescos */
const IDEFS=[R('itom',[[0,'#ff7a5c'],[.6,'#e3402b'],[1,'#a8241a']],'cx=".38" cy=".32" r=".75"'),R('igel',[[0,'#ffb08a'],[1,'#f0563a']]),
 G('ilf','linear',[[0,'#7fbf4d'],[.55,'#4c8a2f'],[1,'#2e5e1d']],'x1="0" y1="0" x2="1" y2="1"'),G('ichz','linear',[[0,'#ffe58a'],[1,'#e9b335']],'x1="0" y1="0" x2="0" y2="1"'),
 R('ipep',[[0,'#d8573a'],[.7,'#b23520'],[1,'#7f2112']]),R('ibean',[[0,'#8a5634'],[.7,'#5b3420'],[1,'#33190c']],'cx=".35" cy=".3" r=".8"'),
 R('ilem',[[0,'#fff6b8'],[.6,'#f9df4f'],[1,'#e8b81c']]),G('ichl','linear',[[0,'#ff6b4f'],[.5,'#d8321f'],[1,'#8e1c10']],'x1="0" y1="0" x2="0" y2="1"'),
 G('isal','linear',[[0,'#ffab7a'],[1,'#e8683a']],'x1="0" y1="0" x2="1" y2="1"'),G('ipal','linear',[[0,'#f2ec9a'],[.6,'#b8d36a'],[1,'#5f8f2c']],'x1="0" y1="0" x2="1" y2="0"'),
 R('ionn',[[0,'#fffaf0',.9],[1,'#efdcb8',.9]]),R('idrop',[[0,'#ffffff',.95],[.6,'#e8f4ff',.5],[1,'#cfe6ff',.15]],'cx=".35" cy=".3" r=".7"'),
 G('iwh','linear',[[0,'#f0cf7c'],[1,'#c99a43']],'x1="0" y1="0" x2="0" y2="1"')].join('');
function ingArt(n){
 const drop=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#idrop)" stroke="#ffffff" stroke-opacity=".6" stroke-width=".5"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${f1(r*.3)}" fill="#fff"/>`;
 const shine=(x,y,rx,ry,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
 switch(n){
  case 0:return `<ellipse cx="0" cy="2" rx="16" ry="9.5" fill="#8f1e14"/><ellipse cx="0" cy="0" rx="16" ry="9.5" fill="url(#itom)"/><ellipse cx="0" cy="0" rx="12.5" ry="7.2" fill="#f0563a"/>${[[-5.5,-2],[5.5,-2],[0,3.4]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.2" ry="2.6" fill="url(#igel)"/><g fill="#fbe7a1"><ellipse cx="${x-1.4}" cy="${y}" rx="1" ry=".6"/><ellipse cx="${x+1.4}" cy="${y-.4}" rx="1" ry=".6"/></g>`).join('')}<path d="M0 0L-5-2M0 0L5-2M0 0V3" stroke="#ff9a7c" stroke-width="1.4"/>${shine(-7,-4,4,1.6,-15)}${drop(8,-4,1.8)}`;
  case 1:return `<path d="M-14 5C-10-11 8-14 16-6C10 8-4 12-14 5Z" fill="url(#ilf)"/><path d="M-14 5C-4-1 6-4 16-6" stroke="#2a521a" stroke-width="1.3" fill="none"/><path d="M-6 2l-1-6M0 0l1-7M6-2l2-6M-5 3l2 4M2 1l3 5" stroke="#3b6d26" stroke-width=".8" fill="none"/>${shine(-2,-5,5,1.4,-25)}${drop(6,2,1.7)}`;
  case 2:{PI_=0;return bx(0,0,0,13,13,12,'#e3a92a',{top:'url(#ichz)'}).replace(/<path class="wir"[^>]*\/>/g,'')+`<g fill="#c78a16" opacity=".75"><ellipse cx="-3" cy="-11" rx="1.8" ry="1.1"/><ellipse cx="3" cy="-8.5" rx="1.3" ry=".8"/><ellipse cx="-6" cy="-3" rx="1" ry="1.5"/><ellipse cx="5" cy="-2" rx="1" ry="1.4"/></g>${shine(-1,-13,3,1)}`}
  case 3:return `<ellipse cx="0" cy="1.6" rx="12" ry="7" fill="#6e1b0f"/><ellipse cx="0" cy="0" rx="12" ry="7" fill="url(#ipep)"/><g fill="#f0a487" opacity=".8"><ellipse cx="-4" cy="-2" rx="1.6" ry="1"/><ellipse cx="4" cy="-1" rx="1.3" ry=".8"/><ellipse cx="0" cy="2.6" rx="1.4" ry=".9"/><ellipse cx="-6" cy="2" rx="1" ry=".6"/></g><g fill="#5e150b" opacity=".6"><circle cx="2" cy="-3.5" r=".7"/><circle cx="-2" cy="1.5" r=".6"/><circle cx="6" cy="2" r=".6"/></g>${shine(-5,-3,3,1.1,-10)}`;
  case 4:return `<g fill="#f6e8c6" stroke="#c9a76a" stroke-width=".6">${[[-5,0,-20],[3,-4,30],[4,4,-50],[-2,6,10]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="2.8" ry="1.4" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`;
  case 5:return `<ellipse cx="0" cy="0" rx="9.5" ry="6.5" fill="url(#ibean)" transform="rotate(-25)"/><path d="M-6.5 3.5C-2-1 2 1.5 6.5-3.5" stroke="#26120a" stroke-width="1.6" fill="none"/>${shine(-3,-3,3,1,-25)}`;
  case 6:return `<path d="M-15 6C-10 1 4-6 11-8C13-7 13-5 12-3C5 1-8 6-15 6Z" fill="#e8742a"/><path d="M-15 6C-8 3 4-2 12-3" stroke="#b9531a" stroke-width=".7" fill="none"/>${[-8,-3,2,6].map(x=>`<path d="M${x} ${f1(1.6-x*.38)}l1.4 2" stroke="#b9531a" stroke-width=".6"/>`).join('')}<path d="M11-8c2-4 5-6 7-5M11-7c3-2 6-2 7 0M10-8c0-4 1-7 3-8" stroke="#4f8a2f" stroke-width="1.6" stroke-linecap="round" fill="none"/>${shine(-4,-1,4,.8,-25)}`;
  case 7:return `<ellipse cx="0" cy="1.8" rx="14" ry="8.2" fill="#d7a514"/><ellipse cx="0" cy="0" rx="14" ry="8.2" fill="#fbf3c4"/><ellipse cx="0" cy="0" rx="12" ry="7" fill="url(#ilem)"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,a2=a+Math.PI/4;return `<path d="M0 0L${f1(10.6*Math.cos(a+.08))} ${f1(6.2*Math.sin(a+.08))}A10.6 6.2 0 0 1 ${f1(10.6*Math.cos(a2-.08))} ${f1(6.2*Math.sin(a2-.08))}Z" fill="#f7d93c" opacity=".55"/>`}).join('')}<circle r="1.3" fill="#fffbe0"/>${shine(-6,-3,3.4,1.2,-15)}${drop(6,2,1.6)}`;
  case 8:return `<path d="M-13-2C-7 11 9 11 14 0" stroke="url(#ichl)" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M-10 0C-5 7 6 7 11-1" stroke="#ffb59e" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".8"/><path d="M-13-2l-2-4l-3-1" stroke="#3f7a2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${drop(4,6,1.5)}`;
  case 9:{PI_=0;return bx(0,0,0,20,11,5,'#e0602f',{top:'url(#isal)',r:3}).replace(/<path class="wir"[^>]*\/>/g,'')+`<g stroke="#fff3e8" stroke-width="1.6" stroke-linecap="round" opacity=".9"><path d="M-9-7c2 2 4 4 6 5M-3-10c2 2 4 4 6 5M3-13c2 2 4 4 6 5"/></g>${shine(-4,-9,3,1,30)}`}
  case 10:return `<ellipse cx="0" cy="1.6" rx="13" ry="9" fill="#9a6a34" transform="rotate(-12)"/><ellipse cx="0" cy="0" rx="13" ry="9" fill="#c89458" transform="rotate(-12)"/>${[[-6,-2],[3,-4],[5,3],[-2,4]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.1" ry=".7" fill="#7a5226"/>`).join('')}${shine(-5,-4,4,1.3,-15)}`;
  case 11:return `<path d="M0 15V-13" stroke="#b88a3c" stroke-width="1.6"/>${[-10,-5,0,5].map(y=>`<ellipse cx="-3" cy="${y}" rx="2.5" ry="4.2" fill="url(#iwh)" transform="rotate(-30 -3 ${y})"/><ellipse cx="3" cy="${y}" rx="2.5" ry="4.2" fill="url(#iwh)" transform="rotate(30 3 ${y})"/><path d="M-4 ${y-4}l-3-6M4 ${y-4}l3-6" stroke="#d8b064" stroke-width=".6"/>`).join('')}`;
  case 12:return `<ellipse cx="0" cy="1.6" rx="12.5" ry="7.4" fill="none" stroke="#d9c39a" stroke-width="4.4"/><ellipse cx="0" cy="0" rx="12.5" ry="7.4" fill="none" stroke="url(#ionn)" stroke-width="4.4"/><ellipse cx="0" cy="0" rx="12.5" ry="7.4" fill="none" stroke="#c9b48a" stroke-width=".6" stroke-dasharray="2 3"/>${shine(-7,-5,3,.9,-20)}`;
  case 14:{PI_=0;return bx(0,0,0,11,11,15,'#f3efe6').replace(/<path class="wir"[^>]*\/>/g,'')+bx(0,0,15,11,11,3,'#2f6fb0').replace(/<path class="wir"[^>]*\/>/g,'')+`${shine(-6,-12,2.4,1,-20)}`}
  case 15:return `<path d="M0 12C-9 6-12-2-9-7C-6-11 6-11 9-7C12-2 9 6 0 12Z" fill="#d8302e"/><path d="M0 12C-6 7-8 0-6-5C-3-8 3-8 6-5" fill="#ef4b42" opacity=".75"/>${[[-4,-3],[3,-4],[-1,1],[4,2],[-4,4],[1,6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx=".7" ry="1" fill="#f6d36a"/>`).join('')}<path d="M-6-8C-3-6 0-6 0-10C0-6 3-6 6-8C4-11 1-11 0-10C-1-11-4-11-6-8Z" fill="#3f8a2c"/>${shine(-5,-4,2.4,1,-30)}`;
  case 16:return `<ellipse cx="0" cy="1.8" rx="13" ry="7.6" fill="#8b5a2b"/><ellipse cx="0" cy="0" rx="13" ry="7.6" fill="#c98f4e"/><ellipse cx="0" cy="-.4" rx="10.5" ry="5.8" fill="#d6a062" opacity=".7"/>${[[-6,-1],[-1,-3.5],[4,-1],[1,2.5],[-4,3],[7,2]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.5" ry="1" fill="#4a2a14"/>`).join('')}${shine(-6,-3,3,1,-15)}`;
  case 17:{PI_=0;return bx(0,0,0,18,18,1.6,'#1d3322',{top:'#24402b'}).replace(/<path class="wir"[^>]*\/>/g,'')+`<g stroke="#3d5f45" stroke-width=".5" opacity=".7"><path d="M-12-2L4-10M-8 0L8-8M-4 2L12-6"/></g>`}
  case 18:{PI_=0;return bx(0,0,0,18,11,3.4,'#4a2818',{top:'#6b3a22'}).replace(/<path class="wir"[^>]*\/>/g,'')+`<g stroke="#3a1e10" stroke-width=".7" opacity=".9"><path d="M-6-8.5L4-3.5M-1-11L9-6M-10-3L5 4.6"/></g>${shine(-4,-7,3,.8,25)}`}
  case 19:{PI_=0;return bx(0,0,0,14,14,12,'#c4935a',{top:'#d8ad75'}).replace(/<path class="wir"[^>]*\/>/g,'')+`<path d="M-2.4-14.6l2.4-1.2l12 6l-2.4 1.2z" fill="#e8cf9c" opacity=".9"/><path d="M-12-3l5 2.5v4l-5-2.5z" fill="#fff" opacity=".7"/>`}
  case 20:return `<ellipse cx="0" cy="1.8" rx="11" ry="10" fill="#b8741f"/><ellipse cx="0" cy="0" rx="11" ry="10" fill="#e3a23a"/><ellipse cx="-2" cy="-2" rx="7" ry="6" fill="#f0c25a" opacity=".7"/><path d="M0-10c0-3 1-4 3-5" stroke="#5a3a16" stroke-width="1.4" stroke-linecap="round" fill="none"/>${shine(-5,-5,3,1.2,-20)}`;
  default:return `<path d="M-14 3C-12-9 7-12 14-3C7 3-4 7-14 3Z" fill="#3f6b22"/><path d="M-12 2C-10-7 6-9 12-2.5C6 1.5-4 5-12 2Z" fill="url(#ipal)"/><ellipse cx="3" cy="-2" rx="3.6" ry="2.4" fill="#7a4b22"/><ellipse cx="2.2" cy="-2.8" rx="1.2" ry=".7" fill="#b07a45"/>${shine(-5,-2,3,1,-20)}${drop(-8,0,1.4)}`;
 }
}
/* pilas que se arman solas: capas que caen en isométrico y se apilan, luego se sueltan */
function stack(kind){
 const L=[],dz=(z,svg)=>L.push([z,svg]),W=v=>v.replace(/<path class="wir"[^>]*\/>/g,'');
 if(kind==='burger'){let z=0;
  dz(z,cy(0,0,z,20,5,'#d9963f',{n:28}));z+=5;dz(z,pr(wob(23,9,2),{z,h:2,c:'#5f9e35'}));z+=2;dz(z,cy(0,0,z,21,6,'#5a3320',{n:28}));z+=6;
  dz(z,pr(rrect(34,34,2),{z,h:1.6,c:'#f6c445',rot:45}));z+=1.6;dz(z,cy(0,0,z,18,3,'#e0402b',{n:28}));z+=3;dz(z,dm(0,0,z,21,15,'#e2a04d'))}
 else if(kind==='pizza'){let z=0;
  dz(z,cy(0,0,z,26,4,'#e9c48a',{n:30}));z+=4;dz(z,cy(0,0,z,23,1.4,'#c8402e',{n:30}));z+=1.4;dz(z,cy(0,0,z,22,1.4,'#f3d27a',{n:30}));z+=1.4;
  dz(z,[[9,4],[-8,8],[-4,-10],[10,-9],[0,1]].map(([x,y])=>cy(x,y,z,4.4,1.2,'#b23520',{n:16})).join(''));z+=1.2;
  dz(z,[[3,10],[-11,-2],[6,-4]].map(([x,y],i)=>pr(rrect(6,3.2,1.4),{x,y,z,h:.8,c:'#4c8a2f',rot:i*50})).join(''))}
 else if(kind==='sushi'){let z=0;
  dz(z,bx(0,0,z,40,26,3,'#3b2a1d'));z+=3;dz(z,bx(0,0,z,30,14,8,'#fbf8f1',{r:5}));z+=8;dz(z,bx(0,0,z,32,16,5,'#f08a5a',{r:5}));z+=5;
  dz(z,pr(rrect(6,18,1),{z,h:.6,c:'#1f2a1f'}))}
 else {let z=0;
  dz(z,pr(circ(9,20),{z,h:26,bs:.12,ts:1,c:'#d9a05b'}));z+=26;dz(z,sp(0,0,z+7,9,'#f4a3b8'));z+=13;dz(z,sp(0,0,z+7,8.5,'#a8e0c6'));z+=12;dz(z,sp(0,0,z+6,8,'#7a4a2c'));z+=10;dz(z,sp(0,0,z+3,2.6,'#d8321f'))}
 return `<ellipse cx="0" cy="6" rx="40" ry="20" fill="#1b1e19" opacity=".14"/>`+L.map(([z,v],i)=>`<g class="hsl" style="--k:${i}">${W(v)}</g>`).join('');
}

function heroData(){const hd=$('#hdata');if(!hd)return;let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const W=['0101','1001','#0186','$14.900','KDS','PEDIDO','19:40','CAJA','+1','DTE','STOCK','MESA 4','✓','0110','LISTO','COMANDA','$3.500','IVA','ARQUEO','11'];
 let h='<i class="hpt"></i>';for(let i=0;i<54;i++){const a=rnd()*Math.PI*2,r=260+rnd()*620,sq=rnd()<.38;
  h+=`<span class="${sq?'hq':'hw'}" style="--dx:${Math.round(Math.cos(a)*r)}px;--dy:${Math.round(Math.sin(a)*r*.7)}px;--s:${(.7+rnd()*.9).toFixed(2)};--o:${(.5+rnd()*.5).toFixed(2)};--z:${(rnd()*.25).toFixed(2)}">${sq?'':W[i%W.length]}</span>`}
 hd.innerHTML=h}
function heroBg(){
 const tall=innerWidth<innerHeight*.9,VW=tall?900:1600,VH=tall?1600:900;
 GRD.clear();PI_=0;TZ=0;
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 /* pilas en los bordes, lejos del texto */
 /* solo ingredientes y materia prima: sin platos armados de fondo */
 const SP=[];
 const pts=SP.map(([,x,y,sc])=>[x,y-30*sc,70*sc]);
 const stk=SP.map(([k,x,y,sc],i)=>{const vx=x-VW*.6,vy=y-VH*.45,vl=Math.max(1,Math.hypot(vx,vy)),fd=700/sc;return `<g transform="translate(${x} ${y}) scale(${sc})"><g class="hfly" style="--fx:${f1(vx/vl*fd)}px;--fy:${f1(vy/vl*fd)}px;--fr:${i%2?40:-40}deg"><g class="hpop" style="--pd:${(.55+i*.14).toFixed(2)}s"><g class="hstk" style="--sk:${(i*1.7).toFixed(1)}s">${stack(k)}</g></g></g></g>`}).join('');
 /* ingredientes: se mueven por los ejes isométricos y algunos se transforman en otro */
 let ing='',ingF='';const nI=tall?30:58;
 for(let i=0,tries=0;i<nI&&tries<3200;tries++){const x=rnd()*VW,y=40+rnd()*(VH-80);
  const inText=tall?(x>30&&x<870&&y>290&&y<1330):(x>90&&x<1390&&y>165&&y<725);if(inText)continue;
  const far=rnd()<.35,sc=far?1+rnd()*.6:1.8+rnd()*1.4,n=Math.floor(rnd()*14);if(pts.some(([px,py,pr])=>Math.hypot(px-x,py-y)<pr+sc*16))continue;pts.push([x,y,sc*16]);
  const ax=rnd()<.5?1:-1,m=16+rnd()*26,up=rnd()<.5?1:-1,dx=f1(ax*.866*m),dy=f1(up*.5*m-8);
  const mo=!far&&rnd()<.45,n2=(n+3+Math.floor(rnd()*9))%14,mt=(9+rnd()*8).toFixed(1);
  const art=mo?`<g class="hmo" style="--mt:${mt}s;--md:${(-rnd()*9).toFixed(1)}s"><g class="ma">${ingArt(n)}</g><g class="mb">${ingArt(n2)}</g></g>`:ingArt(n);
  const pd=(rnd()*1.05+(far?0:.08)).toFixed(2),pz=f1(far?sc*3:sc*7);
  const IC=['#e8432c','#5c9a35','#e3a92a','#c9301c','#efdcae','#6b3a1f','#e8742a','#f2cf3a','#d42b1c','#e0602f','#c89458','#d9ad55','#d9c39a','#5f8f2f'][n];
  const bits=far?'':[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]].filter(()=>rnd()<.8).map(([a,b])=>`<g transform="translate(${f1((a-b)*5.4)} ${f1((a+b)*3.1)})"><path class="hb" style="--bd:${((a+b+2)*.045+rnd()*.05).toFixed(2)}s" d="M0-2.9L5 0L0 2.9L-5 0Z" fill="${rnd()<.5?IC:sh(IC,rnd()<.5?1.25:.78)}"/></g>`).join('');
  const tgx=tall?VW*.5:VW*.31,tgy=tall?VH*.62:VH*.56,fk=(1.05+rnd()*.9).toFixed(2);
  (far?(v=>ingF+=v):(v=>ing+=v))(`<g class="hpar" style="--pz:${pz}"><g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(sc)})" opacity="${far?.42:.95}"><g class="hfly" style="--fx:${f1((tgx-x)/sc)}px;--fy:${f1((tgy-y)/sc)}px;--fk:${fk};--fr:${Math.round(rnd()*300-150)}deg"><g class="hpop" style="--pd:${pd}s">${bits?`<g class="hbits">${bits}</g>`:''}<g class="hdg"><g class="hi${far?' far':''}" style="--t:${(7+rnd()*7).toFixed(1)}s;--d:${(-rnd()*10).toFixed(1)}s;--dx:${dx}px;--dy:${dy}px;--r:${Math.round(rnd()*50-25)}deg">${art}</g></g></g></g></g></g>`);i++}
 const defs=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('');
 $('#hbg').innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid slice"><defs>${defs}${IDEFS}<radialGradient id="hlit" cx="${tall?.5:.32}" cy="${tall?.42:.46}" r="${tall?.6:.44}"><stop offset="0" stop-color="#fbf8f1" stop-opacity=".97"/><stop offset=".6" stop-color="#fbf8f1" stop-opacity=".7"/><stop offset="1" stop-color="#fbf8f1" stop-opacity="0"/></radialGradient></defs><rect width="${VW}" height="${VH}" fill="url(#hlit)"/><g class="hlay hfar">${ingF}</g><g class="hlay hnear">${ing}${stk}</g></svg>`;
}
function heroIn(){const h=$('#hbg');if(!h)return;h.classList.remove('in');void h.offsetWidth;h.classList.add('in')}
function heroOn(){document.querySelectorAll('#hbg .hf').forEach(e=>e.classList.toggle('on',e.dataset.k===food))}

/* cartelera en el header (pantallas anchas), con una descripción al pasar el mouse */
const hdrQ=matchMedia('(min-width:1181px)');
function placeShelf(){const sh=$('#shelf'),hz=$('#hbz'),bx=$('.shelfbox');if(!sh||!hz||!bx||!sh.parentNode||!hz.appendChild)return;const up=!!hdrQ.matches;if(up&&sh.parentNode!==hz)hz.appendChild(sh);if(!up&&sh.parentNode===hz)bx.appendChild(sh);document.body.classList.toggle('shup',up)}
if(hdrQ.addEventListener)hdrQ.addEventListener('change',()=>{placeShelf();hideTip();requestAnimationFrame(()=>{fit(true);setOrigins()})});
function hideTip(){const t=$('#bztip');if(t&&t.classList)t.classList.remove('on')}
function showTip(el){const t=$('#bztip'),hz=$('#hbz');if(!t||!hz||!el.dataset||!hz.contains(el))return;const k=el.dataset.case,cs=CASES[k];if(!cs)return;const on=modsOf(k),cur=(gen?'gen':F[food].biz)===k;
 t.style.setProperty('--c',k==='gen'?FRIGC:BIZ[k].c);
 const fam=k==='gen'?"'Space Grotesk',sans-serif":BIZ[k].f.replace(/"/g,"'");
 t.innerHTML=`<p class="tk0"><span>FRIG</span><span>${String(CK.indexOf(k)+1).padStart(2,'0')}/${CK.length}</span></p><b style="font-family:${fam}">${esc(cs.l)}</b><span class="tu">para ${esc(cs.u)}</span><p class="tmo">${ML.map((l,i)=>`<i class="${on.includes(i)?'on':''}" title="${l}"></i>`).join('')}<span>${on.length}/7</span></p><span class="tm">${esc(cs.m)}</span><em class="tst">${cur?'Lo estás viendo':'Clic para verlo'}</em>`;
 if(t.classList.contains('on')&&t.dataset.k!==k){t.classList.remove('on');void t.offsetWidth}t.dataset.k=k;
 const r=el.getBoundingClientRect(),h=hz.getBoundingClientRect();t.style.left=Math.max(0,r.left-h.left+r.width/2-130)+'px';t.classList.add('on')}
{const hz=$('#hbz');if(hz&&hz.addEventListener){hz.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('.case');if(c)showTip(c)});hz.addEventListener('pointerleave',hideTip);hz.addEventListener('focusin',e=>{const c=e.target.closest&&e.target.closest('.case');if(c)showTip(c)});hz.addEventListener('focusout',hideTip);hz.addEventListener('click',()=>setTimeout(()=>{const c=document.activeElement;if(c&&c.closest&&c.closest('.case'))showTip(c)},0))}}
function buildShelf(){$('#shelf').innerHTML=CK.map(k=>{GRD.clear();PI_=0;TZ=0;const a=caseArt(k);return `<button type="button" class="case" data-case="${k}" aria-pressed="false" style="--c:${k==='gen'?FRIGC:BIZ[k].c};--n:${CK.indexOf(k)}"><svg viewBox="-66 -96 132 146" aria-hidden="true">${a}</svg><span class="cl">${CASES[k].l}</span></button>`}).join('');}

/* v5 sección del flujo: el producto al centro, en isométrico, se transforma en cada paso y cambia según el negocio */
/* v3.73 equipos de la maqueta con acabado de render: aluminio, vidrio, plástico blanco y grafito, con luz de arriba a la izquierda */
const RM={cus:['#6a86b8','#3f5c8a','#2f4a73'],wol:['#efede8','#d8d4cc','#c2bdb3'],wl:['#f6f1e8','#e6dfd2','#d6cebf'],alu:['#f3f5f6','#cfd5d9','#a7b0b5'],blk:['#41464a','#1a1d1f','#2b2f32'],wht:['#ffffff','#ebe8e1','#d5d1c8'],gph:['#555a5e','#2a2e30','#3a3e41'],wd:['#f0cc98','#c98d50','#a96f37'],cr:['#f6f2ea','#ddd6c8','#c4bcac']};
const RDEFS=Object.entries(RM).map(([k,[t,l,r]])=>G('rm'+k+'T','linear',[[0,sh(t,1.06)],[1,sh(t,.94)]],'x1="0" y1="0" x2="1" y2="1"')+G('rm'+k+'L','linear',[[0,l],[1,sh(l,.8)]],'x1="0" y1="0" x2="0" y2="1"')+G('rm'+k+'R','linear',[[0,r],[1,sh(r,.78)]],'x1="0" y1="0" x2="0" y2="1"')).join('')+
 G('rglass','linear',[[0,'#ffffff',.42],[.45,'#ffffff',.08],[.46,'#ffffff',0],[1,'#ffffff',0]],'x1="0" y1="0" x2="1" y2="1"')+
 '<filter id="rps" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="1.2" dy="2.4" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="b"/><feFlood flood-color="#2b2117" flood-opacity=".28"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="rsb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>';
function ib(x,y,z,w,d,h,m){const a=w/2,b=d/2,Q=pts=>'M'+pts.map(([px,py,pz])=>{const [u,v]=P(px,py,pz);return f1(u)+' '+f1(v)}).join('L')+'Z',t=z+h;
 return `<path d="${Q([[x-a,y+b,z],[x+a,y+b,z],[x+a,y+b,t],[x-a,y+b,t]])}" fill="url(#rm${m}L)"/><path d="${Q([[x+a,y+b,z],[x+a,y-b,z],[x+a,y-b,t],[x+a,y+b,t]])}" fill="url(#rm${m}R)"/><path d="${Q([[x-a,y-b,t],[x+a,y-b,t],[x+a,y+b,t],[x-a,y+b,t]])}" fill="url(#rm${m}T)"/><path d="${(()=>{const p=[[x-a,y+b,t],[x+a,y+b,t],[x+a,y-b,t]].map(q=>P(...q));return 'M'+p.map(([u,v])=>f1(u)+' '+f1(v)).join('L')})()}" fill="none" stroke="#ffffff" stroke-width=".45" stroke-opacity=".85" stroke-linejoin="round"/>`}
function rdev(i,col){const o=[],S=(x,y,z,svg)=>o.push(fR(x,y,z,svg)),Lf=(x,y,z,svg)=>o.push(fL(x,y,z,svg)),Tp=(x,y,z,svg)=>o.push(fl(x,y,z,svg)),
 gl=(w,h)=>`<rect x="0" y="0" width="${w}" height="${h}" fill="url(#rglass)"/>`,cs=(rx,ry,cx=0,cy=1.5,op=.3)=>o.push(``);
 if(i===0){/* punto de venta táctil en brazo giratorio */
  cs(12,5);o.push(ib(1,0,0,11,11,1.3,'alu'),ib(1,0,1.3,2.6,2.6,6.4,'alu'),ib(-.6,0,7.7,1.6,19,13.5,'blk'));
  S(.2,9.5,21.2,`<rect x="1.2" y="1.2" width="16.6" height="11.1" rx=".8" fill="#fbfaf6"/><rect x="2.4" y="2.4" width="9" height="1.4" rx=".5" fill="#2b2e28"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${2.4+c*3.2}" y="${4.6+r*2.4}" width="2.8" height="2" rx=".5" fill="${r+c===0?col:'#e7e2d8'}"/>`).join('')).join('')}<rect x="12.6" y="2.4" width="4" height="9" rx=".6" fill="#f1ede5"/><rect x="13.2" y="9" width="2.8" height="1.8" rx=".5" fill="${col}"/>${gl(19,13.5)}`)}
 else if(i===1){/* comandera de mano en su base, con número de mesa */
  cs(11,4.5);o.push(ib(1,0,0,8,8,1.6,'wht'),ib(-.4,0,1.6,1.4,6,11,'blk'));
  S(.3,3,12.6,`<rect x=".7" y=".9" width="4.6" height="9.2" rx=".6" fill="#fbfaf6"/>${[[2,2.6],[4,4.4],[2,6.2],[4,8]].map(([u,v],j)=>`<circle cx="${u-.6}" cy="${v}" r=".75" fill="${j===1?col:'#d9d3c7'}"/>`).join('')}${gl(6,11)}`);
  o.push(ib(9,7,0,5.5,1.2,6,'cr'));Lf(6.25,7.6,6,`<text x="2.75" y="4.4" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="3.8" fill="#2b2e28">4</text>`)}
 else if(i===2){/* pantalla de cocina en pedestal y comandera térmica */
  cs(14,5.5);o.push(ib(0,0,0,9,9,1.2,'gph'),ib(0,0,1.2,1.8,1.8,11,'alu'),ib(0,0,12.2,2.2,25,14,'blk'));
  S(1.1,12.5,26.2,`<rect x="1.2" y="1.2" width="22.6" height="11.6" rx=".7" fill="#1f2326"/>${[0,1,2].map(j=>`<rect x="${2.4+j*7.25}" y="2.4" width="6.5" height="9.2" rx=".6" fill="${j?'#fbfaf6':'#fff3ea'}"/><rect x="${2.4+j*7.25}" y="2.4" width="6.5" height="1.8" rx=".5" fill="${j===0?col:j===1?'#2e8b57':'#9aa3a8'}"/>${[5.4,7,8.6].map(v=>`<rect x="${3.2+j*7.25}" y="${v}" width="${j===2?3.4:5}" height=".7" rx=".35" fill="#b9b2a5"/>`).join('')}`).join('')}${gl(25,14)}`);
  o.push(ib(10,9,0,7,6,4.4,'wht'));Tp(7.4,6.6,4.42,`<rect x="0" y="0" width="5.2" height=".8" rx=".4" fill="#2b2e28"/>`);o.push(ib(10,6.6,4.4,4.4,.3,4.6,'cr'))}
 else if(i===3){/* caja: gaveta de grafito y terminal de tarjeta */
  cs(14,6);o.push(ib(0,0,0,18,16,6,'gph'));Lf(-9,8,6,`<rect x="2" y="1.6" width="14" height="1" rx=".5" fill="#8d959a"/><rect x="7.4" y="3.4" width="3.2" height="1" rx=".5" fill="#c9cfd2"/>`);
  o.push(ib(3,-2,6,6.5,9,1.8,'blk'),ib(1.2,-2,7.8,1.1,6.4,5,'blk'));
  Tp(.2,-6.2,7.82,`<rect x=".2" y=".4" width="5" height="7.6" rx=".5" fill="#2f3437"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${1.2+c*1.6}" cy="${3.4+r*1.5}" r=".5" fill="#c9cfd2"/>`).join('')).join('')}`);
  S(1.75,1.2,12.8,`<rect x=".6" y=".6" width="5.2" height="3.6" rx=".4" fill="#fbfaf6"/><path d="M1.6 2.4l.9.9 1.7-1.8" stroke="#2e8b57" stroke-width=".55" fill="none" stroke-linecap="round"/><rect x="1.4" y="5.4" width="3.6" height="5" rx=".4" fill="${col}"/>`)}
 else if(i===4){/* impresora de boletas con el documento saliendo */
  cs(11,5);o.push(ib(0,0,0,12,12,6.4,'wht'));Tp(-6,-6,6.42,`<rect x="2.4" y="3.6" width="7.2" height=".9" rx=".45" fill="#3a3e41"/><circle cx="9.6" cy="9.6" r=".7" fill="${col}"/>`);
  o.push(ib(0,-1.8,6.4,.4,7,10,'cr'));S(.2,1.7,16.4,`<rect x="0" y="0" width="7" height="10" fill="#fffefb"/><path d="M1 1.6h4.6M1 3h3.2M1 4.4h4" stroke="#b9b2a5" stroke-width=".45" stroke-linecap="round"/><rect x="1" y="5.8" width="3" height="3" fill="none" stroke="#2b2e28" stroke-width=".35"/><path d="M1.6 6.4h.8v.8h-.8zM2.8 7.6h.8v.8h-.8zM1.6 7.6h.6" fill="#2b2e28"/><rect x="4.6" y="6.6" width="1.6" height=".6" fill="#2e8b57"/>`)}
 else if(i===5){/* bodega: cajones de madera y una caja con la etiqueta del negocio */
  cs(15,6);const crate=(x,y,z)=>{o.push(ib(x,y,z,8,8,6.4,'wd'));Lf(x-4,y+4,z+6.4,`<path d="M0 2.1h8M0 4.3h8" stroke="#8a5428" stroke-width=".4" opacity=".7"/>`);S(x+4,y+4,z+6.4,`<path d="M0 2.1h8M0 4.3h8" stroke="#7a4a22" stroke-width=".4" opacity=".7"/>`)};
  crate(0,-4,0);crate(-4,4,0);crate(5,4,0);
  o.push(ib(.6,-.4,6.4,7.6,7.6,6.4,'cr'));Lf(-3.2,3.4,12.8,`<rect x="1.4" y="1.6" width="4.8" height="2.6" rx=".4" fill="${col}"/><path d="M1.4 5h3.6" stroke="#9a9184" stroke-width=".45"/>`);Tp(-3.2,-4.2,12.82,`<rect x="3.2" y="0" width="1.2" height="7.6" fill="#d6c7a8"/>`)}
 else{/* cierre: notebook con el reporte del día */
  cs(14,5.5);o.push(ib(0,0,0,16,12,1.1,'alu'));Tp(-8,-6,1.12,`${[0,1,2,3].map(r=>[0,1,2,3,4,5,6,7].map(c=>`<rect x="${1.4+c*1.7}" y="${1.4+r*1.3}" width="1.3" height=".9" rx=".2" fill="#c3cacf"/>`).join('')).join('')}<rect x="5.2" y="7.4" width="5.6" height="3.4" rx=".4" fill="#dde2e5"/>`);
  o.push(ib(0,-5.6,1.1,16,.8,11,'alu'));Lf(-8,-5.2,12.1,`<rect x=".8" y=".8" width="14.4" height="9.4" rx=".5" fill="#1f2326"/><rect x="1.6" y="1.6" width="12.8" height="7.8" rx=".3" fill="#fbfaf6"/>${[[3,3],[5.4,4.6],[7.8,3.6],[10.2,6]].map(([u,h],j)=>`<rect x="${u}" y="${8.6-h}" width="1.6" height="${h}" rx=".3" fill="${j===3?col:'#d6cfc2'}"/>`).join('')}<path d="M2.4 3.2L6 2.6L9 3L13 2" stroke="#2e8b57" stroke-width=".45" fill="none"/>${gl(16,11)}`)}
 return o.join('')}

/* v3.74 una estación por paso: cada módulo es una sala con sus muebles y su equipo; el pedido viaja de estación en estación */
const SGAP=84,SANC=[[10,-9,16.2],[1,1,15.3],[-20,6,15],[7,-10,15.2],[3,-13,15],[9,9,4],[7,-12,15.2]];
function stPos(k){return [k*SGAP,0]}
function stCam(k){const [x,y]=stPos(k),[u,v]=P(x+2,y+2,12);return [-u,-16-v]}
function stPrd(k,PX,PY){const [x,y]=stPos(k),[a,b]=P(x+SANC[k][0],y+SANC[k][1],SANC[k][2]),[c,d]=P(PX,PY,0);return [a-c,b-d]}
function stationSVG(k,col,on,name){const [X,Y]=stPos(k),o=[],fu=[];let n=0;
 const put=(x,y,z,s,sc=1)=>{const [u,v]=P(X+x,Y+y,z);return `<g transform="translate(${f1(u)} ${f1(v)}) scale(${sc})">${s}</g>`},
  F=s=>fu.push(`<g class="fu" style="--k:${n++}">${s}</g>`),
  B=(x,y,z,w,d,h,m)=>ib(X+x,Y+y,z,w,d,h,m);
 /* piso, muros y letrero */
 o.push(``);
 o.push(`<g class="flr">${B(0,0,0,56,56,4,'cr')}${fl(X-28,Y-28,4.02,`<path d="${[8,16,24,32,40,48].map(t=>`M${t} 0V56M0 ${t}H56`).join('')}" stroke="#d9d1c2" stroke-width=".35" fill="none"/>`)}</g>`);
 o.push(`<g class="wal">${B(-27,1,4,2,54,22,'wl')}${B(1,-27,4,54,2,22,'wl')}${fL(X-26,Y-26,26,`<rect x="0" y="19" width="54" height="3" fill="${on?col:'#c9c2b5'}" opacity=".85"/>`)}${fR(X-26,Y+28,26,`<rect x="0" y="19" width="54" height="3" fill="${on?col:'#c9c2b5'}" opacity=".7"/>`)}</g>`);
 o.push(`<g class="sgn">${fL(X-20,Y-25.9,23,`<rect x="0" y="0" width="30" height="9" rx="1.2" fill="#1f2326"/><text x="3" y="6.1" font-family="IBM Plex Mono,monospace" font-size="4.2" font-weight="600" fill="${on?col:'#8d959a'}">${String(k+1).padStart(2,'0')}</text><text x="9.4" y="6.1" font-family="Space Grotesk,sans-serif" font-size="4.4" font-weight="700" fill="#fbfaf6">${esc(name)}</text>`)}${on?'':fL(X+12,Y-25.9,23,`<rect x="0" y="0" width="14" height="9" rx="1.2" fill="#e7e2d8"/><text x="7" y="5.9" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="3.2" font-weight="600" fill="#6b6a63">INACTIVO</text>`)}</g>`);
 /* muebles y equipo de cada estación */
 if(k===0){F(B(2,-9,4,36,10,11,'wd'));F(B(2,-9,15,38,12,1.2,'wht'));F(put(-6,-10,16.2,rdev(0,col),.9));F(fR(X-26,Y+2,24,`<rect x="0" y="0" width="22" height="13" rx="1" fill="#1f2326"/><path d="M3 3.5h10M3 6.5h7M3 9.5h9" stroke="#e8e2d6" stroke-width=".8" stroke-linecap="round"/><circle cx="17.5" cy="6.5" r="2.4" fill="${col}"/>`))}
 else if(k===1){F(B(-18,-2,4,8,8,6,'gph')+B(-21.6,-2,10,.9,8,10,'gph'));F(B(-4,-16,4,8,8,6,'gph')+B(-4,-19.6,10,8,.9,10,'gph'));F(B(-4,-2,4,2,2,10,'gph')+B(-4,-2,14,22,22,1.3,'wd'));F(put(-11,-8,15.3,rdev(1,col),.8))}
 else if(k===2){F(B(-4,-19,4,36,12,11,'alu')+fl(X-22,Y-25,15.02,`${[6,16,26].map(t=>`<ellipse cx="${t}" cy="6" rx="3.6" ry="3.6" fill="none" stroke="#2b2e28" stroke-width="1.3"/>`).join('')}`));F(ring3(X-12,Y-19,15,col));F(B(-4,-23,28,32,6,5,'alu'));F(B(-20,6,4,10,24,10,'alu')+B(-20,6,14,11,25,1,'wht'));F(put(14,4,4,rdev(2,col),.8))}
 else if(k===3){F(B(-2,-10,4,32,10,10,'wd'));F(B(-2,-10,14,34,12,1.2,'wht'));F(put(-6,-10,15.2,rdev(3,col),.75))}
 else if(k===4){F(B(-6,-13,4,28,12,10,'wht'));F(B(-6,-13,14,30,13,1,'gph'));F(put(-10,-13,15,rdev(4,col),.75));F(B(12,-25,22,18,3,1,'alu')+['#2e8b57','#e3a92a',col,'#6b7479'].map((c,j)=>ib(X+5+j*4,Y-25,23,3,2.6,6,'cr').replace(/url\(#rmcrL\)/,c)).join(''))}
 else if(k===5){F([0,10,20].map(z=>B(0,-22,4+z,40,8,1,'alu')).join('')+[-20,20].map(x=>B(x,-22,4,1.2,8,24,'alu')).join(''));F(B(-12,-22,5,8,6,6,'wd')+B(-2,-22,5,6,6,8,'cr')+B(8,-22,15,10,6,5,'wd')+B(-10,-22,15,6,6,6,'cr')+B(4,-22,25,8,6,5,'cr'));F(put(-12,8,4,rdev(5,col),.85))}
 else{F(B(-4,-12,4,30,12,10,'wd'));F(B(-4,-12,14,32,13,1.2,'wht'));F(put(-6,-12,15.2,rdev(6,col),.75));F(B(-4,4,4,8,8,5,'gph')+B(-4,7.6,9,8,.9,9,'gph'));F(fR(X-26,Y+14,24,`<rect x="0" y="0" width="16" height="12" rx=".8" fill="#fbfaf6" stroke="#d6cfc2" stroke-width=".5"/>${[[3,4],[6,6],[9,5],[12,8]].map(([u,h],j)=>`<rect x="${u-1}" y="${10.5-h}" width="2" height="${h}" fill="${j===3?col:'#d6cfc2'}"/>`).join('')}`))}
 return `<g class="st st${k}${on?'':' off'}" data-k="${k}">${o.join('')}${fu.join('')}</g>`}
function ring3(x,y,z,col){const [u,v]=P(x,y,z);return `<g transform="translate(${f1(u)} ${f1(v)})"><path d="M-5 0A5 2.9 0 0 0 5 0V-5A5 2.9 0 0 1-5-5Z" fill="url(#rmaluR)"/><ellipse cx="0" cy="-5" rx="5" ry="2.9" fill="#eef1f2"/><ellipse cx="0" cy="-4.8" rx="4.2" ry="2.4" fill="${col}"/></g>`}
function walkSVG1(k,col){let s='';{const [X,Y]=stPos(k);s+=ib(X+42,Y+8,0,28,16,2.4,'cr')+fl(X+28,Y+2,2.42,`<path d="M0 6H28" stroke="${col}" stroke-width=".9" stroke-dasharray="2 2.4" opacity=".7"/>`)}return s}

let F4rz=0,RNX=null;const F4=(()=>{const COL=()=>gen?FRIGC:BIZ[F[food].biz].c,D=()=>FD(),QA=s=>[...document.querySelectorAll(s)];
 const ATN4={mesa:'Mesas y salón',delivery:'Delivery y despacho',numero:'Pedidos con número',barra:'Barra y cuentas abiertas',caja:'Cajas con lector'};
 const pron=d=>/^las /.test(d.el)?'las':/^los /.test(d.el)?'los':/^la /.test(d.el)?'la':'lo',list=a=>a.map(x=>x.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' y $1');
 const W_=t=>t.replace(/<path class="wir"[^>]*\/>/g,''),pts=a=>'M'+a.map(([x,y,z])=>{const [u,v]=P(x,y,z||0);return f1(u)+' '+f1(v)}).join('L');
function pdev(i,col,x,y,z){const o=[],L='#c9a372',LT='#e2c79b',DK='#3d362d',
 B=(x,y,z,w,d,h,c,t)=>o.push(W_(bx(x,y,z,w,d,h,c||L,{top:t||LT}))),SR=(x,y,w,d,z,h,svg)=>o.push(fR(x+w/2,y+d/2,z+h,svg));
 if(i===0){B(x+2,y,z,12,12,2.5);B(x+2,y,z+2.5,3,3,5);B(x-1,y,z+7.5,2,18,13,DK,'#3a3e37');SR(x-1,y,2,18,z+7.5,13,`<rect x="1.4" y="1.4" width="15.2" height="10.2" rx="1" fill="#f7f4ee"/><rect x="3" y="3" width="5.4" height="3.2" rx=".6" fill="${col}"/><rect x="9.6" y="3" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/><rect x="3" y="7.4" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/><rect x="9.6" y="7.4" width="5.4" height="3.2" rx=".6" fill="#ddd7cc"/>`)}
 else if(i===1){B(x+1,y,z,9,9,1.6);B(x-1,y,z+1.6,1.6,13,10,DK,'#3a3e37');SR(x-1,y,1.6,13,z+1.6,10,`<rect x="1.2" y="1.2" width="10.6" height="7.6" rx=".8" fill="#f7f4ee"/><circle cx="4.2" cy="5" r="1.8" fill="${col}"/><rect x="7" y="3.6" width="3.6" height="1" rx=".5" fill="#cfc8bb"/><rect x="7" y="5.6" width="2.6" height="1" rx=".5" fill="#cfc8bb"/>`)}
 else if(i===2){o.push(W_(cy(x,y,z,1.2,22,L,{top:LT,n:14})));B(x,y,z+22,3,28,16,DK,'#3a3e37');SR(x,y,3,28,z+22,16,`<rect x="1.4" y="1.4" width="25.2" height="13.2" rx="1" fill="#f7f4ee"/>${[0,1,2].map(j=>`<rect x="${3+j*8}" y="3" width="6.4" height="10" rx=".8" fill="${j?'#e4ded3':col}"/><rect x="${4+j*8}" y="5" width="4.4" height=".9" rx=".45" fill="${j?'#c6bfb2':'#fff'}"/><rect x="${4+j*8}" y="7" width="3" height=".9" rx=".45" fill="${j?'#c6bfb2':'#fff'}"/>`).join('')}`)}
 else if(i===3){B(x,y,z,18,16,6);o.push(fL(x-9,y+8,z+6,'<rect x="6" y="2.4" width="6" height="1" rx=".5" fill="#bdb6a8"/>'));B(x+3,y-2,z+6,6,8,2,DK,'#3a3e37');o.push(fl(x+.4,y-5.6,z+8.05,`<rect x="0" y="0" width="5" height="3" rx=".6" fill="${col}"/>`))}
 else if(i===4){B(x,y,z,12,12,7);B(x,y-1,z+7,1.2,8,9,'#f6efe2','#fffaf0');o.push(fR(x+.6,y+3,z+16,'<path d="M1.6 2.4h5M1.6 4.4h3.6M1.6 6.4h4.4" stroke="#bdb6a8" stroke-width=".6" stroke-linecap="round"/>'));o.push(fl(x+3,y-5,z+7.05,`<circle cx="1" cy="1" r="1" fill="${col}"/>`))}
 else if(i===5){B(x-4,y+3,z,8,8,7);B(x+5,y+3,z,8,8,7);B(x,y-4,z,8,8,7);B(x+.5,y-.5,z+7,8,8,7,col,sh(col,1.25))}
 else{B(x+2,y,z,14,12,1.6);B(x-2,y,z+1.6,1.4,13,11,DK,'#3a3e37');SR(x-2,y,1.4,13,z+1.6,11,`<rect x="1.2" y="1.2" width="10.6" height="8.6" rx=".8" fill="#f7f4ee"/>${[[3,3],[5.4,5],[7.8,4],[10.2,7]].map(([u,h],j)=>`<rect x="${u-.9}" y="${8.4-h}" width="1.8" height="${h}" rx=".4" fill="${j===3?col:'#d6cfc2'}"/>`).join('')}`)}
 const [u,v]=P(x,y,z);return `<g transform="translate(${f1(u)} ${f1(v)}) scale(1.28) translate(${f1(-u)} ${f1(-v)})">${o.join('')}</g>`}

 const no=()=>'#'+String(tk).padStart(4,'0');
 function stepText(i){const d=D(),kd=gen?'gen':KIND(d.t),bn=BN();
  if(i===0)return {m:STEPS[0].m,h:`Registras ${d.el} en segundos`,t:`${d.a} se ingresa desde el punto de venta táctil, con sus variantes y modificadores, y se genera la comanda ${no()}.`,c:['Combos y modificadores','Precios y promociones al día']};
  if(i===1)return {m:kd==='gen'?'Multiplataforma':ATN4[kd],h:{gen:'Un mismo pedido en todos tus equipos',mesa:`Atiendes la ${d.t}`,delivery:'Despachas el delivery',numero:'Entregas por número',barra:'Abres la cuenta en la barra',caja:`Lo pasas por la ${d.t}`}[kd],t:kd==='gen'?'Frig funciona en Windows, Apple, Android y Linux. El pedido se sincroniza al instante entre el computador, la tablet, el celular y el reloj.':`${d.tn} Desde ese momento el pedido queda asignado a su destino.`,c:{gen:['Computador, tablet, celular y reloj','Sincronización en tiempo real'],mesa:['Cuenta por mesa','Estado de cada mesa'],delivery:['Dirección y repartidor','Aviso de salida'],numero:['Número por pedido','Llamado en pantalla'],barra:['Cuenta abierta','Suma cada ronda'],caja:['Lector de código','Precio de lista']}[kd]};
  if(i===2)return {m:STEPS[2].m,h:`${d.pr} ${pron(d)} prepara`,t:`La comanda llega a la pantalla de cocina con su tiempo en curso y su prioridad, para que ${d.el} salga a tiempo.`,c:['Tiempo por pedido','Alertas de atraso']};
  if(i===3)return {m:STEPS[3].m,h:`Cobras ${d.tot}`,t:'Efectivo, tarjeta o transferencia: cada pago queda en el turno de caja y el arqueo se calcula solo al cerrar.',c:['Todos los medios de pago','Arqueo automático']};
  if(i===4)return {m:STEPS[4].m,h:'Emites la boleta electrónica',t:`La boleta o factura de ${bn} se genera desde la misma venta y se envía al SII, sin volver a digitar nada.`,c:['Boleta y factura electrónica','Envío automático al SII']};
  if(i===5)return {m:STEPS[5].m,h:'El inventario se actualiza solo',t:`Cada producto tiene su receta: al venderlo se descuentan ${list(d.ing)}, y Frig te avisa antes de llegar al stock mínimo.`,c:['Recetas por producto','Alertas de stock mínimo']};
  return {m:STEPS[6].m,h:'Cierras el día con datos claros',t:`Cada venta alimenta los informes de ${bn}: ventas por hora, por producto y por turno, listos al cierre.`,c:['Ventas por hora','Productos más vendidos']}}
 function chipT(i){const d=D(),kd=gen?'gen':KIND(d.t);
  return [`Comanda ${no()}`,{gen:'Multiplataforma',mesa:d.t,delivery:'Delivery · en camino',numero:'Nº '+tk,barra:'Cuenta abierta',caja:d.t}[kd],'En preparación · 06:40',`Pagado ${gen?'':d.tot}`.trim()+' ✓','Boleta · SII ✓',`−1 ${(d.ing[0]||'insumo').toLowerCase()}`,'+1 venta del día'][i]}
 /* producto: la comida del negocio, o una caja de Frig en General */
 function prodArt(col){if(gen){const B=(x,y,z,w,d_,h,c,t)=>W_(bx(x,y,z,w,d_,h,c,{top:t}));return B(0,0,0,24,24,18,'#ece6dc','#fbf9f4')+fL(-12,12,18,`<rect x="0" y="6" width="24" height="5" fill="${col}"/>`)+fR(12,12,18,`<rect x="0" y="6" width="24" height="5" fill="${col}" opacity=".85"/>`)+fl(-12,-12,18.05,`<rect x="8" y="0" width="8" height="24" fill="${col}" opacity=".9"/>`)}
  const sT=TZ,sP=PI_;PI_=0;let a='';try{a=A[food](0)}catch(e){a=''}TZ=sT;PI_=sP;return `<g transform="scale(.31)">${a}</g>`}
 const PX=11,PY=-11,DX=-15,DY=13;
 function stageSVG(){GRD.clear();PI_=0;TZ=0;const col=COL(),d=D(),hot=gen?1:d.hot,[pu,pv]=P(PX,PY,0),[du,dv]=P(DX,DY,0);
  const sh_=(o,op)=>`<path d="${pts([[-34+o,-34+o,-8],[34+o,-34+o,-8],[34+o,34+o,-8],[-34+o,34+o,-8]])}Z" fill="#3b2a17" fill-opacity="${op}" filter="url(#ksb)"/>`;
  let ped=sh_(9,.16)+sh_(3,.12)+ib(0,0,-8,68,68,8,'cr');
  ped+='';
  let gd='';for(let x=-28;x<=28;x+=7)for(let y=-28;y<=28;y+=7){const [u,v]=P(x,y,0);gd+=`M${f1(u)} ${f1(v)}h0`}
  ped+=`<path d="${gd}" fill="none" stroke="#c9c0b0" stroke-opacity=".7" stroke-width=".7" stroke-linecap="round"/><path d="${pts([[-34,34],[-34,-34],[34,-34]])}" fill="none" stroke="#ffffff" stroke-width=".7"/><path d="${pts([[-31,31],[-31,-31],[31,-31],[31,31]])}Z" fill="none" stroke="#b5ac9c" stroke-opacity=".45" stroke-width=".5" stroke-dasharray="3 2"/>`;
  const ring=(cx,cy,r,a)=>{const k=[];for(let j=0;j<=48;j++){const t=j/48*Math.PI*2;k.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return pts(k.map(([x,y])=>[x,y,.2]))};
  const csh=(x,y,r,o)=>`<ellipse cx="${f1(P(x,y,0)[0])}" cy="${f1(P(x,y,0)[1]+1)}" rx="${r}" ry="${f1(r*.5)}" fill="#3b2a17" opacity="${o}" filter="url(#ksb)"/>`;
  const devs=[0,1,2,3,4,5,6].map(i=>`<g class="dev dev${i}${isOn(i)?'':' off'}"><g transform="translate(${f1(du)} ${f1(dv)}) scale(1.45) translate(${f1(-du)} ${f1(-dv)})"><g transform="translate(${f1(du)} ${f1(dv)}) scale(1.28)">${rdev(i,col)}</g></g></g>`).join('');
  const art=prodArt(col),prod=gen?art:`<g transform="translate(${f1(pu)} ${f1(pv)})">${art}</g>`,prodG=gen?`<g transform="translate(${f1(pu)} ${f1(pv)}) translate(${f1(-pu)} ${f1(-pv)}) translate(${f1(pu)} ${f1(pv)})">${W_('')}</g>`:'';
  const gbox=gen?`<g transform="translate(${f1(pu)} ${f1(pv)})">${art}</g>`:prod;
  const ticket=`<g class="L tkt">${fR(PX+21,PY-8,0,`<g transform="translate(0 -15)"><rect width="9" height="14" rx=".8" fill="#fffefb" stroke="#d9d1c3" stroke-width=".4"/><path d="M1.6 3h5.8M1.6 5.4h4M1.6 7.8h5M1.6 10.2h3.2" stroke="#b9b1a2" stroke-width=".55" stroke-linecap="round"/><rect x="1.6" y="11.6" width="3" height="1" fill="${col}"/></g>`)}</g>`;
  const flag=(()=>{const [a,b]=P(PX-12,PY+14,0);return `<g class="L flg"><path d="M${f1(a)} ${f1(b)}v-30" stroke="#8d877b" stroke-width=".8"/><path d="M${f1(a)} ${f1(b-30)}h11l-2.5 3.5 2.5 3.5h-11z" fill="${col}"/><ellipse cx="${f1(a)}" cy="${f1(b)}" rx="2" ry="1.1" fill="#8d877b"/></g>`})();
  const steam=hot?`<g class="L stm" stroke="#c9c2b5" stroke-width="1.3" fill="none" stroke-linecap="round"><path class="sw1" d="M${f1(pu-7)} ${f1(pv-26)}q-3-5 0-10t0-10"/><path class="sw2" d="M${f1(pu)} ${f1(pv-30)}q-3-5 0-10t0-10"/><path class="sw3" d="M${f1(pu+7)} ${f1(pv-26)}q-3-5 0-10t0-10"/></g>`:`<g class="L stm" fill="#9fd0e8">${[[-9,-30,1],[2,-38,.8],[9,-28,.7]].map(([x,y,k])=>`<path transform="translate(${f1(pu+x)} ${f1(pv+y)}) scale(${k})" d="M0-4l1.2 2.8 2.8 1.2-2.8 1.2L0 4l-1.2-2.8L-4 0l2.8-1.2z"/>`).join('')}</g>`;
  const timer=`<g class="L tmr"><path d="${ring(PX,PY,17)}" fill="none" stroke="#e7e0d3" stroke-width="1.4"/><path class="tma" d="${ring(PX,PY,17)}" pathLength="1" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const coins=(()=>{const x=PX+21,y=PY+6;return `<g class="L con">${[0,1,2].map(j=>W_(cy(x,y,j*1.6,4,1.6,j%2?'#c9951f':'#e3ad34',{top:'#f2c75a',n:20}))).join('')}</g>`})();
  const check=(()=>{const [a,b]=P(PX+21,PY+6,13);return `<g transform="translate(${f1(a)} ${f1(b)})"><g class="L chk"><circle r="5" fill="#2e8b57"/><path d="M-2.2 0l1.6 1.6 3-3.2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`})();
  const slip=`<g class="L slp">${W_(bx(PX-17,PY-4,0,1.2,9,15,'#fffefb',{top:'#ffffff'}))}${fR(PX-16.4,PY+.5,15,'<path d="M1.6 2.6h5.4M1.6 4.8h3.8M1.6 7h4.6M1.6 9.2h2.8" stroke="#b9b1a2" stroke-width=".55" stroke-linecap="round"/><rect x="1.6" y="11.4" width="5" height="1.4" fill="#2e8b57"/>')}</g>`;
  const ingc=['#c9a36b','#7aa95c','#e46a3a'];
  const cubes=`<g class="L cub">${ingc.map((c,j)=>`<g class="cb cb${j}">${W_(bx(PX-6+j*6,PY+4-j*2,8+j*3,5,5,5,c,{top:sh(c,1.25)}))}</g>`).join('')}</g>`;
  const bars=`<g class="L brs">${[[-6,-6,8],[0,-6,14],[6,-6,11],[12,-6,20]].map(([x,y,h],j)=>`<g class="br br${j}">${W_(bx(PX+x-3,PY+y+6,0,5,5,h,j===3?col:'#d6cfc2',{top:j===3?sh(col,1.25):'#ebe5da'}))}</g>`).join('')}</g>`;
  const ghostRing=`<path class="L ghr" d="${ring(PX,PY,15)}" fill="none" stroke="#b5ac9c" stroke-width=".8" stroke-dasharray="2 2"/>`;
  const chips=[0,1,2,3,4,5,6].map(i=>{const t=chipT(i),w=t.length*3.85+24,[a,b]=P(PX,PY,0),y=b+24;return `<g transform="translate(${f1(a)} ${f1(y)})"><g class="co co${i}"><path d="M0-7v-8" stroke="${i===3||i===4?'#2e8b57':col}" stroke-width=".7" stroke-dasharray="1.5 1.5"/><rect x="${f1(-w/2)}" y="-7" width="${f1(w)}" height="14" rx="3" fill="#fffdf8" stroke="#d8d0c2" stroke-width=".6" filter="url(#rps)"/><circle cx="${f1(w/2-5)}" cy="0" r="1.4" fill="none" stroke="#c9c0b0" stroke-width=".5"/><circle cx="${f1(-w/2+7)}" cy="0" r="2" fill="${i===3||i===4?'#4fc57f':col}"/><text x="${f1(-w/2+12.5)}" y="2.4" font-family="IBM Plex Mono,monospace" font-size="6.2" font-weight="600" fill="#2b2e28">${esc(t)}</text></g></g>`}).join('');
  const gbs=`<g transform="translate(${f1(pu)} ${f1(pv)}) scale(.48) translate(${f1(-pu)} ${f1(-pv)})">${gbox}</g>`;
  const stations=[0,1,2,3,4,5,6].map(k=>stationSVG(k,col,isOn(k),STEPS[k].l)+(k<6?walkSVG1(k,col):'')).join('');
  const defs=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('');
  return `<svg class="mut" viewBox="-76 -90 152 132" role="img" aria-label="El producto en cada paso"><defs><filter id="kkraft" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves="2" seed="4" result="n1"/><feTurbulence type="fractalNoise" baseFrequency=".035 1.4" numOctaves="2" seed="9" result="n2"/><feColorMatrix in="n1" type="matrix" values="0 0 0 0 .42 0 0 0 0 .3 0 0 0 0 .16 0 0 0 .55 0" result="c1"/><feColorMatrix in="n2" type="matrix" values="0 0 0 0 .38 0 0 0 0 .26 0 0 0 0 .12 0 0 0 .45 0" result="c2"/><feMerge result="cm"><feMergeNode in="c1"/><feMergeNode in="c2"/></feMerge><feComposite in="cm" in2="SourceAlpha" operator="in" result="t"/><feBlend in="SourceGraphic" in2="t" mode="multiply"/></filter><filter id="kstk" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="d"/><feFlood flood-color="#fffaf0" result="w"/><feComposite in="w" in2="d" operator="in" result="o"/><feOffset in="d" dx="1.6" dy="2.6" result="s0"/><feGaussianBlur in="s0" stdDeviation="1.6" result="s1"/><feFlood flood-color="#3b2a17" flood-opacity=".3"/><feComposite in2="s1" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="ksb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>${RDEFS}<pattern id="kflute" width="2.2" height="2.6" patternUnits="userSpaceOnUse"><rect width="2.2" height="2.6" fill="#c9a575"/><path d="M0 2.3Q1.1-.3 2.2 2.3" fill="none" stroke="#8b6a40" stroke-width=".5"/></pattern>${defs}</defs><g class="wld">${stations}<g class="prd">${csh(PX,PY,7,.28)}<g class="L ghost">${gbs}</g><g class="L real"><g filter="url(#rps)">${gbs}</g></g>${steam}${chips}</g></g></svg>`}
 /* v3.75 escenas a pantalla completa: cada paso ocupa la pantalla y el pedido se transforma en grande */
 const RUNE=[{p:'M2 15V1L8 4.5L2 8M2 8L8 15',n:'Raidho',m:'el camino'},{p:'M1 1L9 15M9 1L1 15',n:'Gebo',m:'el intercambio'},{p:'M8 1L2 8L8 15',n:'Kenaz',m:'el fuego'},{p:'M3 1V15M8.5 1.5L3 5.5M8.5 6L3 10',n:'Fehu',m:'la riqueza'},{p:'M5 15V1M1 5L5 1L9 5',n:'Tiwaz',m:'la ley'},{p:'M4.2 .6L1 3.8L9 11.8L5.8 15',n:'Jera',m:'la cosecha'},{p:'M1 1V15L9 1V15Z',n:'Dagaz',m:'el día'},{p:'M1 15V1L9 7M9 15V1L1 7',n:'Mannaz',m:'las personas'},{p:'M1.5 15L8 8.5L5 5L2 8.5L8.5 15',n:'Othala',m:'el patrimonio'},{p:'M5 1L9 8L5 15L1 8Z',n:'Ingwaz',m:'el hogar'},{p:'M2 15V1M2 1L8 4.5M2 5.5L8 9',n:'Ansuz',m:'la palabra'},{p:'M1 15V1L5 6L9 1V15',n:'Ehwaz',m:'la alianza'}];
const rsv=(k,w)=>`<svg viewBox="0 0 10 16" aria-hidden="true"><path d="${RUNE[k].p}" fill="none" stroke="currentColor" stroke-width="${w||1.6}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3"/></svg>`;
let RBN=0;const rbig=k=>{const d=RUNE[k].p,id='rbm'+(RBN++),P_=(c,st)=>`<path class="${c}" d="${d}" fill="none" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3" ${st}/>`;return `<svg viewBox="-3 -3 16 22" aria-hidden="true"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-8" y="-8" width="26" height="32"><path class="rbm" d="${d}" pathLength="1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></mask></defs><g mask="url(#${id})">${P_('rbc','stroke="currentColor" stroke-width="1.5"')}</g>${P_('rbg','stroke="#ff8a3d" stroke-width="3" stroke-opacity=".35"')}${P_('rbe','stroke="#ffd9ad" stroke-width=".7"')}</svg>`};
const ISRC={};
function ISR(k){if(ISRC[k])return ISRC[k];const d=RUNE[k].p,N=7;let o='';for(let q=0;q<N;q++){const sc=f1(9+q*2.2),h=f1(1.6+q*.25);o+=`<g class="isg" style="--q:${q}"><g transform="matrix(.866 .5 -.866 .5 0 0) scale(${sc}) translate(-5 -8)"><path d="${d}" fill="none" stroke="${q%2?'#ee9e70':'var(--fsc)'}" stroke-width="1.4" vector-effect="non-scaling-stroke" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3" opacity=".55"/></g><g transform="translate(0 ${-h*sc/9}) matrix(.866 .5 -.866 .5 0 0) scale(${sc}) translate(-5 -8)"><path d="${d}" fill="none" stroke="${q%2?'#ee9e70':'var(--fsc)'}" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3" opacity=".3"/></g></g>`}
 return ISRC[k]=`<svg class="isw" viewBox="-400 -400 800 800" aria-hidden="true">${o}</svg>`}
RNX={RUNE,rsv,rbig,ISR};
const PXRC={};
function PXR(k){if(PXRC[k])return PXRC[k];const segs=[];let cx=0,cy0=0,sx=0,sy=0;String(RUNE[k].p).replace(/([MLVH])\s*([-\d.]+)(?:\s+([-\d.]+))?/g,(m,c,a,b)=>{a=+a;b=b!=null?+b:null;if(c==='M'){cx=a;cy0=b}else{let nx=cx,ny=cy0;if(c==='L'){nx=a;ny=b}else if(c==='V'){ny=a}else if(c==='H'){nx=a}segs.push([cx,cy0,nx,ny]);cx=nx;cy0=ny}return m});
 const N=8;let o='';for(let q=1;q<=N;q++){const t=q/N,sc=16+150*Math.sin(t*Math.PI/2),s=f1(44-30*t),c=t<.3?'#ffd2a3':t<.62?'#ff9d57':'#e0703f',seen=new Set();let g='';
  segs.forEach(([x0,y0,x1,y1])=>{const L=Math.hypot(x1-x0,y1-y0)*sc,n=Math.max(1,Math.floor(L/(s*1.8)));for(let j=0;j<=n;j++){const u=j/n,px=((x0+(x1-x0)*u)-5)*sc,py=((y0+(y1-y0)*u)-8)*sc,gx=Math.round(px/s)*s,gy=Math.round(py/s)*s,key=gx+','+gy;if(seen.has(key)||((j+q*3)%9===0))continue;seen.add(key);g+=`<rect x="${f1(gx-s/2)}" y="${f1(gy-s/2)}" width="${f1(s*.9)}" height="${f1(s*.9)}"/>`}});
  o+=`<g style="--t:${q};--o:${f1(.7*(1-t*.65))}" fill="${c}">${g}</g>`}
 return PXRC[k]=`<svg class="pxw" viewBox="-1300 -1300 2600 2600" aria-hidden="true">${o}</svg>`}
const PXD={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111'};
function pxn(t){const ch=[...t];let r='';ch.forEach((c,k)=>{const g=PXD[c]||'';[...g].forEach((b,j)=>{if(b==='1')r+=`<rect style="--q:${k*15+j}" x="${k*40+(j%3)*10}" y="${Math.floor(j/3)*10}" width="8.8" height="8.8" rx="1"/>`})});return `<svg viewBox="0 0 ${ch.length*40-10} 50" aria-hidden="true">${r}</svg>`}
const FSYM='<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 2L37 11.5V33L20 42.5L3 33V11.5Z" fill="none" stroke="var(--fsc)" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 9V28M16 15L25 9M16 22L26 15.5" fill="none" stroke="#1b1e19" stroke-width="3.6" stroke-linecap="butt"/><path d="M20 36.5c-2.6-2.2-3.4-4-2.4-6.2.5 1.2 1.3 1.6 2.4 1.6-.6-1.8 0-3.6 1.6-4.8.2 2.2 2.8 3.6 1.6 6.8-.4 1.2-1.4 2-3.2 2.6z" fill="var(--fsc)"/><path d="M8 40.5H32L28 46H12Z" fill="#9db68f"/></svg>';
const FSI=['Punto de venta táctil','Mesas, delivery y despacho','Cocina y KDS','Caja y arqueo','Facturación electrónica','Inventario y recetas','Informes y finanzas'];
 function amt(){const d=D();return /^\$/.test(d.tot)?d.tot:'$14.900'}
 const SCRP='data:image/webp;base64,UklGRuhbAABXRUJQVlA4WAoAAAAQAAAAgwMAgwMAQUxQSGoIAAABd8I4kqQ2zB0e5J/2pfyT1BFDRKQD8KLYVQ5RBi2IMnw5MR+26Mo/QjRt0/r9//Ls1IjofzKqPf5ojtG2bZL/L287NBQRCd4k97eIPelXkm3Vtm3bipRyaX1skJiZQd7//xfMzFvctkdvJackDJxjzi0tGBExAUCB+PuPIiL56n///ffff//9999///3333///ffff//9999//7/SVl9Cv8dDX5z6aSq039OhT1I/SSUf95HqB75H9o+Z7nmOOk/lseHsrKgBkeK//3fnezZmf/bXm0d2dPHj1k/bq8Dp1nMn0i/wBf7Fn89+D8fv/h5fYKF6TwXVxxRB0fPP/5bv5fz133upPlBUUX1cEeKbrvZf/uHHX8+1Vrg4FnSduTYQguTkcRniHa5VKX4+dhrHqTRvjQa0A4VFJiYgLaaZHPSWA1ccdUc8Nehpni/iaqKd6vVF3Dx8m5fMU3LXSFyblaKg6U6oka8zsLOCVtZ2tB1H17PK3Ekn85xzc640G5u0U1807MTE96Q925M69MQt7el1NXsSa6WCV2DuY++jeey+efbg3tGtjW416zD3QFSz1Kp5O1MT3/HGer5ZZWJ2uGZKvdi5Zxlej1anmacVr4dnp9W05slDlJ21SpXp9kTayXR1OvfauucdPR+p9WSKrxD4ahImZ+c6+2b3sXkE68r3PE+ktWkGWGXugzZnD6t1UaUYqnRC5cxO/HrO7tGdsI/1nnVwz9Ors9LrS6S1ugPc0xPW1fNxbUVhkrPuSbrjtS8S9CSis2eFdp6zPK6radT05e2DMndKmaettdLZDArn6ShzZV+mkmh1GVNaoMVe66rTaJQ9jTv1c9CFcK7vy9tf/mV/xLc6vHunXugjGUiRIHAImQbP9WJv3VnVNG7B3sptZwELIGVosNZQKSZFFlvPnS3TaVnQrCK1SJ3tFGhPSeVWmZXvtMOdmgWYxWSimhRRnA6KHVJmhzs1pK6J1FyZjJ4cevFJp2GiYN9pZ891OyVuhyvtiTrJkNnZTgMwDW6nQFFn655EYsFix7cT9dy6Kp3VZKcT2mkN63lqLqZQd3ZWa4XH1qRDZq0wz8etQSxYLGerMkRVdBYtnTqOaKeZaKLQOmDt0M7VJDDbh7K8V2eVThQYPYcatGqnsHLA7XS4Sgfq7hBkGh5XK5CJg4IVTSJFEAfNdhZ7i5AXd6d1nbNR7VXAXq/ndrgD7dGVdDHhvcMCuNqHNg9eNcsJXgWGcHZHq1kpqoE9m5OzO95KEKYBR9aeXhlSCdDyXnlxKxNFwnuuOmtSmJQjvhv7ng9XfGLFBys+d8UXXARVBVDEd3PFt7ris1YAVcU3W/HRFe9WfGrFx1Z8YsV7Kz6xqvhGKz5vVfENVnyw4gst4rNWfM6KL7XiYyug4iMrvsGKIj694jNXfOaKL7TiU7+bvudSfPX/V/9/9f9X//vvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv/9f/f/V/1/9//1q8/q/o5V24ngnnXWd482eeIE3u2BddG4Pgcw+lH08J7A/8upO2SFKTyC84ck8mXQSeyeOM7DTzDIXRlejPjV1+nj2kLzkMnGG0M6qoMKInWC2JrM8ljrOy/PkPjZM2hNrvbNMBAGzb56H15OXvXhu556c21k/XhmC6dpA78z16lyrEX0kJwmDyn30DvsoosQFryPMPHsKjXdSY78yd8jL03l55rTsiYPaAylDgwWstY7vEbP7uDs2rzxWjy3PQeEszYxv1IphnbPMU29emcsgnkOhXrmEQ+J2SAHD3On1uY7vvLyFTkzPU9KVzFaZeuWVtd5pmNCJMyyOF4bIRRdG65wtXjkWkTJ+i/R49Zr2dDWXQwq1dnK4Tl/ubMELjJqOnN6Tzr7keeI1ysv/jeGCdQ8RdHrHcDFBZ/vIOqKdnM2I3iMa3xM4q5zrfUciGq69Pb0n1srE6xJmH8r2NOda6xVTlhHX4HW8TJxze25/7Ef0BfQbq/JPf/LjoTWvL+2UlWpiCnG1U9VAiqF1DUSdVVUTt7MSC9ZyglfR5PnoPJ2pgbhVGO4kjwUTpM5KDVit8JWepxaU1p1VXUDRjldOTepqxZRm1M5KFHZCZ/cMNLQH9nSHPSwWi2Y7K5POyqQDsHiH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',SCRR='data:image/webp;base64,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';
 function stand(x0,x1,yt,h){const w=x1-x0,m=(x0+x1)/2;return `<g class="std"><path d="M${x0} ${yt}L${x0+9} ${yt-6}H${x1+9}L${x1} ${yt}Z" fill="#c08a55"/><path d="M${x0+10} ${yt-2.6}H${x1+2}" stroke="#4a2d18" stroke-width="2" stroke-linecap="round" opacity=".75"/><path d="M${x1} ${yt}L${x1+9} ${yt-6}V${yt-6+h}L${x1} ${yt+h}Z" fill="#6b4426"/><rect x="${x0}" y="${yt}" width="${w}" height="${h}" fill="#8f5e36"/><path d="M${x0+5} ${f1(yt+h*.4)}H${f1(x0+w*.55)}M${f1(x0+w*.3)} ${f1(yt+h*.72)}H${x1-6}" stroke="#6b4426" stroke-width=".7" opacity=".55"/><path d="M${x0} ${yt}H${x1}" stroke="#e0b07a" stroke-width=".8" opacity=".8"/></g>`}
 function lead(pts,cls,col,st){const d='M'+pts.map(([x,y])=>f1(x)+' '+f1(y)).join('L'),[ax,ay]=pts[0],[ex,ey]=pts[pts.length-1];
  return `<path class="${cls}" style="${st||''}" d="${d}" pathLength="1" fill="none" stroke="#3a3d38" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><g class="${cls}n" style="${st||''}"><circle cx="${f1(ax)}" cy="${f1(ay)}" r="3" fill="#ffffff" stroke="#3a3d38" stroke-width=".8"/><circle cx="${f1(ax)}" cy="${f1(ay)}" r="1.3" fill="${col}"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="1.4" fill="#3a3d38"/></g>`}
 function ingList(){const d=D();return gen||!d.ing||d.ing.length<2?['Arroz','Salmón','Palta']:d.ing.slice(0,3)}
 const IGX={base:10,toppings:2,leche:14,crema:14,frutilla:15,frutillas:15,galleta:16,galletas:16,nori:17,cacao:18,chocolate:18,envase:19,envases:19,materia:19,insumos:19,insumo:19,lúcuma:20,lucuma:20,pino:3,vienesa:3,salchicha:3,harina:11,trigo:11,pan:10,masa:10,mozzarella:2,queso:2,cheddar:2,salsa:0,tomate:0,pepperoni:3,carne:3,arroz:4,porotos:5,cafe:5,café:5,zanahoria:6,limon:7,limón:7,aji:8,ají:8,salmon:9,salmón:9,papa:10,cebolla:12,palta:13,lechuga:1,albahaca:1};
 function ingIx(n,j){const k=String(n).toLowerCase().split(/\s+/)[0];return IGX[k]!=null?IGX[k]:[11,2,0][j%3]}
 function genDish(){const at=(x,y,z,k,n,r=0)=>{const [u,v]=P(x,y,z);return `<g class="pr" style="--i:0"><g class="sol"><g transform="translate(${f1(u)} ${f1(v)}) rotate(${r}) scale(${k})">${ingArt(n)}</g></g></g>`},tom=(x,y)=>cy(x,y,2.4,2.4,2.4,'#a52a17',{top:'#f0563a',n:14});
  return cy(0,0,0,23,2,'#d6d0c4',{top:'#ffffff',n:48})+cy(0,0,2,19.5,.5,'#ebe6dc',{top:'#f6f3ec',n:44})
   +cy(-7,-6,2.4,8.5,4.6,'#e6dcc2',{top:'#fbf6e6',n:30})+at(-7,-6,7,.62,4)+at(-9,-4,7,.5,4,40)
   +at(1,8,2.8,.62,1,-15)+at(-4,10,2.8,.5,1,25)
   +at(8,-5,3.4,.78,9,0)
   +at(-8,6,3,.58,13,-20)+at(-4,10,3,.5,13,10)
   +tom(10,5)+tom(12,1)+tom(7,9)
   +at(13,-3,3.2,.4,7)}
 function splitTop(s){const out=[],re=/<\/?[a-zA-Z][^>]*?>/g;let d=0,st=0,m;while((m=re.exec(s))){const t=m[0];if(t[1]==='/'){d--;if(d===0)out.push(s.slice(st,re.lastIndex))}else if(t.endsWith('/>')){if(d===0)out.push(t)}else{if(d===0)st=m.index;d++}}return out.length?out:[s]}
 function layers(s,n){const p=splitTop(s),k=Math.min(n,p.length);let o='';for(let j=0;j<k;j++)o+=`<g class="bl" style="--b:${j}">${p.slice(Math.floor(j*p.length/k),Math.floor((j+1)*p.length/k)).join('')}</g>`;return o}
 let IK=0;
 function inky(s,o={}){return `<g class="ink"><g class="paint">${s}</g></g>`}
 function objSVG(){IK=0;GRD.clear();PI_=0;TZ=0;const col=COL(),d=D(),kd=gen?'gen':KIND(d.t),cd=sh(col,.62),cl=sh(col,1.7),pn=gen?'Plato':d.n;
  const S=(k,s)=>`<g class="s" style="--d:${k}">${s}</g>`,txt=(x,y,s,o)=>`<text x="${x}" y="${y}" font-family="${o.f||'IBM Plex Mono,monospace'}" font-size="${o.z||7}" font-weight="${o.w||500}" fill="${o.c||'#2b2e28'}"${o.a?` text-anchor="${o.a}"`:''}${o.ls?` letter-spacing="${o.ls}"`:''}>${esc(s)}</text>`;
  const zig=(x0,x1,y)=>{let p='';for(let x=x1;x>x0;x-=6)p+=`L${x-3} ${y-3}L${x-6} ${y}`;return p};
  const defs=`<filter id="fsh" x="-40%" y="-40%" width="180%" height="190%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dy="10" result="o"/><feGaussianBlur in="o" stdDeviation="9" result="b"/><feFlood flood-color="#2b2117" flood-opacity=".22"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fsm" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dy="3" result="o"/><feGaussianBlur in="o" stdDeviation="3" result="b"/><feFlood flood-color="#2b2117" flood-opacity=".2"/><feComposite in2="b" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   ${G('fpap','linear',[[0,'#ffffff'],[1,'#f2eee5']],'x1="0" y1="0" x2="0" y2="1"')}${G('fcrd','linear',[[0,sh(col,1.2)],[.55,col],[1,cd]],'x1="0" y1="0" x2="1" y2="1"')}${G('fgld','linear',[[0,'#f7dc8a'],[.5,'#d9a83a'],[1,'#a77a1c']],'x1="0" y1="0" x2="1" y2="1"')}${G('fdk','linear',[[0,'#3b4044'],[1,'#16191b']],'x1="0" y1="0" x2="0" y2="1"')}${G('fhalo','radial',[[0,cl,.95],[.7,cl,.35],[1,cl,0]],'cx=".5" cy=".5" r=".5"')}
   ${G('hl','radial',[[0,'#fff',.6],[1,'#fff',0]],'cx=".4" cy=".35" r=".7"')}${IDEFS}<filter id="fgr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .32 0 0 0 0 .26 0 0 0 0 .2 0 0 0 .16 0" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>${G('fslt','linear',[[0,'#2b2117',.28],[1,'#2b2117',0]],'x1="0" y1="0" x2="0" y2="1"')}${G('fshn','linear',[[0,'#fff',0],[.5,'#fff',.55],[1,'#fff',0]],'x1="0" y1="0" x2="1" y2="0"')}${G('fplt','radial',[[0,'#fff',.9],[1,'#fff',0]],'cx=".5" cy=".5" r=".5"')}<pattern id="pseig" width="40" height="20" patternUnits="userSpaceOnUse" patternTransform="matrix(.433 .25 -.433 .25 0 52)"><rect width="40" height="20" fill="${sh(col,1.86)}"/><g transform="translate(20 0)"><circle r="20" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="15" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="10" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="5" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/></g><g transform="translate(0 10)"><circle r="20" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="15" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="10" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="5" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/></g><g transform="translate(40 10)"><circle r="20" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="15" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="10" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="5" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/></g><g transform="translate(20 20)"><circle r="20" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="15" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="10" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/><circle r="5" fill="${sh(col,1.86)}" stroke="${sh(col,1.32)}" stroke-width="1.4"/></g></pattern><pattern id="pship" width="22" height="22" patternUnits="userSpaceOnUse"><g fill="none" stroke="#ffffff" stroke-width="1" opacity="1"><path d="M11 3L17 11L11 19L5 11Z"/><circle cx="0" cy="0" r="1.2" fill="#ffffff" stroke="none"/><circle cx="22" cy="0" r="1.2" fill="#ffffff" stroke="none"/><circle cx="0" cy="22" r="1.2" fill="#ffffff" stroke="none"/><circle cx="22" cy="22" r="1.2" fill="#ffffff" stroke="none"/><path d="M11 8.5V13.5M8.5 11H13.5"/></g></pattern><pattern id="pshipc" width="22" height="22" patternUnits="userSpaceOnUse"><g fill="none" stroke="${col}" stroke-width=".9" opacity=".45"><path d="M11 3L17 11L11 19L5 11Z"/><circle cx="0" cy="0" r="1.2" fill="${col}" stroke="none"/><circle cx="22" cy="0" r="1.2" fill="${col}" stroke="none"/><circle cx="0" cy="22" r="1.2" fill="${col}" stroke="none"/><circle cx="22" cy="22" r="1.2" fill="${col}" stroke="none"/><path d="M11 8.5V13.5M8.5 11H13.5"/></g></pattern><mask id="fhm"><circle r="112" fill="url(#fhalo2)"/></mask>${G('fhalo2','radial',[[0,'#fff'],[.6,'#fff',.6],[1,'#fff',0]],'cx=".5" cy=".5" r=".5"')}<filter id="fwa" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .32 0 0 0 0 .26 0 0 0 0 .2 0 0 0 .12 0" result="c"/><feTurbulence type="turbulence" baseFrequency=".012 .3" numOctaves="2" seed="11" result="f"/><feColorMatrix in="f" type="matrix" values="0 0 0 0 .55 0 0 0 0 .48 0 0 0 0 .38 0 0 0 .22 -.08" result="fc"/><feMerge result="m"><feMergeNode in="c"/><feMergeNode in="fc"/></feMerge><feComposite in="m" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter><filter id="ffd" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="5" result="n"/><feDiffuseLighting in="n" surfaceScale="2.2" diffuseConstant="1.1" lighting-color="#ffffff" result="d"><feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting><feComponentTransfer in="d" result="d2"><feFuncR type="linear" slope=".55" intercept=".5"/><feFuncG type="linear" slope=".55" intercept=".5"/><feFuncB type="linear" slope=".55" intercept=".5"/></feComponentTransfer><feBlend in="SourceGraphic" in2="d2" mode="multiply" result="t1"/><feSpecularLighting in="n" surfaceScale="2.6" specularConstant=".55" specularExponent="22" lighting-color="#fff3df" result="s"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="sm"/><feComposite in="t1" in2="sm" operator="arithmetic" k2="1" k3=".55"/><feComposite in2="SourceAlpha" operator="in"/></filter><filter id="fink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale=".3" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="fink2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale=".42" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="fwc2" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".25" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale=".2" xChannelSelector="R" yChannelSelector="G" result="dsp"/><feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="2" seed="8" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .32 0 0 0 .3 0" result="gc"/><feComposite in="gc" in2="dsp" operator="in" result="gt"/><feBlend in="dsp" in2="gt" mode="multiply"/></filter>
<filter id="fwc" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="dsp"/><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="8" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .32 0 0 0 .32 0" result="gc"/><feComposite in="gc" in2="dsp" operator="in" result="gt"/><feBlend in="dsp" in2="gt" mode="multiply" result="wc"/><feComponentTransfer in="wc"><feFuncA type="linear" slope=".94"/></feComponentTransfer></filter>
<filter id="fbr" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="6" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="fseal" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="12" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="3" seed="3" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.6 1.62" result="ma"/><feComposite in="d" in2="ma" operator="in"/></filter>
<filter id="fink3" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="9" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale=".25" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="fwc3" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale=".4" xChannelSelector="R" yChannelSelector="G" result="dsp"/><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="13" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .32 0 0 0 .16 0" result="gc"/><feComposite in="gc" in2="dsp" operator="in" result="gt"/><feBlend in="dsp" in2="gt" mode="multiply"/></filter><filter id="fnull"><feOffset dx="0" dy="0"/></filter><filter id="fwcf" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale=".8" xChannelSelector="R" yChannelSelector="G" result="dsp"/><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="3" seed="5" result="n"/><feDiffuseLighting in="n" surfaceScale="1.6" diffuseConstant="1.1" lighting-color="#ffffff" result="dl"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting><feComponentTransfer in="dl" result="d2"><feFuncR type="linear" slope=".3" intercept=".74"/><feFuncG type="linear" slope=".3" intercept=".74"/><feFuncB type="linear" slope=".3" intercept=".74"/></feComponentTransfer><feBlend in="dsp" in2="d2" mode="multiply" result="t1"/><feSpecularLighting in="n" surfaceScale="2.4" specularConstant=".5" specularExponent="20" lighting-color="#fff3df" result="s"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting><feComposite in="s" in2="dsp" operator="in" result="sm"/><feComposite in="t1" in2="sm" operator="arithmetic" k2="1" k3=".3" result="t2"/><feComposite in="t2" in2="dsp" operator="in"/></filter><filter id="fglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter><clipPath id="fcrdc"><rect x="-84" y="-52" width="168" height="104" rx="12"/></clipPath><clipPath id="fslot"><rect x="-80" y="-74" width="160" height="200"/></clipPath>`;
  const halo=`<circle class="halo" r="112" fill="url(#fhalo)"/>`;
  /* 0 · la venta imprime la comanda */
  const lines=[[`1 × ${pn}`,gen?'':amt()],['  · sin cambios',''],[`1 × Bebida`,'']];
  const tor=`<g class="tor">${[-98,98].map(x=>`<rect x="${x-6}" y="44" width="12" height="10" rx="1.5" fill="#1d1f1e"/><rect x="${x-4}" y="-118" width="8" height="164" fill="#c8402e"/><rect x="${x+1.5}" y="-118" width="2.5" height="164" fill="#a3301f"/>`).join('')}<path d="M-116-121Q0-115 116-121L120-131Q0-123-120-131Z" fill="#1d1f1e"/><rect x="-110" y="-121" width="220" height="5" fill="#c8402e"/></g>`;
  const KW=t=>t.replace(/<path class="wir"([^>]*)\/>/g,`<path class="wir"$1 fill="none" style="stroke:${col};stroke-width:.32" stroke-linejoin="round" stroke-linecap="round"/>`);
  const PLN=(w,h,c,d,inner)=>`<g class="pln" style="--pd:${d}s"><rect class="plw" x="0" y="0" width="${w}" height="${h}" rx=".5" pathLength="1" fill="none" style="stroke:${c};stroke-width:.35"/><g class="plc">${inner}</g></g>`;
  const PCS=a=>a.map((x,j)=>`<g class="fpc" style="--b:${j}">${x}</g>`).join('');
  const TK0=`<g>${inky(`<path d="M-58-76H58V88${zig(-58,58,88)}Z" fill="url(#fpap)"/>`,{cy:0,r:110})}</g>${txt(-46,-56,'COMANDA',{z:7,w:600,c:'#8a857b',ls:'.6'})}${txt(46,-56,chipT(1).split(' ·')[0],{z:7,w:700,a:'end',c:col})}${txt(-46,-36,no(),{z:17,w:700,f:'Space Grotesk,sans-serif'})}<path d="M-46-28H46" stroke="#cfc8bb" stroke-dasharray="3 3"/>${lines.map(([a,b],j)=>`<g class="ln" style="--l:${j}">`+txt(-46,-10+j*14,a,{z:8,w:j?400:600,c:j?'#6b6a63':'#2b2e28'})+(b?txt(46,-10+j*14,b,{z:8,w:600,a:'end'}):'')+'</g>').join('')}<path d="M-46 36H46" stroke="#cfc8bb" stroke-dasharray="3 3"/><g class="ln" style="--l:4">${txt(-46,56,'Total',{z:9,w:600})}${txt(46,56,amt(),{z:13,w:700,a:'end',f:'Space Grotesk,sans-serif'})}</g><rect x="-46" y="66" width="30" height="5" rx="2.5" fill="${col}"/>`;
  const o0=`<g class="ob ob0">${S(0,`<g transform="translate(-4 70) scale(4.4)">${PCS([KW(bx(0,0,0,16,22,8,'#2f3337',{r:2.8,top:'#454a4f'})),fl(-.8,-7.7,8.02,`<rect x="0" y="0" width="1.6" height="15.4" rx=".6" fill="#121416"/>`)+fL(-8,11,6,`<rect x="1" y="0" width="5" height="1" rx=".5" fill="#5a6065"/>`)+KW(cy(5.6,-8,8,.9,.5,col,{top:col,n:14}))])}<g class="tkp3">${fR(.1,6.95,27.9,PLN(13.9,19.9,col,1.8,`<g transform="scale(.12) translate(58 76)">${TK0}</g>`))}</g></g>`)}</g>`;
  /* 1 · el pedido llega a su destino */
  const slab=(y,r,t,c,tp)=>`<g class="slb"></g>`;
  const DK='#2b2e28';
  const WTR=(wx,wy)=>{const SK='#e6b994',SKd='#c98f68',HR='#2f2219',SH='#f7f5f0',pt=(x,y,z)=>{const [u,v]=P(x,y,z);return [f1(u),f1(v)]},[e1x,e1y]=pt(wx+1.75,wy+.75,17.7),[e2x,e2y]=pt(wx+.75,wy+1.75,17.7);return [
   
   bx(wx-.5,wy+1.6,0,2.2,1.2,.9,'#1f2124',{r:.5})+bx(wx+1.6,wy-.5,0,1.2,2.2,.9,'#1f2124',{r:.5}),
   cy(wx-.75,wy+.75,.9,.95,6.2,'#2f3236',{n:14})+cy(wx+.75,wy-.75,.9,.95,6.2,'#2f3236',{n:14}),
   cy(wx,wy,3,2.75,5.6,col,{top:sh(col,1.1),ts:.96,n:24}),
   cy(wx,wy,8.4,2.55,6.4,SH,{top:'#ffffff',ts:1.08,n:24})+fL(wx-1.3,wy+2.35,14.6,`<path d="M0 0L1.3 1.6L2.6 0" fill="none" stroke="#d9d3c7" stroke-width=".35"/>`),
   cy(wx-2.05,wy+2.05,9,.72,5.8,SH,{top:'#ffffff',n:14})+cy(wx-2.05,wy+2.05,8,.6,1,SK,{top:SK,n:12}),
   cy(wx+2.05,wy-2.05,11.2,.72,3.6,SH,{top:'#ffffff',n:14})+bx(wx+2.5,wy-.4,10.8,1.3,3.4,1.2,SH,{r:.55}),
   cy(wx,wy,14.8,1.05,1.2,SKd,{top:SK,n:14})+cy(wx,wy,14.8,1.3,.35,'#2b2e28',{top:'#2b2e28',n:14}),
   cy(wx-.9,wy-.9,15.9,1.75,3,HR,{top:HR,n:20})+cy(wx,wy,15.9,2.05,3.1,SK,{top:SK,n:24}),
   cy(wx-.3,wy-.3,18.4,2.15,1.2,HR,{top:sh(HR,1.25),n:24}),
   `<circle cx="${e1x}" cy="${e1y}" r=".32" fill="#2b2e28"/><circle cx="${e2x}" cy="${e2y}" r=".32" fill="#2b2e28"/>`,
   ib(wx+3.3,wy+1.7,11.9,3.4,4.4,.5,'blk')+fl(wx+1.9,wy-.2,12.42,`<rect x=".3" y=".3" width="2.8" height="3.8" rx=".35" fill="#fbfaf6"/><rect x=".6" y=".8" width="2.1" height=".6" rx=".2" fill="${col}"/><rect x=".6" y="1.8" width="1.5" height=".4" rx=".2" fill="#b9b2a5"/><rect x=".6" y="2.6" width="1.8" height=".4" rx=".2" fill="#b9b2a5"/>`)]};
  const tbl=(()=>{const L=[],B=(...a)=>L.push(ib(...a)),n=(d.t.match(/\d+/)||['4'])[0];
   if(!gen)L.push(...WTR(-15,-15));
   L.push(cy(-18,1,0,5.6,2.4,'#d8d4cc',{top:'#efede8',n:32}),cy(1,-18,0,5.6,2.4,'#d8d4cc',{top:'#efede8',n:32}));
   [[-8,-8],[8,-8],[-8,8],[8,8]].forEach(([x,y])=>B(x,y,0,1.6,1.6,6,'wd'));
   L.push(cy(0,0,6,15.5,1.8,'#b7925f',{top:'#e8cf9f',n:48}),fl(-15.5,-15.5,7.82,'<g fill="none" stroke="#c4a372" stroke-width=".35" opacity=".55"><circle cx="15.5" cy="15.5" r="12"/><circle cx="15.5" cy="15.5" r="8"/></g>'));
   L.push(cy(-5,-3,7.8,3.4,4.2,'#e4ded3',{top:'#ffffff',n:28}),cy(-5,-3,12,1.6,.8,'#d9d2c6',{top:'#f6f2ea',n:18}),cy(-5,-3,12.8,.6,.6,col,{top:col,n:10}));
   B(-1.2,-3,9.6,3,1.1,1.1,'wht');
   L.push(cy(5,1,7.8,1.7,2.2,'#e9e5dd',{top:'#6b4a2e',n:18}),cy(1,6,7.8,1.7,2.2,'#e9e5dd',{top:'#6b4a2e',n:18}));
   L.push(cy(-3,7,7.8,4,.5,'#d9d3c7',{top:'#ffffff',n:30}),cy(-3,7,8.3,2.6,1.4,'#a86a32',{top:'#c98b4a',n:24}),fl(-3,7,9.72,'<path d="M0 0m-.2 0a.6 .6 0 1 1 .9 .5a1.3 1.3 0 1 1 -1.9 -1a2 2 0 1 1 3.1 1.4" fill="none" stroke="#7a4520" stroke-width=".35" stroke-linecap="round"/><g fill="#fbf6ec"><circle cx="-1" cy="-1.2" r=".25"/><circle cx="1.2" cy=".4" r=".22"/><circle cx="-.4" cy="1.4" r=".2"/></g>'));
   L.push(cy(8,5,7.8,1.2,3.2,'#efe9df',{top:'#ffffff',n:16}),fl(8,5,11.02,'<ellipse cx="0" cy="-1.2" rx=".45" ry="1" fill="#f0a63a"/><ellipse cx="0" cy="-1" rx=".2" ry=".5" fill="#fff3c4"/>'));
   B(7,-7,7.8,5.5,1,8,'wd');L.push(fL(4.25,-6.5,15.8,`<rect x=".5" y=".6" width="4.5" height="6.8" rx=".4" fill="#f6ecd9"/><text x="2.75" y="5.6" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="4.2" fill="${col}">${n}</text>`));
   return `<g transform="translate(0 26) scale(2.75)">${PCS(L.map(KW))}</g>`})();
  const dlv=(()=>{const L=[],whl=xc=>{let w='';for(let yy=-1.6;yy<1.55;yy+=.4)w+=fL(xc,yy,6.5,`<circle r="6.5" fill="#22251f"/>`);return w+fL(xc,1.7,6.5,`<circle r="6.4" fill="#34372f"/><circle r="5.2" fill="none" stroke="#1a1c18" stroke-width=".8"/><g class="whl"><circle r="3.7" fill="#d5d9db"/><path d="M-3.7 0H3.7M0-3.7V3.7" stroke="#9aa1a5" stroke-width=".6"/></g><circle r="1.2" fill="#6b7276"/>`)};
   L.push();
   L.push(`<g class="spd">${[[-2,9],[2,14],[-1,19]].map(([y,z],k)=>fl(-21,y,z,`<path d="M0 0H-${8+k*3}" stroke="${col}" stroke-width=".9" stroke-linecap="round" opacity=".5"/>`)).join('')}</g>`);
   L.push(whl(-12),whl(13));
   L.push(bx(1,0,4.6,12,6.4,1.6,'#3a3d38',{r:1}));
   L.push(bx(-9,0,7,14,7.2,6,col,{r:2.2}),fL(-15,3.62,10.6,`<rect x="0" y="0" width="11" height=".9" rx=".45" fill="#ffffff" opacity=".7"/>`));
   L.push(bx(-13.5,0,13,10,10,10,'#f3f0ea',{r:2}),fl(-18.5,-5,23.01,`<rect x=".8" y=".8" width="8.4" height="8.4" rx=".6" fill="none" stroke="#d6d0c4" stroke-width=".5"/>`),fL(-18.5,5,23,`<rect x="0" y="3" width="10" height="2.6" fill="${col}"/><path d="M5 10.4c-1.6-1.9-2.4-2.9-2.4-3.8a2.4 2.4 0 0 1 4.8 0c0 .9-.8 1.9-2.4 3.8z" transform="translate(0 -2.2) scale(.9) translate(.55 0)" fill="${DK}" opacity=".75"/>`));
   L.push(bx(-4.5,0,13,7,5.6,1.7,DK,{r:1.6}));
   L.push(bx(8.5,0,5.6,3,7.4,12.4,col,{r:1.5}),fR(10,2,15.6,`<ellipse cx="2" cy="0" rx="1.7" ry="1.3" fill="#fff3c4" stroke="#d5d9db" stroke-width=".5"/>`));
   L.push(bx(13.4,0,13.2,7,3.8,1.2,col,{r:1.6}));
   L.push(bx(10.5,0,18,1.4,1.4,3.6,'#6b7276'),bx(10.5,0,21.4,1.6,13,1.1,DK,{r:.5}),bx(10.5,6.4,21.2,1.9,2.4,1.5,'#3a3d38',{r:.7}),bx(10.5,-6.4,21.2,1.9,2.4,1.5,'#3a3d38',{r:.7}));
   return `<g transform="translate(-4 22) scale(2.45)">${PCS(L.map(KW))}</g>`})();
  const nmo=(()=>{const L=[],nn=String(tk);
   L.push();
   L.push(cy(0,0,0,6.2,.9,'#2e3236',{top:'#454a4f',n:40}),cy(0,0,.9,.9,10.5,'#9aa1a5',{top:'#d5dadc',n:18}),bx(0,0,11.4,1.4,24.4,16.2,'#1f2326',{r:.9,top:'#2e3337'}));
   L.push(fR(.72,11.6,26.9,PLN(23.2,15.4,col,1.9,`<rect x=".6" y=".6" width="22" height="14.2" rx=".8" fill="#121518"/><rect x=".6" y=".6" width="22" height="2.4" rx=".8" fill="${col}"/><rect x=".6" y="2" width="22" height="1" fill="${col}"/><text x="2" y="2.45" font-family="IBM Plex Mono,monospace" font-weight="700" font-size="1.5" fill="#ffffff" letter-spacing=".2">LISTOS PARA RETIRO</text><text x="11.6" y="10.4" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="${nn.length>3?5:6.2}" fill="#ffffff">Nº ${nn}</text><rect x="4" y="11.6" width="15.2" height=".2" fill="#2e3337"/><text x="6.6" y="13.9" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="600" font-size="1.7" fill="#8d959a">${+nn-2}</text><text x="11.6" y="13.9" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="600" font-size="1.7" fill="#8d959a">${+nn-1}</text><text x="16.6" y="13.9" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="600" font-size="1.7" fill="#5a6065">${+nn+1}</text><rect x=".6" y=".6" width="22" height="14.2" rx=".8" fill="url(#rglass)"/>`)));
   return `<g transform="translate(0 8) scale(2.75)">${PCS(L.map(KW))}</g>`})();
  const brr=(()=>{const L=[];
   L.push();
   L.push(...WTR(4,-13));
   L.push(bx(0,0,0,30,11,12,'#c98d50',{r:1.6,top:'#e0a868'}),fL(-15,5.5,11,`<g stroke="#8a5a2e" stroke-width=".4" opacity=".55">${[5,10,15,20,25].map(x=>`<path d="M${x} 1V10"/>`).join('')}</g>`),bx(0,0,12,32,13,1.4,'#e8e4dc',{r:2.2,top:'#fbfaf6'}));
   L.push(cy(-11,-3,13.4,.7,5.6,'#aab2b6',{top:'#d5dadc',n:14}),bx(-11,-1.8,18.4,1.2,3.2,1,'#c9cfd2',{r:.5}));
   L.push(cy(-5,0,13.4,2.4,7.2,'#e8a92a',{top:'#fff6dc',n:22}),cy(-5,0,20.6,2.5,1.2,'#fbf4e2',{top:'#ffffff',n:22}));
   L.push(cy(3,-1,13.4,.6,4,'#d8e4e7',{top:'#eef4f5',n:10}),cy(3,-1,17.4,2.6,2.2,col,{top:sh(col,1.25),n:22,ts:1.2}));
   L.push(cy(10,-2.5,13.4,1.9,8.4,'#3f6b3a',{top:'#4f7f47',n:18}),cy(10,-2.5,21.8,.8,3.2,'#3f6b3a',{top:'#2b2e28',n:12}),fL(8.1,-0.6,19,`<rect x="0" y="0" width="3.6" height="3.4" fill="#f3ead6"/>`));
   return `<g transform="translate(0 18) scale(2.5)">${PCS(L.map(KW))}</g>`})();
  const cja=(()=>{const L=[];
   L.push();
   L.push(bx(0,0,0,30,16,9,'#3a3e41',{r:2.4}),fl(-15,-8,9.01,`<rect x="13" y="2" width="15" height="12" rx=".8" fill="#2f3437"/>${[0,1,2,3,4,5].map(k=>`<path d="M${14.5+k*2.4} 2.6V13.4" stroke="#4a5054" stroke-width=".6"/>`).join('')}`));
   L.push(bx(-6,-1,9,7,9,1.2,'#1f2326',{r:1}),fl(-9.5,-5.5,10.21,`<rect x="1" y="2" width="5" height="5" rx=".4" fill="#1a1d1f"/><path d="M1.6 4.5H5.4" stroke="#ff4d3d" stroke-width=".35"/>`));
   L.push(cy(-7,-6,10.2,.8,4,'#aab2b6',{top:'#d5dadc',n:14}),bx(-7,-6,14.2,1.8,11.2,8.2,'#2b2f32',{r:.8}),fR(-6.08,-.5,21.4,`<rect x=".7" y=".7" width="9.6" height="6.6" rx=".5" fill="#fbfaf6"/><text x="5.5" y="5.2" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="2.6" fill="${DK}">${esc(amt())}</text>`));
   L.push(bx(8,2,9,6,6,5,col,{r:1.2}),fL(5,5,13.4,`<g fill="${DK}">${[0,1,1.8,2.6,3.6,4.2,5].map((x,k)=>`<rect x="${.4+x*.9}" y=".8" width="${k%3?.35:.6}" height="2.6"/>`).join('')}</g>`));
   return `<g transform="translate(-2 14) scale(2.55)">${PCS(L.map(KW))}</g>`})();
  const ico={mesa:tbl,
   delivery:dlv,numero:nmo,barra:brr,caja:cja,
   _n:`<circle r="44" fill="#fffdf8" stroke="${col}" stroke-width="6" filter="url(#fsm)"/>${txt(0,14,String(tk).slice(-2),{z:38,w:700,a:'middle',f:'Space Grotesk,sans-serif'})}`,
   _b:`<path d="M-30-40H30L4-6V30H18V36H-18V30H-4V-6Z" fill="#e8f3f6" stroke="#9fb7bd" stroke-width="2"/><path d="M-22-32H22L2-10Z" fill="${col}" opacity=".8"/><circle cx="16" cy="-44" r="7" fill="#7aa95c"/>`,
   _c:`<rect x="-46" y="-6" width="92" height="40" rx="6" fill="url(#fdk)"/><rect x="-30" y="-44" width="60" height="38" rx="5" fill="#2b2f32"/><rect x="-24" y="-38" width="48" height="26" rx="3" fill="#fbfaf6"/>${txt(0,-21,amt(),{z:9,w:700,a:'middle'})}<rect x="-36" y="8" width="72" height="6" rx="3" fill="#8d959a"/>`};
  const POSL=(()=>{const L=[],scr=`<rect x=".55" y=".55" width="17.9" height="12.3" rx=".9" fill="#fbfaf6"/><rect x=".55" y=".55" width="17.9" height="1.7" rx=".85" fill="#22262a"/><rect x=".55" y="1.6" width="17.9" height=".65" fill="#22262a"/><circle cx="1.6" cy="1.4" r=".38" fill="${col}"/><rect x="2.4" y="1.12" width="3.6" height=".55" rx=".27" fill="#8d959a"/><rect x="15.2" y="1.12" width="2.4" height=".55" rx=".27" fill="#8d959a"/>${[0,1].map(r=>[0,1,2].map(c=>`<g transform="translate(${f1(1.3+c*3.35)} ${f1(3+r*4.4)})"><rect width="3" height="3.9" rx=".45" fill="#ffffff" stroke="#e4ded3" stroke-width=".18"/><rect x=".35" y=".35" width="2.3" height="1.8" rx=".35" fill="${[col,'#e8b04a','#7aa95c','#c9734a','#5a8fb0','#d9cfc0'][r*3+c]}" opacity="${r*3+c===0?1:.85}"/><rect x=".35" y="2.5" width="1.9" height=".38" rx=".19" fill="#6b6a63"/><rect x=".35" y="3.1" width="1.1" height=".32" rx=".16" fill="#b9b2a5"/></g>`).join('')).join('')}<rect x="11.6" y="2.9" width="6.3" height="9.4" rx=".6" fill="#f1ede5"/>${[0,1,2].map(r=>`<rect x="12.1" y="${f1(3.5+r*1.25)}" width="${[3.6,2.8,3.2][r]}" height=".45" rx=".22" fill="#6b6a63"/><rect x="16.4" y="${f1(3.5+r*1.25)}" width="1" height=".45" rx=".22" fill="#2b2e28"/>`).join('')}<path d="M12.1 7.6H17.4" stroke="#d6cfc2" stroke-width=".2" stroke-dasharray=".5 .4"/><rect x="12.1" y="8.2" width="2" height=".55" rx=".27" fill="#2b2e28"/><rect x="15.4" y="8.1" width="2" height=".75" rx=".3" fill="#2b2e28"/><rect x="12.1" y="9.9" width="5.3" height="1.8" rx=".5" fill="${col}"/><rect x="13.6" y="10.6" width="2.3" height=".45" rx=".22" fill="#ffffff"/><rect x=".55" y=".55" width="17.9" height="12.3" rx=".9" fill="url(#rglass)"/>`;
   L.push(cy(-.35,0,0,6.2,.8,'#c9cfd2',{top:'#eef1f2',n:40}),cy(-.35,0,.8,4.8,.25,'#dfe3e5',{top:'#f8f9fa',n:36}));
   L.push(cy(-.35,0,1.05,.85,6.6,'#9aa1a5',{top:'#d5dadc',n:18}),bx(-1.2,0,7.2,1.4,3.2,2.2,'#5a6065',{r:.6,top:'#7d858a'}));
   L.push(bx(-.35,0,8.3,.7,19.4,13.7,'#1f2326',{r:.5,top:'#2e3337'}),fR(.01,9.5,21.8,PLN(19,13.4,col,1.9,scr)));
   void(0)&&L.push(bx(8.5,-9.5,0,5.6,6.4,3.4,'#e6e1d8',{r:1.4,top:'#fbfaf6'}),fl(7.2,-11.2,3.42,`<rect x="0" y="0" width="2.6" height="3.4" rx=".4" fill="#2b2f32"/>`)+fR(8.55,-10.9,7.6,`<path d="M0 4.2V0.6L.4 0L.8 .6L1.2 0L1.6 .6L2 0L2.4 .6V4.2Z" fill="#fbfaf6" stroke="#e4ded3" stroke-width=".1"/><rect x=".4" y="1.4" width="1.4" height=".25" fill="#8d959a"/><rect x=".4" y="2.1" width="1" height=".25" fill="#b9b2a5"/>`));
   return L})();
  ico.gen=(()=>{const L=[],G='#1f2326',GT='#2e3337',
   ui=(w,h,o={})=>{const p=Math.max(.35,w*.04),hb=h*.13;let r=`<rect x="${f1(p)}" y="${f1(p)}" width="${f1(w-2*p)}" height="${f1(h-2*p)}" rx="${f1(Math.min(w,h)*.06)}" fill="#fbfaf6"/><rect x="${f1(p)}" y="${f1(p)}" width="${f1(w-2*p)}" height="${f1(hb)}" rx="${f1(Math.min(w,h)*.06)}" fill="#22262a"/><circle cx="${f1(p+hb*.55)}" cy="${f1(p+hb/2)}" r="${f1(hb*.22)}" fill="${col}"/>`;
    if(o.watch){r+=`<text x="${f1(w/2)}" y="${f1(h*.58)}" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="${f1(h*.2)}" fill="#1b1e19">#0184</text><rect x="${f1(w*.22)}" y="${f1(h*.68)}" width="${f1(w*.56)}" height="${f1(h*.14)}" rx="${f1(h*.07)}" fill="${col}"/>`}
    else{const x0=p+w*.04,cw=(w-2*p)*(o.split?.56:1)-w*.08,rows=o.rows||3;r+=`<text x="${f1(x0)}" y="${f1(p+hb+h*.13)}" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="${f1(h*.085)}" fill="#1b1e19">Mesa 4 · #0184</text>`;for(let k=0;k<rows;k++)r+=`<rect x="${f1(x0)}" y="${f1(p+hb+h*.2+k*h*.1)}" width="${f1(cw*[.7,.5,.6,.45][k%4])}" height="${f1(h*.04)}" rx="${f1(h*.02)}" fill="#8d959a"/><rect x="${f1(x0+cw*.84)}" y="${f1(p+hb+h*.2+k*h*.1)}" width="${f1(cw*.16)}" height="${f1(h*.04)}" rx="${f1(h*.02)}" fill="#2b2e28"/>`;
     r+=`<rect x="${f1(x0)}" y="${f1(h-p-h*.2)}" width="${f1(cw)}" height="${f1(h*.12)}" rx="${f1(h*.05)}" fill="${col}"/>`;
     if(o.split){const sx=p+(w-2*p)*.6;r+=`<rect x="${f1(sx)}" y="${f1(p+hb+h*.06)}" width="${f1((w-2*p)*.36)}" height="${f1(h-2*p-hb-h*.12)}" rx="${f1(h*.04)}" fill="#f1ede5"/>`;for(let k=0;k<4;k++)r+=`<rect x="${f1(sx+w*.03+(k%2)*(w*.16))}" y="${f1(p+hb+h*.12+Math.floor(k/2)*h*.26)}" width="${f1(w*.13)}" height="${f1(h*.2)}" rx="${f1(h*.04)}" fill="${[col,'#e8b04a','#7aa95c','#5a8fb0'][k]}" opacity=".85"/>`}}
    return r+`<rect x="${f1(p)}" y="${f1(p)}" width="${f1(w-2*p)}" height="${f1(h-2*p)}" rx="${f1(Math.min(w,h)*.06)}" fill="url(#rglass)"/>`};
   /* escritorio: monitor, teclado y mouse */
   const yD=-15;
   L.push(cy(-1.2,yD,0,4.6,.6,'#c9cfd2',{top:'#eef1f2',n:36}),cy(-1.2,yD,.6,.8,6.2,'#9aa1a5',{top:'#d5dadc',n:16})+bx(-1.8,yD,5.8,1.2,3,2,'#5a6065',{r:.5,top:'#7d858a'}),bx(-.35,yD,6.6,.7,21,13.6,G,{r:.5,top:GT}),fR(.01,yD+10.5,20.2,PLN(21,13.6,col,2,ui(21,13.6,{split:1,rows:4}))));
   L.push(bx(6.5,yD-1,0,4.2,14,.6,'#e8e4dc',{r:.7,top:'#fbfaf6'})+fl(4.6,yD-7.6,.62,`${Array.from({length:4},(_,r)=>Array.from({length:11},(_,c)=>`<rect x="${f1(.3+r*.95)}" y="${f1(.35+c*1.2)}" width=".75" height="1" rx=".2" fill="${r===0&&c>8?col:'#d9d3c7'}"/>`).join('')).join('')}`),bx(6.8,yD+9,0,2.2,1.4,.7,'#e8e4dc',{r:.6,top:'#fbfaf6'}));
   /* tablet en atril */
   const yT=5;
   L.push(bx(.6,yT,0,2.6,6,.7,'#c9cfd2',{r:.6,top:'#e6e9eb'}),bx(-.3,yT,.7,.6,11.6,8.2,G,{r:.5,top:GT}),fR(.01,yT+5.8,8.9,PLN(11.6,8.2,col,2.3,ui(11.6,8.2,{split:1,rows:2}))));
   /* celular en su base */
   const yP=14.6;
   L.push(bx(.4,yP,0,2.2,3.4,.8,'#c9cfd2',{r:.6,top:'#e6e9eb'}),bx(-.25,yP,.8,.5,4.6,9,G,{r:.7,top:GT}),fR(.01,yP+2.3,9.8,PLN(4.6,9,col,2.5,ui(4.6,9,{rows:3}))));
   /* reloj inteligente en su soporte */
   const yW=20.6;
   L.push(cy(.2,yW,0,1.8,.6,'#c9cfd2',{top:'#e6e9eb',n:24}),bx(-.5,yW,.6,.7,1.6,5.4,'#3a3e41',{r:.4,top:'#4a4f53'}),bx(-.1,yW,1.6,.6,3.4,4,G,{r:.9,top:GT}),fR(.21,yW+1.7,5.6,PLN(3.4,4,col,2.7,ui(3.4,4,{watch:1}))));
   const pq=(x,y)=>{const [u,v]=P(x,y,0);return f1(u)+' '+f1(v)},nodes=[yD,yT,yP,yW].map(y=>{const [u,v]=P(10.5,y,0);return [f1(u),f1(v)]});
   const syn=`<g class="syn"><path d="M${pq(10.5,yW+3)}L${pq(10.5,yD-12)}" fill="none" stroke="${col}" stroke-width=".3" opacity=".55"/><path class="synp" d="M${pq(10.5,yW+3)}L${pq(10.5,yD-12)}" pathLength="1" fill="none" stroke="${col}" stroke-width=".7" stroke-linecap="round"/>${nodes.map(([u,v],k)=>`<g class="syd" style="--k:${k}"><circle cx="${u}" cy="${v}" r=".9" fill="#fbfaf6" stroke="${col}" stroke-width=".35"/><circle cx="${u}" cy="${v}" r=".4" fill="${col}"/></g>`).join('')}</g>`;
   return `<g transform="translate(6 6) scale(2.35)">${PCS(L.map(KW))}${syn}</g>`})();
  const OSI={win:'<rect x="0" y="0" width="5.5" height="5.5" rx=".5"/><rect x="6.5" y="0" width="5.5" height="5.5" rx=".5"/><rect x="0" y="6.5" width="5.5" height="5.5" rx=".5"/><rect x="6.5" y="6.5" width="5.5" height="5.5" rx=".5"/>',
   mac:'<path d="M9.6 6.5c0-1.4 1.1-2.1 1.2-2.1-.7-1-1.7-1.1-2-1.1-.9-.1-1.7.5-2.1.5-.5 0-1.1-.5-1.8-.5-.9 0-1.8.6-2.3 1.4-1 1.7-.3 4.3.7 5.7.5.7 1 1.4 1.7 1.4s1-.4 1.8-.4c.9 0 1.1.4 1.8.4.8 0 1.2-.7 1.7-1.4.5-.8.8-1.5.8-1.6-.1 0-1.5-.6-1.5-2.3zM8.2 2.3c.4-.5.7-1.1.6-1.8-.6 0-1.3.4-1.7.9-.4.4-.7 1.1-.6 1.7.6.1 1.3-.3 1.7-.8z"/>',
   and:'<path d="M1 9.5a5 5 0 0 1 10 0z"/><path d="M3 3.6L1.9 1.8M9 3.6l1.1-1.8" stroke="#2b2e28" stroke-width=".8" stroke-linecap="round" fill="none"/><circle cx="4" cy="7.2" r=".7" fill="#fbfaf6"/><circle cx="8" cy="7.2" r=".7" fill="#fbfaf6"/>',
   lin:'<path d="M6 .6c-1.6 0-2.4 1.4-2.3 3 .1 1.1-.4 2-1.2 3.1-.8 1.1-1.4 2.4-1 3.4.3.8 1.2.9 1.9 1.1.8.2 1.4.6 2.6.6s1.8-.4 2.6-.6c.7-.2 1.6-.3 1.9-1.1.4-1-.2-2.3-1-3.4-.8-1.1-1.3-2-1.2-3.1.1-1.6-.7-3-2.3-3z"/><ellipse cx="6" cy="7.6" rx="1.9" ry="2.9" fill="#fbfaf6"/><circle cx="5.2" cy="3.4" r=".45" fill="#fbfaf6"/><circle cx="6.8" cy="3.4" r=".45" fill="#fbfaf6"/><path d="M5 4.6L6 5.4L7 4.6Z" fill="#e8b04a"/>'},
   OSCHIP=()=>{const t='Multiplataforma',tw=t.length*8.2,iw=4*20,w=tw+iw+50;return `<g transform="translate(0 84)"><rect x="${-w/2}" y="-15" width="${w}" height="30" rx="15" fill="#fffdf8" filter="url(#fsm)"/><circle cx="${-w/2+16}" cy="0" r="5" fill="${col}"/>${txt(-w/2+28+tw/2,5,t,{z:13,w:600,a:'middle'})}<line x1="${-w/2+36+tw}" y1="-8" x2="${-w/2+36+tw}" y2="8" stroke="rgba(22,24,26,.15)"/>${['win','mac','and','lin'].map((k,j)=>`<g transform="translate(${f1(-w/2+44+tw+j*20)} -6)" fill="#2b2e28">${OSI[k]}</g>`).join('')}</g>`};
  const o1=`<g class="ob ob1">${S(0,slab(30,62,7,'#ebe7df','#f6f4ef'))}${S(1,`<g class="fpxg"><g transform="translate(0 -6) scale(1.35)"><g class="${kd==='delivery'?'rid':'bob'}">${ico[kd]||ico.mesa}</g></g></g>`)}${S(2,kd==='gen'?OSCHIP():`<g transform="translate(0 84)"><rect x="${-(chipT(1).length*4.2+28)}" y="-15" width="${chipT(1).length*8.4+56}" height="30" rx="15" fill="#fffdf8" filter="url(#fsm)"/><circle cx="${-(chipT(1).length*4.2+12)}" cy="0" r="5" fill="${col}"/>${txt(6,5,chipT(1),{z:13,w:600,a:'middle'})}</g>`)}</g>`;
  /* 2 · la cocina lo prepara */
  let art='',ART_N=1;{const sT=TZ,sP=PI_;PI_=0;try{art=KW(gen?genDish():A[food](0));{let q=0;art=art.replace(/class="pr" style="--i:\d+"/g,()=>`class="pr" style="--i:${q++}"`);ART_N=Math.max(1,q)}}catch(e){art=''}TZ=sT;PI_=sP}
  const ring=(r)=>`M0 ${-r}A${r} ${r} 0 1 1 -.01 ${-r}`;
  const ensoD='M10-99A99 99 0 1 1 -12 -99';
  const tags=(gen?['Arroz','Salmón','Palta']:(d.ing||[]).slice(0,3)).map((n,j)=>[n,'✓']).concat([['Tiempo','06:40']]);
  const tp=gen?[[-98,-62,-4,-8],[98,-74,30,18],[-98,70,-24,25],[98,84,22,40]]:[[-98,-62,-34,-14],[98,-74,34,-22],[-98,70,-30,30],[98,84,36,34]];
  const o2=`<linearGradient id="fglz" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".82"/><stop offset=".55" stop-color="#fffaf4" stop-opacity=".55"/><stop offset="1" stop-color="#fff6ee" stop-opacity=".42"/></linearGradient><g class="ob ob2" style="--td:${(1.55+ART_N*Math.min(.22,3.4/ART_N)).toFixed(2)}s">${S(0,slab(34,80,7,'#ebe7df','#f6f4ef'))}<g class="fpxg"><g transform="translate(0 ${gen?28:20}) scale(${gen?2.6:1.12})"><g class="paint" style="--st:${Math.min(.22,3.4/ART_N).toFixed(3)}s"><g filter="url(#${gen?'ftexg':'ftex'})">${art}</g></g></g></g>${tags.map(([n,v],k)=>{const [x0,y,ax,ay]=tp[k],w=Math.max(64,(n.length+v.length)*5.4+30),L=x0<0,x=L?Math.max(x0,-125+w/2):Math.min(x0,125-w/2);return `<g class="dtg" style="--k:${k}">${(()=>{const xe=x+(L?w/2:-w/2),sx=Math.sign(xe-ax)||1,dy=y-ay;if(Math.abs(dy)*1.732<=Math.abs(xe-ax)){const mx=ax+sx*Math.abs(dy)*1.732;return lead([[ax,ay],[mx,y],[xe,y]],'dln',col)}const ye=y-Math.sign(dy)*11,ex=ax+sx*Math.abs(ye-ay)*1.732,lo=x-w/2+10,hi=x+w/2-10;if(ex>=lo&&ex<=hi)return lead([[ax,ay],[ex,ye]],'dln',col);const cx=Math.max(lo,Math.min(hi,ex)),my=ye+Math.sign(dy)*0;return lead([[ax,ay],[ax+sx*Math.min(Math.abs(cx-ax),Math.abs(ye-ay)*1.732),ay+Math.sign(dy)*Math.min(Math.abs(cx-ax),Math.abs(ye-ay)*1.732)/1.732],[cx,ye]],'dln',col)})()}<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-11" width="${w}" height="22" rx="11" fill="url(#fglz)" stroke="rgba(22,24,26,.07)" stroke-width="1.6" filter="url(#fsm)"/><rect x="${-w/2+.6}" y="-10.4" width="${w-1.2}" height="20.8" rx="10.4" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width=".8"/>${txt(-w/2+11,3.6,n,{z:8.5,w:600,f:'Space Grotesk,sans-serif'})}${txt(w/2-10,3.6,v,{z:8,w:600,a:'end',c:k===3?col:'#2e8b57'})}</g></g>`}).join('')}</g>`;
  /* 3 · se cobra */
  const o3=`<g class="ob ob3">${S(0,`<g transform="translate(4 40) scale(4.3)">${PCS([KW(bx(1,1,0,10,14,2.6,'#25282b',{r:2.4,top:'#33373b'})),KW(bx(1,1,2.6,9,12.6,1.4,'#3a3e41',{r:2,top:'#4a4f53'}))+fl(-3,-5.2,4.02,`<rect x="0" y="0" width="7.6" height="5" rx=".6" fill="#eef3ec"/><text x="3.8" y="3.3" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="1.9" fill="#1b1e19">${esc(amt())}</text>`)+fl(-3,.6,4.02,`${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${.4+c*2.5}" y="${r*1.9}" width="1.9" height="1.3" rx=".4" fill="${r===2&&c===2?'#2e8b57':'#6b7276'}"/>`).join('')).join('')}`)])}<g class="cdf">${fR(-2.6,8.4,21,PLN(16.8,10.4,col,1.7,`<g transform="scale(.1) translate(84 52)"><rect x="-81" y="-48" width="168" height="104" rx="12" fill="#1b1e21"/><rect x="-84" y="-52" width="168" height="104" rx="12" fill="url(#fcrd)"/><path d="M-84 6Q0-30 84 18V40Q0 0-84 34Z" fill="#ffffff" opacity=".08"/><rect x="-64" y="-22" width="30" height="22" rx="4" fill="url(#fgld)"/><path d="M-56-22V0M-48-22V0M-64-11H-34" stroke="#a77a1c" stroke-width=".8" opacity=".7"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M48-30a14 14 0 0 1 0 20"/><path d="M56-36a22 22 0 0 1 0 32"/></g>${txt(-64,30,'•••• 4821',{z:11,w:600,c:'#fff'})}${txt(64,30,'FRIG',{z:12,w:700,c:'#fff',a:'end',f:'Space Grotesk,sans-serif'})}</g>`))}</g></g>`)}${S(2,`<g transform="translate(0 88)"><rect x="-66" y="-20" width="132" height="40" rx="20" fill="#fffdf8" filter="url(#fsm)"/>${txt(0,8,amt(),{z:21,w:700,a:'middle',f:'Space Grotesk,sans-serif'})}</g>`)}${S(3,`<g transform="translate(72 -58)"><circle class="pls" r="20" fill="none" stroke="#2e8b57" stroke-width="3"/><circle r="20" fill="#2e8b57" filter="url(#fsm)"/><path d="M-8 0l5.5 5.5 11-11" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`)}</g>`;
  /* 4 · se emite la boleta */
  const pdf=(()=>{let r=(k=>()=>{k=(k*48271)%2147483647;return k/2147483647})(3),o='';for(let row=0;row<8;row++){const y=30+row*3.2;o+=`<rect x="-46" y="${y}" width="3" height="2.8" fill="#1d1f1e"/><rect x="-41.6" y="${y}" width="1" height="2.8" fill="#1d1f1e"/><rect x="43" y="${y}" width="3" height="2.8" fill="#1d1f1e"/><rect x="40.4" y="${y}" width="1" height="2.8" fill="#1d1f1e"/>`;for(let x=-39;x<38;){const w=.6+Math.floor(r()*3)*.6;if(r()>.42)o+=`<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="2.8" fill="#1d1f1e"/>`;x+=w+.5}}return o})();
  let bc='';for(let x=-44,j=0;x<4;j++){const w=[1.2,2.4,1,3,1.6,1][j%6];bc+=`<rect x="${f1(x)}" y="40" width="${w}" height="22" fill="#2b2e28"/>`;x+=w+1.4}
  const nt=(()=>{const n=+String(amt()).replace(/\D/g,'')||0,ne=Math.round(n/1.19);return ['$'+ne.toLocaleString('es-CL'),'$'+(n-ne).toLocaleString('es-CL')]})();
  const BL4=`<g>${inky(`<path d="M-56-90H56V86${zig(-56,56,86)}Z" fill="url(#fpap)"/>`,{r:120})}</g>${txt(0,-70,'BOLETA ELECTRÓNICA',{z:8,w:700,a:'middle',ls:'.5'})}${txt(0,-58,'N° 004521',{z:7,c:'#8a857b',a:'middle'})}<path d="M-44-48H44" stroke="#cfc8bb" stroke-dasharray="3 3"/><g class="ln" style="--l:0">${txt(-44,-32,`1 × ${pn.length>9?pn.slice(0,8)+'.':pn}`,{z:7.4,w:600})}${txt(44,-32,amt(),{z:7.4,w:600,a:'end'})}</g><g class="ln" style="--l:1">${txt(-44,-18,'Neto',{z:7,c:'#6b6a63'})}${txt(44,-18,nt[0],{z:7,c:'#6b6a63',a:'end'})}${txt(-44,-6,'IVA 19%',{z:7,c:'#6b6a63'})}${txt(44,-6,nt[1],{z:7,c:'#6b6a63',a:'end'})}</g><path d="M-44 6H44" stroke="#cfc8bb" stroke-dasharray="3 3"/><g class="ln" style="--l:2">${txt(-44,24,'Total',{z:9,w:600})}${txt(44,24,amt(),{z:12,w:700,a:'end',f:'Space Grotesk,sans-serif'})}</g><g class="bcd">${pdf}</g>${txt(0,64,'Timbre Electrónico SII',{z:5.6,w:600,a:'middle',c:'#2b2e28'})}${txt(0,72,'Res. 80/2014 · Verifique en sii.cl',{z:4.4,a:'middle',c:'#8a857b'})}`;
  const ARQ=(()=>{const zA=-34,zB=-4,zC=26;
   const term=bx(0,0,zA,6,6,1.4,'#2b2e31',{r:.8,top:'#3a3e41'})+bx(-.9,0,zA+1.4,.6,5.2,3.6,'#25282b',{r:.4,top:'#3a3e41'})+fR(-.58,2.4,zA+4.8,`<rect x=".2" y=".2" width="4.4" height="3" rx=".3" fill="#fbfaf6"/><rect x=".7" y=".8" width="2.4" height=".4" rx=".2" fill="#8d959a"/><rect x=".7" y="1.6" width="1.6" height=".4" rx=".2" fill="#8d959a"/><rect x=".7" y="2.4" width="3.4" height=".5" rx=".25" fill="${col}"/>`);
   const srv=[0,1,2].map(k=>bx(0,0,zB+k*1.9,6.4,6.4,1.6,'#2b2e31',{r:.7,top:'#3d4246'})).join('')+[0,1,2].map(k=>fL(-3.2,3.2,zB+k*1.9+1.15,`<circle cx="1.1" cy=".4" r=".32" fill="${col}"/><circle cx="2.1" cy=".4" r=".32" fill="#3fae6e"/><rect x="3.4" y=".2" width="2.4" height=".35" rx=".17" fill="#5a6065"/>`)).join('');
   const sii=bx(0,0,zC,5.6,5.6,3.2,'#dfe5ee',{r:.6,top:'#f3f6fa'})+bx(0,0,zC+3.2,6.2,6.2,.7,'#c3cddb',{r:.4,top:'#e7ecf3'});
   const ln=(z1,z2)=>`M0 ${f1(-z1)}L0 ${f1(-z2)}`;
   const lbl=(z,a,b)=>`${txt(0,f1(-z+9.5),a,{z:2.6,w:700,a:'middle',c:'#5e5952',ls:'.3'})}${b?txt(0,f1(-z+12.6),b,{z:2.2,w:600,a:'middle',c:'#8a857b',ls:'.25'}):''}`;
   return `<g class="arq" transform="translate(-100 4) scale(2.5)"><g class="arl" fill="none" stroke="${col}" stroke-width=".35" stroke-opacity=".55" stroke-dasharray=".8 .9"><path d="${ln(zA+7,zB-14)}"/><path d="${ln(zB+7,zC-14)}"/></g><g class="arp" fill="none" stroke="${col}" stroke-width=".9" stroke-linecap="round"><path class="arp0" d="${ln(zA+7,zB-14)}" pathLength="1"/><path class="arp1" d="${ln(zB+7,zC-14)}" pathLength="1"/></g>${PCS([KW(term),KW(srv),KW(sii)])}${lbl(zA,'VENTA')}${lbl(zB,'FRIG','FIRMA DIGITAL')}${lbl(zC,'SII','BOLETA ACEPTADA')}</g>`})();
  const o4=`<g class="ob ob4">${S(2,ARQ)}${S(0,`<g transform="translate(-4 70) scale(4.4)">${PCS([KW(bx(0,0,0,13,17,6,'#e6e1d8',{r:2.4,top:'#fbfaf6'}))+fl(-.8,-7.3,6.02,`<rect x="0" y="0" width="1.6" height="14.6" rx=".6" fill="#3a3e41"/>`)+KW(cy(4.6,-6.6,6,.7,.4,'#2e8b57',{top:'#3fae6e',n:12}))])}<g class="tkp3">${fR(.1,6.7,28.2,PLN(13.4,21.4,col,1.8,`<g transform="scale(.12) translate(56 90)">${BL4}</g>`))}</g></g>`)}${S(1,`<g transform="translate(-4 70) scale(4.4)">${fR(.1,6.7,28.2,`<g transform="scale(.12) translate(56 90)"><g transform="translate(16 -40) rotate(-9)" class="sii"><g class="sst"><mask id="fsim" maskUnits="userSpaceOnUse" x="-90" y="-60" width="180" height="120"><circle class="simc" cx="-10" cy="0" r="80" fill="#fff" filter="url(#fbld)"/></mask><g><g filter="url(#fseal)" style="mix-blend-mode:multiply"><rect x="-46" y="-19" width="92" height="38" rx="5" fill="none" stroke="#1f4f99" stroke-width="2.6"/><rect x="-41.5" y="-14.5" width="83" height="29" rx="3" fill="none" stroke="#1f4f99" stroke-width="1"/>${txt(0,1,'ACEPTADO',{z:13,w:700,a:'middle',c:'#1f4f99',f:'Space Grotesk,sans-serif',ls:'1.6'})}${txt(0,10.6,'SII · BOLETA 004521',{z:5.2,w:700,a:'middle',c:'#1f4f99',ls:'1'})}<path d="M-34 -8.6H34" stroke="#1f4f99" stroke-width=".7"/></g></g>${[[-52,-14,1.4],[50,12,1.1],[44,-20,.8],[-48,18,1],[56,-4,.7]].map(([x,y,r],k)=>`<circle class="sspl" style="--k:${k}" cx="${x}" cy="${y}" r="${r}" fill="#1f4f99" opacity=".7"/>`).join('')}</g></g></g>`)}</g>`)}</g>`;
  /* 5 · se descuenta el inventario */
  const ig=ingList(),pos=[[-66,-58],[66,-58],[0,80]];
  const lv=(!gen&&d.lv&&d.lv.length>=3)?d.lv:[[78,75],[64,62],[90,88]],cpos=[[-80,-36],[0,-92],[80,-36]];
  const ipos=[[-58,44],[0,66],[58,44]];
  const o5=`<g class="ob ob5">${ig.map((n,j)=>{const [px,py]=ipos[j];return S(j*.45,`<g class="fpxg"><g transform="translate(${px} ${py})"><g class="pln" style="--pd:${f1(1.3+j*.45)}s"><path class="plw" d="M0 -6L30 11L0 28L-30 11Z" pathLength="1" fill="none" style="stroke:${col};stroke-width:.6"/><g class="plc"><g transform="scale(1.6)" filter="url(#ftex)">${ingArt(ingIx(n,j))}</g></g></g></g></g>`)}).join('')}${S(2,`<g transform="translate(0 108)"><rect x="-52" y="-10" width="104" height="20" rx="10" fill="#16181a"/>${txt(0,3.4,`Receta · 1 ${pn.length>11?pn.slice(0,10)+'.':pn}`,{z:7.6,w:600,a:'middle',c:'#fbfaf6'})}</g>`)}${ig.map((n,j)=>{const [px,py]=ipos[j];const w=Math.max(96,n.length*5.6+68),x=cpos[j][0]===0?0:Math.sign(cpos[j][0])*Math.min(Math.abs(cpos[j][0]),126-w/2),y=cpos[j][1],hh=42,ix=-w/2+19,[a0,a1]=lv[j]||[80,77],bw=w-60;
   return `${(()=>{const sy=py-22,ey=y+hh/2,my=Math.max(ey,sy-Math.abs(x-px)/1.732);return lead([[px,sy],[x,my],[x,ey]],'ln5',col,'--j:'+j)})()}<g transform="translate(${x} ${y})" style="--j:${j}"><g class="cb5"><rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="12" fill="url(#fglz)" stroke="rgba(22,24,26,.07)" stroke-width="1.6" filter="url(#fsm)"/><rect x="${-w/2+.6}" y="${-hh/2+.6}" width="${w-1.2}" height="${hh-1.2}" rx="11.4" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width=".8"/><circle cx="${ix}" cy="0" r="12.5" fill="${cl}" opacity=".55"/>${txt(ix+18,-3,n,{z:9.5,w:600,f:'Space Grotesk,sans-serif'})}<rect x="${ix+18}" y="5" width="${bw}" height="3.2" rx="1.6" fill="#ece6da"/><rect class="lvf" x="${ix+18}" y="5" width="${f1(bw*a0/100)}" height="3.2" rx="1.6" fill="${col}" style="--k:${(a1/a0).toFixed(3)}"/>${txt(w/2-8,-3,`${a1}%`,{z:6.5,w:600,a:'end',c:'#8a857b'})}</g><g class="m1"><rect x="${w/2-26}" y="${-hh/2-9}" width="24" height="15" rx="7.5" fill="#16181a"/>${txt(w/2-14,-hh/2+1.6,'−1',{z:8,w:700,a:'middle',c:'#fbfaf6'})}</g><g class="fly" style="--fx:${f1(px-x-ix)}px;--fy:${f1(py-y)}px"><g transform="translate(${ix} 0) scale(.5)">${ingArt(ingIx(n,j))}</g></g></g>`}).join('')}</g>`;
  /* 6 · se vuelve una cifra del día */
  const hs=[38,52,44,66,58,80,104];
  const o6=`<g class="ob ob6">${S(0,`${txt(-84,-80,'VENTAS DE HOY',{z:7,w:600,c:'#8a857b',ls:'.6'})}${txt(-84,-54,gen?'$486.300':'$'+(486300+(+String(d.tot).replace(/\D/g,'')||0)).toLocaleString('es-CL').replace(/,/g,'.'),{z:24,w:700,f:'Space Grotesk,sans-serif'})}`)}${S(1,`<g transform="translate(24 70) scale(3.5)">${PCS([cy(-.35,0,0,6,.8,'#c9cfd2',{top:'#eef1f2',n:40}),cy(-.35,0,.8,.85,6.8,'#9aa1a5',{top:'#d5dadc',n:18})+bx(-1.2,0,7.2,1.4,3.4,2.2,'#5a6065',{r:.6,top:'#7d858a'}),bx(-.35,0,8.2,.7,25.2,16.6,'#1f2326',{r:.5,top:'#2e3337'})].map(KW))}<g class="fch">${fR(.01,12.5,24.7,PLN(25,16.4,col,1.8,(()=>{const X=k=>f1(2.6+k*3.3),Y=h=>f1(13.2-h/104*9.2),pts=hs.map((h,k)=>[X(k),Y(h)]),ln='M'+pts.map(p=>p.join(' ')).join('L');return `<rect x=".6" y=".6" width="23.8" height="15.2" rx=".9" fill="#fbfaf6"/>${[5,8,11].map(y=>`<path d="M2 ${y}H23" stroke="#ece6db" stroke-width=".18"/>`).join('')}<path class="far6" d="${ln}L${pts[6][0]} 13.6L${pts[0][0]} 13.6Z" fill="${col}" opacity=".14"/><path class="fln6" d="${ln}" pathLength="1" fill="none" stroke="${col}" stroke-width=".55" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(([x,y],k)=>`<circle class="fdt6" style="--k:${k}" cx="${x}" cy="${y}" r="${k===6?.75:.42}" fill="${k===6?col:'#ffffff'}" stroke="${col}" stroke-width=".28"/>`).join('')}${['12','14','16','18','20','22','hoy'].map((t,k)=>`<text x="${X(k)}" y="15" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="1.05" font-weight="${k===6?700:500}" fill="${k===6?col:'#9a9286'}">${t}</text>`).join('')}<text x="2" y="2.9" font-family="IBM Plex Mono,monospace" font-size="1.1" font-weight="600" fill="#8a857b" letter-spacing=".15">VENTAS POR HORA</text><rect x=".6" y=".6" width="23.8" height="15.2" rx=".9" fill="url(#rglass)"/>`})()))}</g></g>`)}${S(5,`<g transform="translate(58 -78)"><g class="bnc"><rect x="-30" y="-11" width="60" height="22" rx="11" fill="${col}"/>${txt(0,3.8,'+1 venta',{z:8.6,w:700,a:'middle',c:'#fff'})}</g></g>`)}</g>`;
  const pc=[[-69,-69],[69,-69],[69,69],[-69,69]].map(([x,y])=>P(x,y,0)),pp=a=>'M'+a.map(([u,v])=>f1(u)+' '+f1(v+52)).join('L')+'Z';
  let dots='';for(let x=-60;x<=60;x+=12)for(let y=-60;y<=60;y+=12){const [u,v]=P(x,y,0);dots+=`M${f1(u)} ${f1(v+52)}h0`}
  const plate=`<g class="plate bld"><path class="pl-sh" d="${pp(pc.map(([u,v])=>[u,v+12]))}" fill="#2b2117" opacity=".1" filter="url(#fsm)"/><mask id="fplm" maskUnits="userSpaceOnUse" x="-200" y="-120" width="400" height="320"><circle class="plm" cx="0" cy="52" r="150" fill="#fff" filter="url(#fbr)"/></mask><g class="pl-sd"><path d="${pp([pc[3],pc[2],[pc[2][0],pc[2][1]+8],[pc[3][0],pc[3][1]+8]])}" fill="${sh(col,1.45)}"/><path d="${pp([pc[2],pc[1],[pc[1][0],pc[1][1]+8],[pc[2][0],pc[2][1]+8]])}" fill="${sh(col,1.25)}"/></g><g class="pl-tp"><path d="${pp(pc)}" fill="${sh(col,1.86)}"/><path d="${pp(pc)}" fill="url(#pseig)" opacity=".85" filter="url(#fgr)" mask="url(#fplm)"/><path class="pl-st" d="${pp(pc.map(([u,v])=>[u*.9,v*.9]))}" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="5 4" opacity=".85"/></g><path class="pl-ol" d="${pp(pc)}" pathLength="1" fill="none" stroke="#1d1f1e" stroke-width="1.1" opacity=".5"/><path d="${pp(pc)}" fill="none" stroke="#ffffff" stroke-width="1" opacity=".7"/><g class="rpl"><ellipse cx="0" cy="52" rx="46" ry="26.5" fill="none" stroke="#ffffff" stroke-width="1.6"/><ellipse cx="0" cy="52" rx="46" ry="26.5" fill="none" stroke="${col}" stroke-width="1" style="--r:1"/></g><ellipse class="plt" cx="-10" cy="44" rx="78" ry="38" fill="url(#fplt)"/></g>`;
  const ix=[...new Set([...(gen?[]:(d.ing||[]).map((n,j)=>ingIx(n,j))),11,2,0,1,7,13,6,8])].slice(0,8);
  const fing=`<g class="fing">${ix.map((n,j)=>{const a=j/ix.length*Math.PI*2+.4,far=j%2,r=far?128:116,x=Math.cos(a)*r,y=Math.sin(a)*r*.8-4,sc=far?1.3:1.9;return `<g transform="translate(${f1(x)} ${f1(y)})"><g class="fip" style="--d:${j}"><g class="hi${far?' far':''}" style="--t:${(9+j*.8).toFixed(1)}s;--d:${(-j*1.3).toFixed(1)}s;--dx:${(j%3-1)*5}px;--dy:${(j%2?4:-4)}px;--r:${(j%2?10:-10)}deg"><g transform="scale(${sc})" opacity="${far?.55:.95}">${ingArt(n)}</g></g></g></g>`}).join('')}</g>`;
  const WD=['#0184','KDS','PEDIDO','19:40','CAJA','DTE','STOCK','+1','IVA','ARQUEO','LISTO','MESA 4'];
  const WP=[[-124,-118,'start','KDS'],[124,-118,'end','DTE'],[-124,124,'start','#0184'],[124,124,'end','19:40']];
  const words=`<g class="fwd" font-family="IBM Plex Mono,monospace" font-size="6" font-weight="600" letter-spacing=".8" fill="${col}">${WP.map(([x,y,a,w])=>`<text x="${x}" y="${y}" text-anchor="${a}">${w}</text>`).join('')}</g>`;
  const offb=`<g class="offb"><rect x="-70" y="-18" width="140" height="36" rx="18" fill="#16181a"/>${txt(0,6,'Módulo inactivo',{z:12,w:600,a:'middle',c:'#fbfaf6'})}</g>`;
  const SX=150,strip=`<g class="strip"><rect x="-122" y="-98" width="${244+6*SX}" height="204" fill="url(#pseig)" opacity=".09"/><g stroke="#e2dacb" stroke-width=".4" opacity=".45">${Array.from({length:Math.ceil((244+6*SX)/24)+1},(_,k)=>`<path d="M${-122+k*24} -98V106"/>`).join('')}${Array.from({length:9},(_,k)=>`<path d="M-122 ${-98+k*24}H${122+6*SX}"/>`).join('')}</g><g stroke="#8a7f6c" stroke-width=".5" opacity=".7">${Array.from({length:Math.ceil((244+6*SX)/6)},(_,k)=>`<path d="M${-122+k*6} -97.5v${k%5?2:4}"/>`).join('')}</g></g>`;
  const ruler=`<clipPath id="fsrc"><rect x="-122" y="106" width="244" height="24"/></clipPath><g clip-path="url(#fsrc)"><g class="strip"><path d="M-122 111H${122+6*SX}" stroke="${col}" stroke-width=".7" opacity=".45"/>${STEPS.map((x,k)=>`<g transform="translate(${k*SX} 111)"><path d="M0-4V4" stroke="${col}" stroke-width="1.4"/><circle r="2.2" fill="${col}"/><text x="0" y="12" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="6" font-weight="600" letter-spacing=".8" fill="#8a857b">${String(k+1).padStart(2,'0')} ${esc(x.l.toUpperCase())}</text></g>`).join('')}</g></g>`;
  const reg=[[-114,-90,1,1],[114,-90,-1,1],[-114,98,1,-1],[114,98,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y+b*7}V${y}H${x+a*7}" fill="none" stroke="#b8b0a2" stroke-width=".8"/>`).join('');
  const roll=(x,c)=>`<g class="${c}"><rect x="${x-5}" y="-108" width="10" height="224" rx="5" fill="url(#frol)"/><clipPath id="frc${c}"><rect x="${x-5}" y="-108" width="10" height="224" rx="5"/></clipPath><g clip-path="url(#frc${c})"><g class="rls">${Array.from({length:30},(_,k)=>`<path d="M${x-5} ${-120+k*8}q5 ${k%2?1.4:-1.4} 10 0" fill="none" stroke="#5e3b20" stroke-width=".5" opacity=".35"/>`).join('')}</g></g><rect x="${x-4}" y="-118" width="8" height="10" rx="2" fill="url(#frol)"/><rect x="${x-4}" y="116" width="8" height="10" rx="2" fill="url(#frol)"/><ellipse cx="${x}" cy="-118" rx="4" ry="1.4" fill="${sh(col,1.5)}"/><ellipse cx="${x}" cy="126" rx="4" ry="1.4" fill="${col}"/><rect x="${x-5.5}" y="-107" width="11" height="1.6" fill="${col}"/><rect x="${x-5.5}" y="113" width="11" height="1.6" fill="${col}"/></g>`;
  const hk=STEPS.map((x,k)=>`<g class="hk hk${k}" transform="translate(104 -80) rotate(-6)"><rect x="-9" y="-9" width="18" height="18" rx="2" fill="none" stroke="#c8402e" stroke-width="1.4" opacity=".85"/><text y="3.4" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="9" font-weight="700" fill="#c8402e" opacity=".85">${String(k+1).padStart(2,'0')}</text></g>`).join('');
  const rnd=(k=>()=>{k=(k*16807)%2147483647;return k/2147483647})(7);
  const edge=(y,dir)=>{const a=[];for(let x=-122;x<=122;x+=4)a.push([x,y+(rnd()-.5)*2.2+(rnd()<.12?dir*1.8:0)]);return a};
  const pth='M'+[...edge(-98,1),...edge(106,-1).reverse()].map(([x,y])=>x+' '+f1(y)).join('L')+'Z';
  const wear=[[-70,-60,46,.07],[60,40,58,.06],[-30,70,40,.05],[96,-70,30,.06],[-104,20,34,.07]].map(([x,y,r,o])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#fstn)" opacity="${o*.8}"/>`).join('');
  const crease=[-44,46].map(x=>`<path d="M${x} -98V106" stroke="#ffffff" stroke-width="1.6" opacity=".55"/><path d="M${x+1.4} -98V106" stroke="#a89878" stroke-width=".6" opacity=".22"/>`).join('');
  const brush=(y,s0)=>{const r2=(k=>()=>{k=(k*16807)%2147483647;return k/2147483647})(s0);const up=[],dn=[];for(let x=-112;x<=112;x+=6){const t=(x+112)/224,w=.5+1.8*Math.sin(Math.PI*Math.min(1,t*1.15))*(.6+r2()*.5);up.push([x,y-w/2+(r2()-.5)*.6]);dn.push([x,y+w/2+(r2()-.5)*.6])}return `<path d="M${[...up,...dn.reverse()].map(([a,b])=>f1(a)+' '+f1(b)).join('L')}Z" fill="#3a2c1c" opacity=".38" filter="url(#fdry)"/>`};
  const wash=`<g class="wsh"><path d="M-74 -8C-80-52-30-78 10-70C58-62 86-30 80 10C76 52 40 74-6 70C-50 66-70 34-74-8Z" fill="${col}" opacity=".13" filter="url(#fwsh)"/><path d="M-40 30C-30 6 4 0 26 10C44 18 46 40 28 50C6 60-30 52-40 30Z" fill="${col}" opacity=".08" filter="url(#fwsh)"/></g>`;
  const W=(v,k)=>v;
  const BLD=`<filter id="fbld" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="4" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="7"/></filter>${[0,1,2,3,4,5,6].map(k=>`<mask id="fbm${k}" maskUnits="userSpaceOnUse" x="-260" y="-260" width="520" height="520"><circle class="bmc bm${k}" cx="0" cy="8" r="0" fill="#fff" filter="url(#fbld)"/></mask>`).join('')}<mask id="fbmw" maskUnits="userSpaceOnUse" x="-260" y="-260" width="520" height="520"><circle class="bmw" cx="0" cy="8" r="0" fill="#fff" filter="url(#fbld)"/></mask>`;
  const inkt=`<g class="inkb" pointer-events="none"><g class="vbp" transform="translate(0 34)">${(()=>{const c=13,N=6,pq=(x,y)=>{const [u,v]=P(x,y,0);return f1(u)+' '+f1(v)};let g='';for(let k=-N;k<=N;k++){g+=`<path class="vgl" style="--g:${Math.abs(k)}" d="M${pq(k*c,-N*c)}L${pq(k*c,N*c)}M${pq(-N*c,k*c)}L${pq(N*c,k*c)}" pathLength="1"/>`}return `<mask id="fbpm" maskUnits="userSpaceOnUse" x="-140" y="-80" width="280" height="160"><rect x="-140" y="-80" width="280" height="160" fill="url(#fbpg)"/></mask><radialGradient id="fbpg"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><g mask="url(#fbpm)" fill="none" stroke="${col}" stroke-width=".45">${g}<g class="vgr">${[[-4,-2,0],[-2,3,3],[1,-4,6],[3,1,2],[-5,2,5],[4,-1,4],[0,4,1],[-1,-5,3],[5,3,0],[-3,-4,2],[2,5,5]].map(([a,b,r],k)=>fl(a*c+c*.2,b*c+c*.1,0,`<path class="vrn" style="--g:${k};stroke-width:.75" d="${RUNE[r].p}" pathLength="1" transform="scale(${f1(c*.07)})" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3"/>`)).join('')}</g></g><g class="vsc"><path d="M${pq(-34,-34)}L${pq(34,-34)}L${pq(34,34)}L${pq(-34,34)}Z" fill="${col}" fill-opacity=".05" stroke="${col}" stroke-width=".6" stroke-opacity=".45"/></g>`})()}</g><g class="vru">${RUNE.map((r,k)=>`<g class="vr vr${k}" transform="translate(-36 -108) scale(7.2)"><path class="vrc" d="${r.p}" pathLength="1" fill="none" stroke="#1b1e19" stroke-width=".55" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3"/><path class="vrg" d="${r.p}" pathLength="1" fill="none" stroke="#ff9a4d" stroke-width="1.1" stroke-linecap="butt" stroke-linejoin="miter" filter="url(#fglow)"/><path class="vre" d="${r.p}" pathLength="1" fill="none" stroke="#ffd2a0" stroke-width=".45" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="3"/></g>`).join('')}</g><g class="vfr"><path class="vh1" d="M0.0 -122.0L107.4 -60.0L107.4 64.0L0.0 126.0L-107.4 64.0L-107.4 -60.0Z" pathLength="1" fill="none" stroke="#1b1e19" stroke-opacity=".12" stroke-width=".7" stroke-linejoin="round"/><path class="vh2" d="M0.0 -112.0L98.7 -55.0L98.7 59.0L0.0 116.0L-98.7 59.0L-98.7 -55.0Z" pathLength="1" fill="none" stroke="#1b1e19" stroke-opacity=".08" stroke-width=".5" stroke-dasharray=".006 .012"/>${[0,1,2,3,4,5].map(k=>{const a=(k*60-90)*Math.PI/180,x=f1(124*Math.cos(a)),y=f1(2+124*Math.sin(a));return `<rect class="vnd" style="--k:${k}" x="${x-2}" y="${y-2}" width="4" height="4" rx=".6" fill="${k%2?'#1b1e19':col}" opacity="${k%2?.25:.7}" transform="rotate(45 ${x} ${y})"/>`}).join('')}</g><g class="vem">${[[-34,-8,2.2],[-14,2,1.6],[6,-4,2.4],[22,6,1.8],[38,-6,1.5],[-4,10,1.4],[14,-12,1.2]].map(([x,y,r],k)=>`<rect style="--k:${k};--ex:${(k%2?1:-1)*(4+k*2)}px" x="${x}" y="${y+40}" width="${r*1.6}" height="${r*1.6}" rx=".4" fill="${k%3?'#ee9e70':col}"/>`).join('')}</g><g><g class="ib1"><circle cx="0" cy="8" r="104" fill="url(#fpool)"/></g></g><g class="idrop"><path class="idr" d="M0 -10C3.6 -4 6 -0.4 6 3.2A6 6 0 0 1 -6 3.2C-6 -0.4 -3.6 -4 0 -10Z" fill="url(#fidg)" transform="translate(0 2)"/><ellipse class="idh" cx="-2" cy="2" rx="1.4" ry="2.4" fill="#ffffff" opacity=".7" transform="translate(0 2)"/></g><g class="irng"><circle cx="0" cy="8" r="30" fill="none" stroke="${col}" stroke-width="1" opacity=".6"/><circle cx="0" cy="8" r="18" fill="none" stroke="#3a3d38" stroke-width=".6" opacity=".4"/></g><g class="ispl">${[[-30,-18,2.4],[28,-22,2],[-42,4,1.6],[44,2,1.8],[-16,-30,1.4],[14,-34,1.6],[0,-26,1.2]].map(([dx,dy,r],k)=>`<circle style="--dx:${dx}px;--dy:${dy}px;--k:${k}" cx="0" cy="6" r="${r}" fill="${sh(col,.5)}"/>`).join('')}</g><g class="ibld"><circle cx="0" cy="8" r="14" fill="${sh(col,.55)}" opacity=".55" filter="url(#fwsh)"/></g></g>`;
  const roll3=(x,c)=>`<g class="${c}"><image href="${SCRR}" x="${x-8}" y="-130" width="16" height="260"/><rect x="${x-6}" y="-108.4" width="12" height="1.6" fill="${col}" opacity=".9"/><rect x="${x-6}" y="114.6" width="12" height="1.6" fill="${col}" opacity=".9"/></g>`;
  const scroll=`<g class="scw bld"><clipPath id="fscp"><rect x="-122" y="-98" width="244" height="204"/></clipPath><mask id="fsum" maskUnits="userSpaceOnUse" x="-140" y="-140" width="280" height="290"><rect class="sum" x="-126" y="-130" width="252" height="270" fill="#fff"/></mask><g class="ppr" mask="url(#fsum)"><path d="${pth}" fill="#3b2a14" opacity=".2" filter="url(#fsft)" transform="translate(5 10)"/><clipPath id="fsdk"><path d="${pth}"/></clipPath><image href="${SCRP}" x="-130" y="-130" width="260" height="260" clip-path="url(#fsdk)"/><g clip-path="url(#fscp)" style="mix-blend-mode:multiply">${strip}${wash}</g><g clip-path="url(#fscp)"><rect class="swp" x="-200" y="-110" width="70" height="230" fill="url(#fswp)" transform="skewX(-18)" style="mix-blend-mode:soft-light"/></g><g class="bru" style="mix-blend-mode:multiply">${brush(-93,5)}${brush(101,9)}</g>${txt(-112,-82,'FRIG · FLUJO DE OPERACIÓN',{z:4.6,w:600,c:'#9b9282',ls:'.9'})}${reg}${hk}${ruler}</g>${roll3(-126,'rl')}${roll3(126,'rr')}<g class="cord"><path d="M-126 -118C-134 -100 -138 -70 -133 -46" fill="none" stroke="${col}" stroke-width="1.3" stroke-linecap="round"/><path d="M-126 -118C-131 -96 -131 -74 -128 -58" fill="none" stroke="${sh(col,.7)}" stroke-width=".9" stroke-linecap="round" opacity=".8"/><g transform="translate(-133 -46)"><circle r="2.2" fill="${sh(col,.8)}"/><path d="M-2.4 1.4L-3.2 13M-1 2L-1.2 14M1 2L1.2 14M2.4 1.4L3.2 13" stroke="${col}" stroke-width=".9" stroke-linecap="round"/></g></g></g>`;
  const SDEF=`<radialGradient id="fstn"><stop offset="0" stop-color="#b08a52" stop-opacity=".9"/><stop offset=".6" stop-color="#c8a670" stop-opacity=".35"/><stop offset="1" stop-color="#c8a670" stop-opacity="0"/></radialGradient><radialGradient id="fpwm" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#fffaf0" stop-opacity="0"/><stop offset="1" stop-color="#e3cfa6" stop-opacity=".22"/></radialGradient><linearGradient id="fcrl" x1="0" x2="1"><stop offset="0" stop-color="#3b2a14" stop-opacity=".28"/><stop offset=".05" stop-color="#3b2a14" stop-opacity=".06"/><stop offset=".09" stop-color="#ffffff" stop-opacity=".18"/><stop offset=".13" stop-color="#ffffff" stop-opacity="0"/><stop offset=".87" stop-color="#ffffff" stop-opacity="0"/><stop offset=".91" stop-color="#ffffff" stop-opacity=".18"/><stop offset=".95" stop-color="#3b2a14" stop-opacity=".06"/><stop offset="1" stop-color="#3b2a14" stop-opacity=".28"/></linearGradient><filter id="fmat" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0" result="ga"/><feComposite in="ga" in2="SourceGraphic" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="multiply"/></filter><filter id="fsmi" x="-15%" y="-60%" width="130%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".022 .05" numOctaves="3" seed="21" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5" result="g"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.9 1.35" result="ga"/><feComposite in="d" in2="ga" operator="in" result="c"/><feGaussianBlur in="c" stdDeviation=".5"/></filter><filter id="fsft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter><filter id="fwsh" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.6" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="8" result="g"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.4 1.3" result="ga"/><feComposite in="b" in2="ga" operator="in"/></filter><filter id="fdry" x="-5%" y="-60%" width="110%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".05 .9" numOctaves="2" seed="13" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3 2.1" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feTurbulence type="fractalNoise" baseFrequency=".2" numOctaves="1" seed="2" result="n2"/><feDisplacementMap in="c" in2="n2" scale="1.4"/></filter><filter id="ffib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .035" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .3 0 0 0 -2.2 1.25"/></filter>`;
  return `<svg class="fsv" viewBox="-130 -130 260 260" role="img" aria-label="El pedido en este paso"><defs>${defs}${RDEFS}${[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('')}${SDEF}${BLD}<filter id="ftex" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale=".8" diffuseConstant="1" lighting-color="#ffffff" result="d"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting><feComponentTransfer in="d" result="d2"><feFuncR type="linear" slope=".22" intercept=".8"/><feFuncG type="linear" slope=".22" intercept=".8"/><feFuncB type="linear" slope=".22" intercept=".8"/></feComponentTransfer><feBlend in="SourceGraphic" in2="d2" mode="multiply" result="t"/><feSpecularLighting in="n" surfaceScale="2" specularConstant=".45" specularExponent="18" lighting-color="#fff4e2" result="s"><feDistantLight azimuth="225" elevation="55"/></feSpecularLighting><feComposite in="s" in2="SourceGraphic" operator="in" result="sm"/><feComposite in="t" in2="sm" operator="arithmetic" k2="1" k3=".18" result="t2"/><feComposite in="t2" in2="SourceGraphic" operator="in"/></filter><filter id="ftexg" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="2.1" numOctaves="2" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale=".8" diffuseConstant="1" lighting-color="#ffffff" result="d"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting><feComponentTransfer in="d" result="d2"><feFuncR type="linear" slope=".22" intercept=".8"/><feFuncG type="linear" slope=".22" intercept=".8"/><feFuncB type="linear" slope=".22" intercept=".8"/></feComponentTransfer><feBlend in="SourceGraphic" in2="d2" mode="multiply" result="t"/><feSpecularLighting in="n" surfaceScale="2" specularConstant=".45" specularExponent="18" lighting-color="#fff4e2" result="s"><feDistantLight azimuth="225" elevation="55"/></feSpecularLighting><feComposite in="s" in2="SourceGraphic" operator="in" result="sm"/><feComposite in="t" in2="sm" operator="arithmetic" k2="1" k3=".18" result="t2"/><feComposite in="t2" in2="SourceGraphic" operator="in"/></filter><filter id="fpx" x="-8%" y="-8%" width="116%" height="116%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse"><feFlood x="1" y="1" width="1" height="1" flood-color="#000"/><feComposite width="2.2" height="2.2"/><feTile result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/><feMorphology operator="dilate" radius="1.1"/></filter><radialGradient id="fkey" cx=".38" cy=".3" r=".7"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><radialGradient id="fpool"><stop offset="0" stop-color="${col}" stop-opacity=".16"/><stop offset=".7" stop-color="${col}" stop-opacity=".05"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><radialGradient id="fidg" cx=".35" cy=".55" r=".75"><stop offset="0" stop-color="${sh(col,.9)}"/><stop offset=".6" stop-color="${sh(col,.5)}"/><stop offset="1" stop-color="${sh(col,.32)}"/></radialGradient><linearGradient id="frol" x1="0" x2="1"><stop offset="0" stop-color="#7a4e2c"/><stop offset=".3" stop-color="#d8a56c"/><stop offset=".5" stop-color="#b98349"/><stop offset="1" stop-color="#5e3b20"/></linearGradient><linearGradient id="fswp" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>${inkt}<g class="objs" transform="translate(0 2) scale(.9)">${W(o0,0)}${W(o1,1)}${W(o2,2)}${W(o3,3)}${W(o4,4)}${W(o5,5)}${W(o6,6)}</g><g class="klt" pointer-events="none"><circle cx="-40" cy="-60" r="150" fill="url(#fkey)" style="mix-blend-mode:soft-light"/></g>${offb}</svg>`}
 function fsText(i){const t=stepText(i),o=isOn(i),b=BN();
  const mn=esc(gen&&i===1?'Multiplataforma':FSI[i]);const sw=i===0?`<div class="fsw"><span class="swl"><b>${mn}</b> · módulo base, siempre activo</span></div>`:`<div class="fsw"><button type="button" class="sw" data-mod="${i}" aria-pressed="${o}" aria-label="${o?'Desactivar':'Activar'} el módulo ${esc(t.m)}"><i>${rsv(i,1.9)}</i></button><span class="swl"><b>${mn}</b> · ${o?'módulo activo':'módulo inactivo'}</span></div>`;
  return `<span class="fs-n" aria-hidden="true">${rbig(i)}${ISR(i)}</span><p class="fs-ey"><span class="fs-ru">${rsv(i,1.7)}<span>${RUNE[i].n} · ${RUNE[i].m}</span></span><span class="fs-st"><b>${String(i+1).padStart(2,'0')}</b> / 07</span></p><h2 class="fs-h">${esc(STEPS[i].l)}</h2><p class="fs-hl">${esc(o?t.h:`${b[0].toUpperCase()+b.slice(1)} se salta este paso`)}</p><p class="fs-t">${esc(o?t.t:'Este negocio no usa este módulo, así que el pedido pasa directo al siguiente paso. Si lo necesita, lo activa cuando quiera.')}</p>${o?`<ul class="fs-c">${t.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}${sw}`}
 let fkey='',fcur=-9,fT=0;
 const CAMP=[[0,0],[1,0],[1,1],[2,1],[2,0],[3,0],[3,1]],camv=(a,b)=>{a=Math.max(0,Math.min(6,a));b=Math.max(0,Math.min(6,b));const dx=CAMP[b][0]-CAMP[a][0],dy=CAMP[b][1]-CAMP[a][1];let sx=(dx-dy)*.866,sy=(dx+dy)*.5;const l=Math.hypot(sx,sy)||1;if(!dx&&!dy){sx=.866;sy=.5}else{sx/=l;sy/=l}return [sx.toFixed(3),sy.toFixed(3)]};
 function sync(){const ob=$('#fsob');if(!ob)return;const on=[0,1,2,3,4,5,6].filter(isOn),k=(gen?'gen':food)+'|'+tk,ko=on.join(''),i=step;let fresh=false,modc=ko!==sync._o;sync._o=ko;
  if(k!==fkey){if(sync._sw)return;const old=ob.querySelector('svg');if(old&&fkey){sync._sw=1;old.setAttribute('class','fsv x'+i);setTimeout(()=>{sync._sw=0;fkey='';sync()},560);return}fkey=k;fresh=true;ob.innerHTML=objSVG();
   $('#fsr').innerHTML=STEPS.map((x,j)=>`<li><button type="button" data-go="${j+1}" class="${on.includes(j)?'':'off'}" aria-label="Paso ${j+1}: ${esc(x.l)}"><i>${rsv(j,1.8)}</i><span><b>${String(j+1).padStart(2,'0')}</b>${esc(x.l)}</span></button></li>`).join('')}
  const svg=ob.querySelector('svg');if(svg){const c='fsv a'+i+(isOn(i)?'':' off')+(!fresh&&svg.classList&&svg.classList.contains('fpan')?' fpan':'');const pc=svg.getAttribute('class')||'',pm=pc.match(/ a(\d)/);if(!fresh&&pm&&(+pm[1]!==i||modc)){clearTimeout(objSVG._x);if(svg.style){const [mx,my]=camv(+pm[1],i);svg.style.setProperty('--mx',mx);svg.style.setProperty('--my',my)}svg.setAttribute('class','fsv a'+pm[1]+' xo fpan');objSVG._x=setTimeout(()=>svg.setAttribute('class','fsv a'+step+(isOn(step)?'':' off')+' fpan'),500)}else if(fresh){svg.setAttribute('class','fsv');requestAnimationFrame(()=>requestAnimationFrame(()=>svg.setAttribute('class',c)))}else if(svg.getAttribute('class')!==c)svg.setAttribute('class',c)}
  {const sv=ob.querySelector('svg');if(sv&&sv.style)sv.style.setProperty('--st',i)}
  QA('#fsr button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',j<i);b.classList.toggle('off',!isOn(j))});
  {const fg=ob.querySelector('.fing');if(fg&&fg.style)fg.style.transform=`rotate(${i*16}deg)`;QA('#fsob .fip').forEach(e=>{if(e.style)e.style.transform=`rotate(${-i*16}deg)`})}
  const fx=$('#fsx');if(fx&&fx.style){fx.style.setProperty('--fsc',COL());fx.style.setProperty('--fsp',(i/6).toFixed(3));fx.style.setProperty('--st',i);const cp=CAMP[Math.max(0,Math.min(6,i))];fx.style.setProperty('--bx',((cp[1]-cp[0])*.866*360).toFixed(1)+'px');fx.style.setProperty('--by',(-(cp[0]+cp[1])*.5*360).toFixed(1)+'px')}
  if(i===fcur&&!fresh&&!modc)return;
  $('#fnavw').innerHTML=nav(i);
  const L=$('#fsl');clearTimeout(fT);
  if(fcur<0||fresh){L.classList.remove('out','swp');L.innerHTML=fsText(i);L.classList.remove('in');void L.offsetWidth;L.classList.add('in')}
  else{if(L.style){const [mx,my]=camv(fcur,i);L.style.setProperty('--mx',mx);L.style.setProperty('--my',my)}L.classList.remove('in','swp');L.classList.add('out');fT=setTimeout(()=>{L.innerHTML=fsText(step);L.classList.remove('out');void L.offsetWidth;L.classList.add('in','swp')},500)}
  fcur=i}
 let key='',cur=-9,lastF='',ftT=0,navI=-9;
 function stApply(el,i,fresh){const svg=el.querySelector('svg');if(!svg)return;const w=svg.querySelector('.wld'),p=svg.querySelector('.prd');
  const [cx,cy]=stCam(i),[px,py]=stPrd(i,PX,PY);const set=()=>{if(w)w.style.transform=`translate(${f1(cx)}px,${f1(cy)}px)`;if(p)p.style.transform=`translate(${f1(px)}px,${f1(py)}px)`;
   svg.querySelectorAll('.st').forEach(g=>{const k=+g.dataset.k;g.classList.toggle('cur',k===i);g.classList.toggle('done',k<i);g.classList.toggle('next',k>i)})};
  if(fresh){if(w)w.style.transform=`translate(${f1(cx)}px,${f1(cy)}px)`;if(p)p.style.transform=`translate(${f1(px)}px,${f1(py)}px)`;svg.querySelectorAll('.st').forEach(g=>{const k=+g.dataset.k;g.classList.toggle('done',k<i);g.classList.toggle('next',k>i)});requestAnimationFrame(()=>requestAnimationFrame(set))}else set()}
 function tk4(i){const t=stepText(i),o=isOn(i),b=BN();const kd=gen?'gen':KIND(D().t),dest={gen:'POS',mesa:D().t,delivery:'Delivery',numero:'Nº '+tk,barra:'Barra',caja:D().t}[kd];
  return `<div class="tkhead"><span>Comanda ${no()}</span><span>${esc(dest)}</span></div><div class="tkrule"></div><p class="fk"><span class="fn">${String(i+1).padStart(2,'0')}</span><span>/ 07</span><span class="fm">${esc(t.m)}</span></p><h3>${esc(o?t.h:`${b[0].toUpperCase()+b.slice(1)} se salta este paso`)}</h3><p class="ft">${esc(o?t.t:'Este negocio no usa este módulo, así que el pedido pasa directo al siguiente paso. Si lo necesita, lo activa cuando quiera.')}</p>${o?`<ul class="tklines">${t.c.map(c=>`<li><span>1 × ${esc(c)}</span><i></i><b>✓</b></li>`).join('')}</ul>`:''}<div class="tkrule"></div><div class="tkfoot"><span class="stamp ${o?'g':'x'}">${o?esc(STEPS[i].s):'Se salta'}</span><span class="tkbiz">${esc(b)}</span></div>`}
 function tkFit(){const c=$('#fcard');if(!c||!c.offsetWidth||!c.cloneNode)return;const k=c.cloneNode(false);k.removeAttribute('id');k.className='fcard paper zig';k.style.cssText=`position:absolute;visibility:hidden;left:0;top:0;width:${c.offsetWidth}px;min-height:0`;c.parentNode.appendChild(k);let m=0;for(let i=0;i<7;i++){k.innerHTML=tk4(i);m=Math.max(m,k.offsetHeight)}k.remove();c.style.minHeight=m+'px'}
 function nav(i){const nx=nextOn(i),t=stepText(i),o=isOn(i);
  const mn=esc(gen&&i===1?'Multiplataforma':FSI[i]);const sw=i===0?`<div class="fsw"><span class="swl"><b>${mn}</b> · módulo base, siempre activo</span></div>`:`<div class="fsw"><button type="button" class="sw" data-mod="${i}" aria-pressed="${o}" aria-label="${o?'Desactivar':'Activar'} el módulo ${esc(t.m)}"><i>${rsv(i,1.9)}</i></button><span class="swl"><b>${mn}</b> · ${o?'módulo activo':'módulo inactivo'}</span></div>`;
  return `<div class="fnav"><button type="button" class="ic" data-go="${Math.max(1,i)}" aria-label="Paso anterior" title="Anterior"${i>0?'':' disabled'}><svg viewBox="0 0 24 24"><path d="M14.5 6l-6 6 6 6"/></svg></button><span class="fcount"><b>${String(i+1).padStart(2,'0')}</b> / 07</span><button type="button" class="ic nx" data-go="${nx<0?8:nx+1}" aria-label="${nx<0?'Ver los indicadores':'Siguiente: '+esc(STEPS[nx].l)}" title="${nx<0?'Indicadores':esc(STEPS[nx].l)}"><svg viewBox="0 0 24 24"><path d="M9.5 6l6 6-6 6"/></svg></button></div>`}
 function sync0(){const el=$('#mstage');if(!el)return;const on=[0,1,2,3,4,5,6].filter(isOn),fk=(gen?'gen':food)+'|'+tk,k=fk+'|'+on.join('');
  const i=step,cls=()=>{let c='mut a'+i;for(let j=0;j<=i;j++)if(isOn(j)||j===2)c+=' k'+j;return c};
  let rebuilt=false;
  if(k!==key){const same=fk===lastF;key=k;lastF=fk;el.innerHTML=stageSVG();rebuilt=true;
   const s0=el.querySelector('svg');if(s0)s0.setAttribute('class',cls()+(same?' nob':''));
   $('#msteps').innerHTML=STEPS.map((x,j)=>`<li><button type="button" data-go="${j+1}" class="${on.includes(j)?'':'off'}"><b>${String(j+1).padStart(2,'0')}</b><span><strong>${esc(x.l)}</strong><em>${esc(j===1?stepText(1).m:x.m)}</em></span><i class="ok">${on.includes(j)?'✓':'—'}</i></button></li>`).join('');
   tkFit()}
  const nm=$('#fname');if(nm&&nm.textContent!==BN())nm.textContent=BN();
  stApply(el,i,rebuilt);
  const svg=el.querySelector('svg');if(svg&&!rebuilt){const c=cls()+(svg.getAttribute('class').indexOf(' nob')>=0?' nob':'');if(svg.getAttribute('class')!==c)svg.setAttribute('class',c)}
  QA('#msteps button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',j<i)});
  const pl=$('#mline');if(pl)pl.style.setProperty('--mp',(i/6).toFixed(3));
  if(i===cur&&!rebuilt)return;
  $('#mhist').innerHTML=STEPS.map((x,j)=>j<i&&isOn(j)?`<li>✓ ${esc(x.s)}</li>`:'').join('')+(isOn(i)?`<li class="now">${esc(x0(i))}</li>`:'');
  $('#fnavw').innerHTML=nav(i);
  const c=$('#fcard');clearTimeout(ftT);
  if(cur<0||rebuilt){c.classList.remove('out','in');c.innerHTML=tk4(i)}
  else{c.classList.remove('in');c.classList.add('out');ftT=setTimeout(()=>{c.innerHTML=tk4(step);c.classList.remove('out');void c.offsetWidth;c.classList.add('in')},240)}
  cur=i}
 addEventListener('resize',()=>{clearTimeout(F4rz);F4rz=setTimeout(tkFit,200)});
 const x0=i=>'Ahora: '+STEPS[i].s.toLowerCase();
 /* al entrar desde el inicio la escena del paso vuelve a armarse a la vista: tinta, pintura, texto y barra en orden */
 function replay(){const ob=$('#fsob');if(!ob||!ob.querySelector)return;const svg=ob.querySelector('svg'),L=$('#fsl'),R=$('#fsr'),N=$('#fnavw'),i=step,c='fsv a'+i+(isOn(i)?'':' off');
  clearTimeout(objSVG._x);clearTimeout(replay._t);
  if(svg){svg.setAttribute('class','fsv');const pl=svg.querySelector('.scw');if(pl&&pl.classList){pl.classList.remove('bld');void ob.getBoundingClientRect();pl.classList.add('bld')}void ob.getBoundingClientRect();replay._t=setTimeout(()=>svg.setAttribute('class','fsv a'+step+(isOn(step)?'':' off')),380)}
  [[L,'in'],[R,'rin'],[N,'rin']].forEach(([el,k])=>{if(!el||!el.classList)return;el.classList.remove(k);void el.offsetWidth;el.classList.add(k)})}
 return {sync,replay,_s:objSVG}})();

/* v3.72 fondo de la sección del flujo: utensilios de cocina con acabado de render (metal, madera, cobre, cerámica), igual que el inicio con sus ingredientes */
const UDEFS=(()=>{const L=(id,st,a)=>G(id,'linear',st,a),Rd=(id,st,a)=>G(id,'radial',st,a||'cx=".38" cy=".3" r=".8"');
 return [
  L('uSt',[[0,'#7d868b'],[.22,'#f4f7f8'],[.4,'#c4cbcf'],[.62,'#6b7479'],[.82,'#d5dadd'],[1,'#8b9398']],'x1="0" y1="0" x2="0" y2="1"'),
  L('uStH',[[0,'#7a8287'],[.16,'#eef2f3'],[.3,'#c9cfd2'],[.6,'#666f74'],[.84,'#b9c0c4'],[1,'#7d858a']],'x1="0" y1="0" x2="1" y2="0"'),
  Rd('uStI',[[0,'#e9edef'],[.55,'#9aa3a8'],[1,'#4e565a']],'cx=".62" cy=".7" r=".85"'),
  Rd('uCu',[[0,'#ffd9b8'],[.35,'#f08a55'],[.7,'#c95a2a'],[1,'#7e3314']]),
  L('uCuS',[[0,'#7a3214'],[.2,'#e38150'],[.45,'#b04a1e'],[1,'#5e240c']],'x1="0" y1="0" x2="1" y2="0"'),
  L('uWd',[[0,'#f1cf9c'],[.5,'#d39a5b'],[1,'#a8692f']],'x1="0" y1="0" x2="1" y2="1"'),
  L('uBl',[[0,'#5b6063'],[.45,'#24282a'],[1,'#0e1011']],'x1="0" y1="0" x2="0" y2="1"'),
  Rd('uRd',[[0,'#ffb59a'],[.35,'#f0563a'],[.75,'#c22e1c'],[1,'#7e170d']]),
  L('uRdS',[[0,'#8f1e14'],[.25,'#ec5a3d'],[.5,'#b8281a'],[1,'#6e140b']],'x1="0" y1="0" x2="1" y2="0"'),
  L('uCe',[[0,'#d9d2c4'],[.2,'#ffffff'],[.45,'#f1ece2'],[.8,'#c9c0b0'],[1,'#e4ddd0']],'x1="0" y1="0" x2="1" y2="0"'),
  Rd('uSa',[[0,'#ff9a6e'],[.5,'#e2492b'],[1,'#a52a17']],'cx=".42" cy=".38" r=".7"'),
  Rd('uDo',[[0,'#fffaf0'],[.6,'#f1e2c0'],[1,'#d8bd88']],'cx=".4" cy=".35" r=".7"'),
  Rd('uSp',[[0,'#ffffff',.95],[1,'#ffffff',0]],'cx=".5" cy=".5" r=".5"'),
  '<filter id="uSb" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="2.2"/></filter>',
  '<filter id="uSm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".5"/></filter>'].join('')})();
function utArt(n){
 const FL=s=>`<g transform="matrix(.866 .5 -.866 .5 0 0)">${s}</g>`,
  slab=(f,t,dk,lt)=>`<g transform="translate(0 ${t})">${FL(f(dk))}</g>${FL(f(lt))}`,
  cs=(rx,ry,cx=0,cy=0,o=.26)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3b2a17" opacity="${o}" filter="url(#uSb)"/>`,
  sp=(x,y,rx,ry,r=0,o=.8)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#uSp)" opacity="${o}" transform="rotate(${r} ${x} ${y})"/>`,
  ring=(cx,cy,rx,ry,h,side,top)=>`<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy}V${cy+h}A${rx} ${ry} 0 0 1 ${cx-rx} ${cy+h}Z" fill="${side}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${top}"/>`;
 switch(n){
  case 0:/* cuchillo de chef */ return cs(22,6,0,5)+slab(c=>`<path d="M-24-3L9-3L9 4.6C-3 4.6-15 3.2-24-3Z" fill="${c}"/>`,1.1,'#545c60','url(#uSt)')+slab(c=>`<rect x="9" y="-3.4" width="2.2" height="8.4" rx=".6" fill="${c}"/>`,1.4,'#3f4649','#d9dee1')+slab(c=>`<rect x="11" y="-2.8" width="16" height="6.4" rx="3" fill="${c}"/>`,2.2,'#090b0c','url(#uBl)')+FL(`<g fill="#e7ebed"><circle cx="15" cy=".4" r=".9"/><circle cx="19.5" cy=".4" r=".9"/><circle cx="24" cy=".4" r=".9"/></g><path d="M-22-2.4L8-2.4" stroke="#ffffff" stroke-width=".7" opacity=".85" stroke-linecap="round"/>`)+sp(-6,-4,6,1,-30,.7);
  case 1:/* espátula de madera */ return cs(20,6,0,5)+slab(c=>`<path d="M-26-6.5Q-26-8 -24.5-8H-8Q-4-8-3-4.5L-2-2H26Q28-2 28 0Q28 2 26 2H-2L-3 4.5Q-4 8-8 8H-24.5Q-26 8-26 6.5Z" fill="${c}"/>`,1.7,'#7a4a22','url(#uWd)')+FL(`<path d="M-22-3H-8M-22 0H-6M-22 3H-8M2 0H24" stroke="#a8692f" stroke-width=".45" opacity=".55"/>`)+sp(4,-4,7,1.1,-30,.55);
  case 2:/* tabla de picar con lo que se está cortando */ return cs(30,11,0,9)+slab(c=>`<rect x="-27" y="-17" width="54" height="34" rx="5" fill="${c}"/>`,3.4,'#8a5428','url(#uWd)')+FL(`<circle cx="21" cy="-11" r="2.6" fill="#6b3e1a"/><path d="M-22-9C-6-10 8-8 18-9M-22 0C-8-1 6 1 20 0M-22 9C-4 8 10 10 18 9" stroke="#b37738" stroke-width=".5" fill="none" opacity=".6"/><g transform="translate(-8 2)"><circle r="6" fill="#c22e1c"/><circle r="4.8" fill="#f0563a"/><circle r="2.2" fill="#ffb08a" opacity=".7"/></g><g fill="#5c9a35">${[[6,-4],[9,-1],[7,3],[11,2],[4,0],[10,-5]].map(([x,y])=>`<rect x="${x}" y="${y}" width="2" height="1.4" rx=".4"/>`).join('')}</g>`)+sp(-10,-8,9,1.4,-28,.5);
  case 3:/* batidor */ {const w=k=>`M6 0C-4-${9*k}-25-${8*k}-25 0C-25 ${8*k}-4 ${9*k} 6 0`;return cs(20,6,0,5)+`<g transform="translate(0 1.4)">${FL(`<g fill="none" stroke="#4e565a" stroke-width="1">${[1,.62,.25].map(k=>`<path d="${w(k)}"/>`).join('')}</g>`)}</g>`+FL(`<g fill="none" stroke="#e9edef" stroke-width=".9">${[1,.62,.25].map(k=>`<path d="${w(k)}"/>`).join('')}</g>`)+slab(c=>`<rect x="6" y="-2.3" width="22" height="4.6" rx="2.3" fill="${c}"/>`,2.4,'#5c6468','url(#uSt)')+sp(14,-6,5,.9,-30,.7)}
  case 4:/* cucharón */ return cs(24,8,0,6)+slab(c=>`<path d="M1-1.4H30Q32-1.4 32 0Q32 1.4 30 1.4H1Z" fill="${c}"/><circle cx="31" cy="0" r="2.4" fill="none" stroke="${c}" stroke-width="1.2"/>`,1.2,'#545c60','url(#uSt)')+`<g transform="translate(-9 -.5)">${ring(0,0,10,5.8,5.5,'url(#uStH)','#e3e8ea')}<ellipse cx="0" cy=".3" rx="8.4" ry="4.8" fill="url(#uStI)"/></g>`+sp(-12,-2,3,1.4,-20,.8);
  case 5:/* pinzas */ return cs(22,6,0,5)+`<g transform="translate(0 1.3)">${FL('<path d="M24 0L-22-5.5M24 0L-22 5.5" stroke="#4e565a" stroke-width="2.4" stroke-linecap="round" fill="none"/>')}</g>`+FL(`<path d="M24 0L-22-5.5M24 0L-22 5.5" stroke="url(#uSt)" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M-23-7.5v4M-23 3.5v4" stroke="#bfc6ca" stroke-width="1.6" stroke-linecap="round"/><circle cx="24" cy="0" r="3" fill="#1e2224"/><circle cx="23.4" cy="-.6" r="1" fill="#8d959a"/>`)+sp(0,-3,6,.8,-30,.7);
  case 6:/* sartén de cobre */ return cs(26,10,4,7)+`<g transform="translate(15 -4)">${slab(c=>`<path d="M0-2.4H20Q24-2.4 24 0Q24 2.4 20 2.4H0Z" fill="${c}"/>`,2.6,'#0b0d0e','url(#uBl)')}</g>`+ring(0,0,18,10.4,4,'url(#uCuS)','url(#uCu)')+`<ellipse cx=".4" cy=".6" rx="15.4" ry="8.8" fill="url(#uStI)"/><path d="M-15.6-3.6A18 10.4 0 0 1 6-10.2" stroke="#fff3e6" stroke-width=".9" fill="none" opacity=".9" filter="url(#uSm)"/>`+sp(-5,-2,5,2,-15,.55);
  case 7:/* olla con salsa */ return cs(19,8,0,13)+ring(0,0,14,8.1,13,'url(#uStH)','#eef1f2')+`<ellipse cx="0" cy=".4" rx="12.4" ry="7" fill="url(#uSa)"/><path d="M-8-1C-4 1 2-2 7 0" stroke="#ffb18e" stroke-width=".8" fill="none" opacity=".7"/><rect x="-18.5" y="2" width="5.5" height="2.6" rx="1.3" fill="url(#uBl)"/><rect x="13" y="2" width="5.5" height="2.6" rx="1.3" fill="url(#uBl)"/>`+sp(-8,7,1.6,5,0,.75);
  case 8:/* bol de cerámica con masa */ return cs(18,7,0,12)+`<path d="M-15-1C-15 9-8 14 0 14C8 14 15 9 15-1A15 8.7 0 0 1-15-1Z" fill="url(#uCe)"/><ellipse cx="0" cy="-1" rx="15" ry="8.7" fill="#fffdf8"/><ellipse cx="0" cy="-.6" rx="13.2" ry="7.5" fill="#e0703f"/><ellipse cx="0" cy="0" rx="11.8" ry="6.6" fill="url(#uDo)"/>`+sp(-4,-2.4,4,1.6,-10,.8)+sp(-9,6,1.4,3.6,10,.7);
  case 9:/* temporizador */ return cs(15,6,0,10)+ring(0,0,12,7,8,'url(#uRdS)','url(#uRd)')+`<ellipse cx="0" cy="-.4" rx="8.4" ry="4.9" fill="#fffaf0"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<path d="M${f1(7.2*Math.cos(a))} ${f1(4.2*Math.sin(a)-.4)}L${f1(7.9*Math.cos(a))} ${f1(4.6*Math.sin(a)-.4)}" stroke="#3a2c1b" stroke-width=".45"/>`}).join('')}<path d="M0-.4L4.4-2.6" stroke="#e0432b" stroke-width=".9" stroke-linecap="round"/><ellipse cx="0" cy="-2.6" rx="2.4" ry="1.4" fill="#2b2e28"/><rect x="-1.6" y="-5.6" width="3.2" height="3" fill="#2b2e28"/><ellipse cx="0" cy="-5.6" rx="1.6" ry=".9" fill="#5b6063"/>`+sp(-6,-3,3,1.2,-15,.8);
  case 10:/* pinche de comandas */ {const tkt=(r,dy,c)=>`<g transform="translate(0 ${dy}) rotate(${r})"><path d="M-10-7L10-7L10 6L7 5L4 6L1 5L-2 6L-5 5L-8 6L-10 5Z" fill="#fffdf6" stroke="#d8cfbf" stroke-width=".35"/><rect x="-10" y="-7" width="20" height="2.6" fill="${c}"/><path d="M-7-1.6H6M-7 .8H3M-7 3H5" stroke="#9a9184" stroke-width=".55" stroke-linecap="round"/><circle cx="0" cy="-3.2" r=".7" fill="#8d959a"/></g>`;return cs(14,5,0,12)+ring(0,8,9,5.2,3,'url(#uBl)','#3b3f42')+`<ellipse cx="-2" cy="7" rx="4" ry="1.4" fill="#6b7276" opacity=".6"/><path d="M0 8V-24" stroke="url(#uSt)" stroke-width="1.3" stroke-linecap="round"/>`+tkt(-8,-2,'#e0703f')+tkt(5,-11,'#2e8b57')+`<path d="M0-12V-24" stroke="#c9cfd2" stroke-width="1.1" stroke-linecap="round"/>`}
  case 11:/* termómetro de sonda */ return cs(20,6,2,6)+slab(c=>`<path d="M4-.7H32L34 0L32 .7H4Z" fill="${c}"/>`,.9,'#545c60','url(#uSt)')+ring(-2,0,8,4.6,3.6,'url(#uStH)','#e9edef')+`<ellipse cx="-2" cy="-.2" rx="6.4" ry="3.7" fill="#fffaf0"/><path d="M-2-.2L1.6-2" stroke="#e0703f" stroke-width=".9" stroke-linecap="round"/><path d="M-7-.6A5.4 3.1 0 0 1 3-.8" stroke="#2e8b57" stroke-width=".9" fill="none" opacity=".8"/>`+sp(-5,-1.6,2.4,.9,-15,.8);
  case 12:/* rallador */ {PI_=0;let s=bx(0,0,0,12,12,24,'#9ea7ac',{top:'#e8ecee'}).replace(/<path class="wir"[^>]*\/>/g,'');let d='';for(let zz=4;zz<21;zz+=3.2)for(let k=-4;k<=4;k+=2.7){const [a,b]=P(6,k,zz),[c,e]=P(k,6,zz);d+=`<ellipse cx="${f1(a)}" cy="${f1(b)}" rx=".9" ry=".55" fill="#3e4649"/><ellipse cx="${f1(c)}" cy="${f1(e)}" rx=".9" ry=".55" fill="#59626a"/>`}const [ha,hb]=P(0,0,24);return cs(16,7,0,6)+s+d+`<path d="M${f1(ha-6)} ${f1(hb)}C${f1(ha-6)} ${f1(hb-9)} ${f1(ha+6)} ${f1(hb-9)} ${f1(ha+6)} ${f1(hb)}" stroke="url(#uBl)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`+sp(f1(ha-8),f1(hb+8),1.2,6,0,.6)}
  default:/* rodillo de madera */ return cs(22,6,0,6)+`<g transform="translate(0 -3.6)">${FL(`<rect x="-26" y="-1.6" width="8" height="3.2" rx="1.6" fill="#8a5428"/><rect x="18" y="-1.6" width="8" height="3.2" rx="1.6" fill="#8a5428"/>`)}</g>`+`<g transform="translate(0 -3)">${FL(`<rect x="-19" y="-5" width="38" height="10" rx="2" fill="#a8692f"/>`)}</g><g transform="translate(0 -4.4)">${FL(`<rect x="-19" y="-5" width="38" height="7" rx="2" fill="url(#uWd)"/>`)}</g>`+sp(-2,-8,10,1.1,-30,.7);
 }}
const UTN=14;

function utBg(){const el=document.getElementById('ubg');if(!el)return;GRD.clear();PI_=0;TZ=0;
 const VW=1600,VH=900;let seed=23;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pts=[],it=[];let n0=Math.floor(rnd()*UTN);
 for(let i=0,tries=0;i<26&&tries<4000;tries++){const x=20+rnd()*(VW-40),y=70+rnd()*(VH-140);if(x>255&&x<1345)continue;
  const far=i%3===2,sc=far?1.05+rnd()*.45:1.8+rnd()*1.1;if(pts.some(([px,py,pr])=>Math.hypot(px-x,py-y)<pr+sc*19))continue;pts.push([x,y,sc*19]);
  it.push({x,y,sc,far,n:(n0+i*5)%UTN,r:Math.round(rnd()*30-15)});i++}
 it.sort((a,b)=>a.y-b.y);
 const g=it.map((o,k)=>`<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${f1(o.sc)})" class="${o.far?'ufar':'unear'}"><g class="upop" style="--pd:${(k*.07+(o.far?.15:0)).toFixed(2)}s"><g class="hi${o.far?' far':''}" style="--t:${(10+rnd()*6).toFixed(1)}s;--d:${(-rnd()*10).toFixed(1)}s;--dx:${f1((rnd()-.5)*10)}px;--dy:${f1((rnd()-.5)*8)}px;--r:${Math.round((rnd()-.5)*12)}deg"><g transform="rotate(${o.r})">${utArt(o.n)}</g></g></g></g>`);
 const gd=[...GRD].map(c=>R('sg'+c.slice(1),[[0,sh(c,1.42)],[.55,c],[1,sh(c,.58)]],'cx=".36" cy=".3" r=".8"')).join('');el.innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid slice"><defs>${UDEFS}${gd}</defs><g>${g.filter((_,k)=>it[k].far).join('')}</g><g>${g.filter((_,k)=>!it[k].far).join('')}</g></svg>`}
utBg();

{const jf=document.createElement('div');jf.id='jfade';jf.setAttribute('aria-hidden','true');document.body.appendChild(jf)}
document.body.classList.add('boot');setTimeout(()=>document.body.classList.remove('boot'),reduce?0:6500);
buildShelf();placeShelf();heroBg();rroom();heroIn();requestAnimationFrame(measureTk);stats();drawFood(false);
try{const hm={'#inicio':0,'#paso-1':1,'#indicadores':8,'#clientes':8,'#el-plan':9}[location.hash];if(hm)setTimeout(()=>go(hm,true),400);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>navSync(sec,pos()))}catch(e){}
requestAnimationFrame(setOrigins);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measureTk();setOrigins();navSync(sec,pos())});
}
