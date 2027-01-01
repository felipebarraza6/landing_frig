/* Personajes en pixel art 3D (vóxeles). Borrador: todavía no se usa en la escena.
   Es la función person() de la página de prueba public/pruebas/personajes/.
   Para usarlo en Indicadores, reemplaza el bloque person() dentro de kitchenInit en app.js
   y ajusta la animación: tk sin escala base y la cabeza usa userData.hy. */
 /* personajes en pixel art 3D: cada parte se arma cubo a cubo desde formas redondeadas, con contorno oscuro y luz arriba */
 const SKIN=['#e9b892','#d69c74','#bf875e','#9c6846','#efc7a6','#7e5234'],HAIR=['#4a2816','#b98a4a','#221c1a','#8a3a1a','#d8b878','#9a948c','#5e3018'];
 const people=[];const VX=.036,voxG=new T.BoxGeometry(VX,VX,VX),voxM=new T.MeshStandardMaterial({color:'#ffffff',roughness:.85,metalness:0,envMap:ENV,envMapIntensity:.3});
 const voxelize=(b,fn,seed)=>{const cells=new Map();for(let x=b[0];x<=b[1];x++)for(let y=b[2];y<=b[3];y++)for(let z=b[4];z<=b[5];z++){const c=fn(x,y,z);if(c)cells.set(x+','+y+','+z,[x,y,z,c])}
  const has=(x,y,z)=>cells.has(x+','+y+','+z);const out=[];let ymin=1e9,ymax=-1e9;cells.forEach(v=>{ymin=Math.min(ymin,v[1]);ymax=Math.max(ymax,v[1])});
  cells.forEach(v=>{const[x,y,z]=v;const nb=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(d=>has(x+d[0],y+d[1],z+d[2]));if(nb.every(Boolean))return;const side=!(nb[0]&&nb[1]&&nb[4]&&nb[5]);out.push([x,y,z,v[3],side,!nb[2]])});
  const m=new T.InstancedMesh(voxG,voxM,Math.max(1,out.length)),o=new T.Object3D(),c=new T.Color();
  out.forEach((v,i)=>{o.position.set(v[0]*VX,v[1]*VX,v[2]*VX);o.updateMatrix();m.setMatrixAt(i,o.matrix);const cc=v[3];c.set(typeof cc==='string'?cc:cc[0]);let f=(.8+.22*(ymax>ymin?(v[1]-ymin)/(ymax-ymin):1))*(.94+hs(i+seed,v[1]*7+v[0]*3)*.1);if(v[5])f*=1.08;if(v[4]&&!(typeof cc!=='string'&&cc[1]==='flat'))f*=.9;if(typeof cc!=='string'&&typeof cc[1]==='number')f*=cc[1];c.multiplyScalar(f);m.setColorAt(i,c)});
  if(!out.length)m.count=0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=true;m.receiveShadow=true;return m};
 const E=(x,y,z,cx,cy,cz,rx,ry,rz)=>((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;
 const person=(shirt,apron,hat,op)=>{op=op||{};const g=new T.Group(),k=people.length,skin=SKIN[(k*5+3)%SKIN.length],hair=op.hair||HAIR[(k*7+1)%HAIR.length],role=op.role||(hat?'cook':''),viking=!!(op.helmet||op.cloak),armored=viking||!!op.shieldBack||!!op.armor;
  const pantsC=op.pants||['#3a3430','#4a3c2c','#2e3644','#54442e'][k%4],bootC='#4e3020',soleC='#241810',beltC='#34200f',gold='#c9a048',steelC='#a9b0b5',steelDk='#6a7278',white='#ece8de',dark='#16110e';
  const shc=new T.Color(shirt),hh={};shc.getHSL(hh);if(hh.l<.9)shc.setHSL(hh.h,Math.min(.75,hh.s*1.05+.05),Math.min(.5,Math.max(.26,hh.l*.95)));const shirtC='#'+shc.getHexString();
  /* piernas */
  const legs=[];for(const sx of[-1,1]){const lm=voxelize([-3,3,-13,0,-3,5],(x,y,z)=>{const r=Math.hypot(x,z);if(y>=-9&&r<=2.3&&z<=2)return armored&&y===-6&&z>=1?steelC:pantsC;if(y<-9&&y>=-13){if(Math.hypot(x/2.6,(z-.6)/2.6)<=1&&z<=2)return y===-13?soleC:bootC;if(y<=-11&&z>=2&&z<=4&&Math.abs(x)<=2)return y===-13?soleC:bootC}return null},k*13+sx);
   const l=new T.Group();l.position.set(sx*2.4*VX,13*VX,0);l.add(lm);g.add(l);legs.push(l)}
  /* torso */
  const tk=new T.Group();tk.position.y=13*VX;g.add(tk);
  const cloakC=op.cloak||(viking?'#4a3020':null);
  const torso=voxelize([-8,8,-2,15,-7,6],(x,y,z)=>{const t=y/13,rx=5.2+Math.sin(Math.min(1,t)*Math.PI*.85)*.9-(y<4?(4-y)*.15:0),rz=3.3+(y<3?.4:0);let inT=y>=0&&y<=13&&(x/rx)**2+(z/rz)**2<=1&&!(y>11&&E(x,y,z,0,10.5,0,rx,3.4,rz)>1);
   if(y>=-1&&y<=2&&(x/(rx+.6))**2+(z/(rz+.6))**2<=1)inT=true;
   if(inT){let c=role==='cook'?white:shirtC;const front=z>=Math.floor(rz*Math.sqrt(Math.max(0,1-(x/rx)**2)))-.01;
    if(y===4||y===5)c=beltC;if(y===4&&front&&Math.abs(x)<=1)c=gold;
    if(role==='cook'){if(front&&(x===-2||x===2)&&y>=7&&y<=11&&y%2===1)c=['#8a857c','flat'];if(y>=12&&front)c=apron&&apron!=='#e9e5dc'?apron:'#a83a28'}
    if(role==='waiter'&&y>5){c=front&&Math.abs(x)<=1?white:'#24201e';if(y===11&&front&&Math.abs(x)<=1)c='#7a1a16'}
    if(role==='courier'&&front&&Math.abs(x-(y-8)*.7)<.8)c=beltC;
    if(armored&&!cloakC&&y>=6&&y<=11&&(front||Math.abs(x)>=rx-1.2))c=(y%2?steelC:steelDk);
    if(armored&&cloakC&&y>=6&&y<=11&&front&&Math.abs(x)>=2)c=(y%2?steelC:steelDk);
    if(apron&&role!=='cook'&&front&&y<=9&&Math.abs(x)<=3.5)c=apron;if(apron&&role==='cook'&&front&&y<=10&&Math.abs(x)<=3.5)c=apron;
    return c}
   if(cloakC&&y>=-1&&y<=13&&z<0&&(x/(6.6))**2+(z/4.6)**2<=1&&(x/5.6)**2+(z/3.6)**2>1)return cloakC;
   if(cloakC&&y>=13&&y<=14&&(x/5.2)**2+(z/4)**2<=1&&(x/3)**2+(z/2.4)**2>1)return '#d6c8a8';
   if(op.shieldBack&&z===-5&&Math.hypot(x,y-7)<=5.2){const r=Math.hypot(x,y-7);return r>4.3?'#5a3a20':(r<1.2?steelC:(x<0?['#8a2a1c','#1c405a','#b8953e'][k%3]:'#d8ccb0'))}
   return null},k*17);tk.add(torso);
  /* brazos */
  const arms=[];for(const sx of[-1,1]){const am=voxelize([-4,4,-13,3,-4,4],(x,y,z)=>{const r=Math.hypot(x,z);if(y<=0&&y>=-12&&r<=1.9){if(y<=-10)return skin;if(y===-9&&role==='cook')return '#d2ccbf';return role==='cook'||role==='waiter'?white:shirtC}if(y<=-9&&y>=-12&&r<=2.2)return skin;
    if(armored&&y>=-2&&y<=2&&E(x,y,z,0,0,0,3.4,2.6,3.4)<=1&&r>1.9)return y>=1?steelC:steelDk;if(y>0&&y<=1&&r<=2.2)return role==='cook'||role==='waiter'?white:shirtC;return null},k*19+sx);
   const a=new T.Group();a.position.set(sx*6.3*VX,11.5*VX,0);a.add(am);a.rotation.z=sx*.08;tk.add(a);arms.push(a)}
  /* cabeza */
  const hy=27*VX,head=new T.Group();head.position.y=hy;
  const beard=op.beard||(!hat&&k%4===1),HX=5.4,HY=6,HZ=5.2,HC=6;
  const helm=op.helmet||(viking&&role!=='guest');
  const faceF=(x,y,z)=>E(x,y,z+1,0,HC,0,HX,HY,HZ)>1;
  const hm=voxelize([-9,9,-4,20,-8,9],(x,y,z)=>{const inH=E(x,y,z,0,HC,0,HX,HY,HZ)<=1;
   if(inH){const front=faceF(x,y,z)&&z>1;
    const hairC=y>=9.5||(z<=-2&&y>=4)||(Math.abs(x)>=4&&y>=6&&z<=2);let c=skin;if(hairC&&!helm)c=hair;if(helm&&y>=9)c=hair;
    if(front){if((y===7||y===6)&&(x===-2||x===2))c=dark;if(y===8&&(Math.abs(x)===2||Math.abs(x)===3||Math.abs(x)===1&&0))c=['#2a1c14',1];if(y===8&&x===(x<0?-3:3))c=hair;
     if(y===3&&Math.abs(x)<=1)c=['#7a4a3c',1];if(y===4&&x===0)c=[skin,.86];if(!helm&&y===9&&Math.abs(x)<=4)c=hair;if(!helm&&y===8&&(x===-4||x===-3||x===4))c=hair}
    if(beard&&z>=0&&y<=4.5&&!(front&&y===3&&Math.abs(x)<=1&&!viking))c=hair;if(beard&&front&&y===4&&Math.abs(x)<=2&&x!==0)c=hair;
    return c}
   if(y>=5&&y<=7&&Math.abs(x)===6&&Math.abs(z)<=1)return skin;
   if(y===5&&x===0&&z>=5&&z<=6&&E(x,y,z-1,0,HC,0,HX,HY,HZ)<=1)return [skin,.9];
   if(beard&&E(x,y,z,0,2.2,2.6,4.2,3.2,3)<=1&&z>=1)return hair;
   if(beard&&viking&&Math.abs(x)===2&&y<=0&&y>=-4&&z>=3&&z<=4)return y===-3?[gold,1]:hair;
   if(!helm&&role!=='cook'&&role!=='courier'&&!op.beanie&&y>=8&&E(x,y,z,0,HC+.4,-.4,HX+.9,HY+.6,HZ+.9)<=1)return hair;
   if(helm){const sh=E(x,y,z,0,HC+.2,0,HX+1.2,HY+.9,HZ+1.2);if(y>=8&&sh<=1)return y<=8?gold:(x===0?steelDk:steelC);if(x===0&&z>=5&&z<=6&&y>=4&&y<=8)return steelC;
    for(const s of[-1,1])for(let t=0;t<=1;t+=.06){const hx=s*(6.2+t*4),hy2=10+t*5-t*t*1.6,r=1.5*(1-t*.75);if(Math.hypot(x-hx,y-hy2,z)<=r)return t>.85?'#b8ac94':'#e6dcc6'}}
   if(role==='cook'){if(y>=11&&y<=14&&Math.hypot(x,z)<=5.2)return white;if(E(x,y,z,0,16.5,0,6.6,3.6,6.6)<=1&&y>=14)return white}
   if(role==='courier'){if(y>=9&&E(x,y,z,0,HC+.3,0,HX+.9,HY+.8,HZ+.9)<=1)return '#a83a28';if(y===9&&z>=5&&z<=8&&(x/4.5)**2+((z-5)/3.2)**2<=1)return '#7a2a1c'}
   if(op.beanie){if(y>=8&&E(x,y,z,0,HC+.3,0,HX+.9,HY+1.2,HZ+.9)<=1)return [op.beanie,y===8?.82:1];if(Math.hypot(x,y-14,z)<=1.6)return op.beanie}
   if(!helm&&!hat){const st=op.braid?1:k%4;if(st===1&&Math.abs(Math.abs(x)-5)<=1&&z>=-3&&z<=-1&&y>=-3&&y<=7)return y===-3?['#8a2a1c','#1c405a',gold][k%3]:hair;if(st===2&&E(x,y,z,0,12,-3.5,2.6,2.4,2.4)<=1)return hair;if(st===3&&x>=-1&&x<=1&&z===-6&&y>=-1&&y<=8)return hair}
   return null},k*23);head.add(hm);
  const eyes=new T.Group();head.add(eyes);g.add(head);
  if(op.tray){const tr=new T.Group();const t=new T.Mesh(new T.CylinderGeometry(.22,.22,.025,10),new T.MeshStandardMaterial({color:'#b8bcc0',metalness:.8,roughness:.3,envMap:ENV,flatShading:true}));tr.add(t);const fd=voxelize([-3,4,0,5,-3,3],(x,y,z)=>{if(y===0&&Math.hypot(x,z)<=2.4)return '#ece8de';if(y>=1&&y<=2&&Math.hypot(x,z)<=1.4)return '#a84a30';if(x===4&&z===2&&y>=0&&y<=4)return '#d8a840';return null},5);fd.position.y=.02;tr.add(fd);tr.position.set(0,-.46,.06);tr.rotation.x=1.35;arms[1].add(tr);arms[1].rotation.x=-1.35}
  if(op.mug){const mg=voxelize([-2,4,0,5,-2,2],(x,y,z)=>{if(Math.hypot(x,z)<=1.6&&y<=4)return y===4?'#e6dfcc':'#5e3c20';if(x===3&&z===0&&y>=1&&y<=3)return '#5e3c20';return null},7);mg.position.set(0,-.5,.08);arms[1].add(mg)}
  const blob=new T.Mesh(kitchenInit.blobG||(kitchenInit.blobG=new T.CircleGeometry(.34,10)),kitchenInit.blobM||(kitchenInit.blobM=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false})));blob.rotation.x=-Math.PI/2;blob.position.y=.012;g.add(blob);
  g.scale.setScalar(1.35);P.add(g);g.userData={arms,head,role,ph:k*1.37,tk,legs,eyes:[],ey:[],hy};people.push(g);return g};
