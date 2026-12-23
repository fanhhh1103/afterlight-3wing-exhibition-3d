(function(){"use strict";function X(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}const B=[[-2.67,-2.57,.39,.78],[-1.65,1.82,.57,.4],[-.66,4.71,.66,.35],[1.22,4.46,.58,.41],[1.93,2.48,.32,.64],[.66,1.47,.6,.27],[2.52,-3.18,.38,.55],[-.39,-4.41,.52,.36],[.83,-5.64,.67,.46]];function Y(e){return{thickness:.005+e()*.004,tilt:(4+9*e())*Math.PI/180}}const J=[{id:"hall_to_glass_pool",rooms:["old","glass"],axis:"z",lo:9,hi:9.6,centre:0,half:1.1,spring:2.28,rise:.86,leaf:{hinge:9.46,offset:1.06,length:1.055,skin:.046,arched:!1},swing:{from:9.2,to:10.56,aisle:.44,reach:2.04,ease:1.62},touch:{from:9.1,to:10.9,aside:1.65},uniform:"uDoor",opaque:!1,blend:2.8},{id:"glass_to_underwater",rooms:["glass","abyss"],axis:"x",lo:7,hi:7.7,centre:31.2,half:1.15,spring:2.35,rise:.85,leaf:{hinge:7.56,offset:1.11,length:1.105,skin:.06,arched:!1},swing:{from:7.2,to:8.68,aisle:.46,reach:2.1,ease:1.65},touch:{from:7.2,to:9,aside:1.7},uniform:"uDoor2",opaque:!1,blend:2.8},{id:"underwater_to_geothermal",rooms:["abyss","thermal"],axis:"z",lo:37.2,hi:38,centre:33.7,half:1.1,spring:2.25,rise:.8,house:{half:1.4,back:37.7,top:3.16},leaf:{hinge:37.86,offset:1.06,length:1.058,skin:.065,arched:!0},swing:{from:37.42,to:38.98,aisle:.46,reach:2.1,ease:1.65},touch:{from:37.42,to:39.3,aside:1.65},uniform:"uDoor3",opaque:!0,blend:2.8},{id:"geothermal_to_conservatory",rooms:["thermal","storm"],axis:"x",lo:39.7,hi:40.4,centre:60.4,half:1.15,spring:2.4,rise:.9,leaf:{hinge:40.26,offset:1.11,length:1.108,skin:.045,arched:!0},swing:{from:39.9,to:41.38,aisle:.46,reach:2.1,ease:1.65},touch:{from:39.9,to:41.7,aside:1.7},uniform:"uDoor4",opaque:!0,blend:2.8},{id:"conservatory_to_cliff",rooms:["storm","dawn"],axis:"z",lo:70.4,hi:71.3,centre:51.4,half:1.3,spring:3.1,rise:.3,leaf:{hinge:71.08,offset:1.24,length:1.237,skin:.09,arched:!0,shift:.05,tail:.07},swing:{from:70.6,to:72.34,aisle:.5,reach:2.2,ease:1.7},touch:{from:70.7,to:72.7,aside:1.8},uniform:"uDoor5",opaque:!0,blend:2.8}],M=e=>(e.lo+e.hi)*.5,[y,g,q,P,D]=J,p={z0:y.lo,z1:y.hi,x:y.half,spring:y.spring,rise:y.rise,hinge:y.leaf.hinge};M(y);const i={x0:g.lo,x1:g.hi,z:g.centre,halfZ:g.half,spring:g.spring,rise:g.rise,hinge:g.leaf.hinge};M(g);const k=q;M(q);const L=P;M(P);const K=D;M(D);const l=e=>Number.isInteger(e)?e+".":String(+e.toFixed(5));function j(e,a){var u;const t=e.axis,o=e.axis==="z"?"x":"z",n=[e.half,e.spring,e.rise].map(l),s=l(e.lo),h=l(e.hi),c=l(((u=e.house)==null?void 0:u.back)??e.lo),r=e.leaf,f=r.arched?e.spring+e.rise+.004:e.spring;return`
float field${a}(vec2 p){
  return max(-p.y,(length(vec2(p.x/${n[0]},max(0.,p.y-${n[1]})/${n[2]}))-1.)*${n[2]});
}
bool free${a}(vec3 a,vec3 b){
  if(min(a.${t},b.${t})>=${h})return true;
  float d=b.${t}-a.${t};
  vec2 o=vec2(a.${o}-${l(e.centre)},a.y),e=vec2(b.${o}-a.${o},b.y-a.y);
  if(max(a.${t},b.${t})>${c}){
    vec2 t=abs(d)<1.e-7?vec2(0.,1.):clamp((vec2(${c},${h})-a.${t})/d,0.,1.);
    if(max(field${a}(o+e*t.x),field${a}(o+e*t.y))>0.)return false;
  }${e.house?`
  vec2 g=vec2(d,e.x);
  g=mix(g,vec2(1.e-7),lessThan(abs(g),vec2(1.e-7)));
  vec2 p=(vec2(${s},-${l(e.house.half)})-vec2(a.${t},o.x))/g,q=(vec2(${c},${l(e.house.half)})-vec2(a.${t},o.x))/g;
  float r=max(0.,max(min(p.x,q.x),min(p.y,q.y))),k=min(1.,min(max(p.x,q.x),max(p.y,q.y)));
  if(r<k&&max(field${a}(o+e*r),field${a}(o+e*k))>0.)return false;`:""}
  return true;
}
bool leaf${a}(vec3 a,vec3 b,float side){
  float c=cos(${e.uniform}),s=sin(${e.uniform});
  vec2 h=vec2(${l(e.centre)}+${l(r.offset)}*side,${l(r.hinge)});
  vec2 along=vec2(-side*c,s),skin=vec2(side*s,c);
  vec2 p=vec2(a.${o},a.${t})-h,q=vec2(b.${o},b.${t})-h;
  a=vec3(dot(p,along),a.y,dot(p,skin));b=vec3(dot(q,along),b.y,dot(q,skin));
  vec3 d=b-a;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-${l(r.tail??.045)},.0,${l((r.shift??0)-r.skin)})-a)/d,v=(vec3(${l(r.length+.004)},${l(f)},${l((r.shift??0)+r.skin)})-a)/d;
  vec3 l=min(u,v),r=max(u,v);
  float t0=max(max(l.x,l.y),max(l.z,0.)),t1=min(min(r.x,r.y),min(r.z,1.));
  if(t0>t1)return false;${r.arched?`
  vec3 m=a+d*clamp(${r.shift?`(${l(r.shift)}-a.z)`:"-a.z"}/d.z,t0,t1);
  return field${a}(vec2(${l(r.offset)}-m.x,m.y))<.012||m.x<.0;`:`
  return true;`}
}`}function Z(e,a,t=""){const o=e.axis,n=e.axis==="z"?"x":"z",s=e.leaf;return`
  if(${t?t+" && ":""}max(a.${o},b.${o})>${l(e.lo)} && min(a.${o},b.${o})<${l(s.hinge+s.length+.05)}){
    if(!free${a}(a,b))return false;
    if(max(a.${o},b.${o})>${l(s.hinge-s.skin-.01)} && min(a.${n},b.${n})<${l(e.centre+s.offset+.05)} && max(a.${n},b.${n})>${l(e.centre-s.offset-.05)} &&
       (leaf${a}(a,b,1.)||leaf${a}(a,b,-1.)))return false;
  }`}const Q=`float archField(vec2 p){
  return max(-p.y,(length(vec2(p.x/${p.x},max(0.,p.y-${p.spring})/${p.rise}))-1.)*${p.rise});
}
bool throughWall(vec3 a, vec3 b){
  if(max(a.z,b.z)<=9.||min(a.z,b.z)>=9.6)return true;
  vec2 t=abs(a.z-b.z)<1.e-7?vec2(0.,1.):clamp((vec2(9.,9.6)-a.z)/(b.z-a.z),0.,1.);
  return max(archField(mix(a.xy,b.xy,t.x)),archField(mix(a.xy,b.xy,t.y)))<=0.;
}
bool hitLeaf(vec3 a, vec3 b, float side){
  // Exact segment vs oriented box zero surface in each hinge's local coordinates.
  float c=cos(uDoor), s=sin(uDoor);
  mat2 basis=mat2(-side*c,side*s,s,c);
  vec2 h=vec2(1.06*side,${p.hinge});
  a.xz=basis*(a.xz-h);b.xz=basis*(b.xz-h);
  vec3 d=b-a;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.012,.018,-.045)-a)/d, v=(vec3(1.055,2.252,.045)-a)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
`,U=`float bulkheadArchField(vec2 zy){
  return max(-zy.y,(length(vec2((zy.x-${i.z})/${i.halfZ},max(0.,zy.y-${i.spring})/${i.rise}))-1.)*${i.rise});
}
bool throughBulkhead(vec3 a, vec3 b){
  if(max(a.z,b.z)<=9.6||max(a.x,b.x)<=float(${i.x0})||min(a.x,b.x)>=float(${i.x1}))return true;
  vec2 t=abs(a.x-b.x)<1.e-7?vec2(0.,1.):clamp((vec2(float(${i.x0}),float(${i.x1}))-a.x)/(b.x-a.x),0.,1.);
  vec2 p0=mix(a.zy,b.zy,t.x), p1=mix(a.zy,b.zy,t.y);
  if(p0.x>9.6 && bulkheadArchField(p0)>0.)return false;
  if(p1.x>9.6 && bulkheadArchField(p1)>0.)return false;
  return true;
}
bool hitBulkheadLeaf(vec3 a, vec3 b, float side){
  // Watertight bronze door leaves hinged at (${i.hinge}, ${i.z} + 1.11*side), swinging into +X.
  float c=cos(uDoor2), s=sin(uDoor2);
  mat2 basis=mat2(c,s,side*s,-side*c);
  vec2 h=vec2(float(${i.hinge}),float(${i.z})+1.11*side);
  vec2 al=basis*(a.xz-h), bl=basis*(b.xz-h);
  vec3 a3=vec3(al.x,a.y,al.y), b3=vec3(bl.x,b.y,bl.y);
  vec3 d=b3-a3;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.06,.02,-.015)-a3)/d, v=(vec3(.06,2.33,1.105)-a3)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
`,V=`  if(max(a.z,b.z)>9.&&min(a.z,b.z)<10.57){
    if(!throughWall(a,b))return false;
    if(min(a.y,b.y)<2.26 && max(a.z,b.z)>9.41 && min(a.x,b.x)<1.11 && max(a.x,b.x)>-1.11 &&
       (hitLeaf(a,b,1.)||hitLeaf(a,b,-1.)))return false;
  }
`,ee=`  if(max(a.z,b.z)>9.6 && max(a.x,b.x)>float(${i.x0}) && min(a.x,b.x)<8.74){
    if(!throughBulkhead(a,b))return false;
    if(min(a.y,b.y)<2.34 && max(a.x,b.x)>7.48 && min(a.z,b.z)<32.36 && max(a.z,b.z)>30.04 &&
       (hitBulkheadLeaf(a,b,1.)||hitBulkheadLeaf(a,b,-1.)))return false;
  }
`,ae=`  // The older plant's rectangle is only present between its original end walls.
  for(int i=0;i<2;i++){
    float x=5.5+.4*float(i);
    if((a.x-x)*(b.x-x)<0.){
      vec2 yz=mix(a.yz,b.yz,(x-a.x)/(b.x-a.x));
      if(yz.y<9. && (abs(yz.y)>.7||yz.x<0.||yz.x>2.35))return false;
    }
  }
`,te=`// Two caged amber work lamps over the watertight door, one on each face of the bulkhead.
vec3 lampAt(vec3 p){return vec3(p.x<7.35?6.68:8.06,3.29,${i.z});}
vec3 doorLamp(vec3 p, vec3 n, out vec3 L){
  vec3 d=lampAt(p)-p;
  float r2=dot(d,d);
  L=d*inversesqrt(max(r2,1.e-4));
  if(r2>42.||p.z<${(i.z-6.5).toFixed(1)}||!clearPath(lampAt(p),p+n*.045))return vec3(0.);
  return vec3(1.,.53,.17)*7.2*(1.-smoothstep(16.,42.,r2))/(1.1+r2)*smoothstep(-.35,.45,L.y);
}
`,oe=`
const vec3 pilotLight=vec3(0.,3.015,8.64);
vec3 pilot(vec3 p, vec3 n, float t){
  vec3 delta=pilotLight-p;
  float r2=dot(delta,delta);
  if(uLamp<=0. || r2>30. || !clearPath(pilotLight,p+n*.002))return vec3(0.);
  float atten=(1.-smoothstep(12.,30.,r2))/(1.+r2);
  return vec3(1.,.54,.19)*max(0.,dot(normalize(delta),n))*atten*(2.25+.075*sin(t*6.));
}
`,O=[34.86,2.7,36.93];`${O.map(l).join(",")}${O.map(l).join(",")}`;const re={0:"",1:", uDoor",2:", uDoor2",3:", uDoor3",4:", uDoor4",5:", uDoor5"},se={0:"",1:Q,2:U,3:j(q,3),4:j(P,4),5:j(D,5)},ie={0:ae,1:V,2:ee,3:Z(q,3),4:Z(P,4,"max(a.z,b.z)>50.4 && min(a.z,b.z)<70.4"),5:Z(D,5,"max(a.x,b.x)>39.")};function ne(e){const a=[...e].sort((t,o)=>(t||9)-(o||9));return`
uniform float uOcclusion${a.map(t=>re[t]).join("")}, uLamp;
${a.map(t=>se[t]).join("")}
bool clearPath(vec3 a,vec3 b){
  if(uOcclusion<.5)return true;
${a.map(t=>ie[t]).join("")}
  return true;
}
`}ne([0,1,2])+oe+te;const le={x0:39.4,x1:63.4,z1:95.3,cx:51.4,pool:{z0:77.8},jetty:{half:2,end:91.5},piers:[40.8,46.2,56.6,62],pierHalf:.8,pierZ:[78.1,79.7],pilasterZ:72.1},_={x0:40.4,x1:62.4,z0:50.4,z1:70.4,cz:60.4,nave:6.6,apse:{x:53.5,r:7.7},pool:{x0:45.4,x1:57.4,z0:55.4,z1:65.4},posts:[40.75,45.1,49.3,53.5]},ce=(e,a=.9)=>[{c:e,half:1.05,sill:a,spring:2.55},{c:e,half:.46,sill:5,spring:5.62}];[-7.4,-3.5,0,3.5,7.4].flatMap(e=>ce(+(_.cz+e).toFixed(4),e===0?.12:.9));const{nave:H,apse:S,cz:G}=_,fe=(e,a=0)=>[S.x+S.r*Math.cos(e),a,G+H*Math.sin(e)],he=[..._.posts.flatMap(e=>[-1,1].map(a=>[e,0,G+a*H])),...[1,2,3,4,5,6].map(e=>fe(-Math.PI/2+Math.PI*e/7))],I={lock:{x0:32.3,x1:35.1,z0:38,z1:40.6},x0:27.7,x1:39.7,z0:40.6,z1:62.6,cx:33.7,pier:{inner:4.3,outer:5.1},strips:[[40.6,42],[45.2,46],[49.2,50],[53.2,54],[57.2,58],[61.2,62.6]],pool:{x0:30.4,x1:37,z0:44.2,z1:59},niche:{half:1.25},bowl:{z:62.2,r:1.02}},xe=[{side:-1,z:41.02},{side:1,z:41.02},{side:1,z:45.87},{side:-1,z:49.87},{side:1,z:53.87},{side:-1,z:57.87}],ue=1.42;xe.map(({side:e,z:a},t)=>({at:[I.cx+e*4.03,ue+.05,a],dir:[-e*.8,.22,t%2?.55:-.55]}));const W=.15/2;function me(e,a){return Math.abs(e)>3.2||Math.abs(a)>6.5?0:e<=-1.8&&a>=4.1?(-1.45+4.1/13)*(6.5-a)/2.4:-1.45+a/13}const m=[[-7,-p.x,p.z0,p.z1],[p.x,15.4,p.z0,p.z1],[-7,-7,p.z1,33.6],[i.x0,i.x1,p.z1,i.z-i.halfZ],[i.x0,i.x1,i.z+i.halfZ,37.7],[i.x1,35.7,24.7,24.7],[i.x1,k.centre-k.house.half,37.7,37.7],[k.centre+k.house.half,35.7,37.7,37.7],[35.7,35.7,24.7,37.7],[11.2,32.2,27.9,34.5],[-4.35,4.35,12.55,30.75],[4.35,4.69,14.53,15.27],[-4.69,-4.35,27.93,28.67],[4.49,5.09,33.19,33.61],[-5.09,-4.49,33.19,33.61],[-1.8-W,-1.8+W,4.1,6.5],[5.5,5.9,-9,-.7],[5.5,5.9,.7,9],[5.9,7.2,.74,.82],[5.9,15.4,-1.7,-1],[5.9,15.4,1,1.7],[4.315,5.5,-7.965,-5.235],[4.315,5.5,5.235,7.965]];for(const e of[-4.7,-4.02])m.push([e-.265,e+.265,1.072,1.488]);for(const e of[-8,-5,-1.4,1.4,5,8])m.push([3.34,3.66,e-.16,e+.16]);for(const e of[-3.25,3.25])m.push([5.3,5.5,e-1.25,e+1.25]);for(const e of[-2.4,-1.2,0,1.2,2.4])m.push([e-.24,e+.24,-7.15,-6.57]);for(const[e,a]of[[-3.2,-4.6],[3.2,-4.6],[3.2,4.6]])m.push([e-.2,e+.2,a-.28,a+.28]);for(const e of[7.6,9.9,12.2])for(const a of[-1,1]){const t=1.24*a;m.push([e,e,t,t,.45]),m.push([e+.49,e+.83,a*.75,a*.75])}for(const e of[-1,1]){for(let a=0;a<=5;a++){const t=9.6+4.8*a;m.push([6.73*e,6.73*e,t,t,.36])}for(let a=0;a<=7;a++){const t=i.x1+4*a;m.push([t,t,i.z+e*6.32,i.z+e*6.32,.25])}}{const{centre:e,half:a,lo:t,hi:o}=k,n=k.house.half,{lock:s,x0:h,x1:c,z0:r,z1:f,cx:u,pier:b,pool:d,niche:$,bowl:v}=I;m.push([e-n,e-a,t,o],[e+a,e+n,t,o],[s.x0,s.x0,s.z0,s.z1],[s.x1,s.x1,s.z0,s.z1],[h,s.x0,r,r],[s.x1,c,r,r],[h,h,r,f],[h,c,f,f],[c,c,r,L.centre-L.half],[c,c,L.centre+L.half,f],[d.x0,d.x1,d.z0,d.z1],[u,u,v.z,v.z,v.r+.1],[u-$.half-.6,u+$.half+.6,f-.2,f]);for(const[T,F]of I.strips)for(const w of[-1,1]){const R=u+w*(b.inner-.05),E=u+w*(b.outer+.05);m.push([Math.min(R,E),Math.max(R,E),T-.05,F+.05])}}{const{lo:e,hi:a,centre:t,half:o}=L,{x0:n,x1:s,z0:h,z1:c,pool:r}=_,f=.34;m.push([e,a,h,t-o],[e,a,t+o,c],[n,s,h,h],[s,s,h,c],[r.x0-f,r.x1+f,r.z0-f,r.z1+f]);for(const[u,,b]of he)m.push([u,u,b,b,.33])}{const{lo:e,hi:a,centre:t,half:o}=K,{x0:n,x1:s,z1:h,cx:c,pool:r,jetty:f,piers:u,pierHalf:b,pierZ:d,pilasterZ:$}=le;m.push([n-1,t-o,e,a],[t+o,s+1,e,a],[n-1,n,a,h],[s,s+1,a,h],[n-1,c-f.half,r.z0,h],[c+f.half,s+1,r.z0,h],[c-f.half,c+f.half,f.end,h]);for(const v of u)m.push([v-b,v+b,...d],[v-b,v+b,a,$])}const x=X(19841015),z=(e,a)=>e+(a-e)*x(),A=new Map,C=1e5;for(let e=0;e<C;e++){let a,t;const o=x(),n=x()>.5?1:-1,s=o<.154;if(s){const[d,$,v,T]=B[Math.floor(x()*B.length)],F=x()*Math.PI*2,w=Math.sqrt(x());a=d+v*Math.cos(F)*w,t=$+T*Math.sin(F)*w}else if(o<.33){const d=x()<.66,$=z(0,Math.PI*2),v=z(.91,1.25)+.13*Math.sin(9*$);a=(d?-.25:1.05)+Math.cos($)*v*(d?2.42:1.8),t=(d?3.15:-4.35)+Math.sin($)*v*(d?1.7:1.42)}else o<.55?(a=z(-3.16,3.16),t=z(-6.46,6.46),x()<.55&&(a=n*(3.175-.59*x()**3))):o<.73?(a=z(5.96,15.32),t=n*(1.63-1.6*x()**2)):o<.78?(t=z(4.2,6.48),a=-1.8+n*.4*x()**2):o<.793?(a=5.46-.31*x()**2,t=n*z(1.38,5.03)):o<.92?(a=n*(5.49-2.16*x()**2.3),t=z(-8.95,8.95)):(a=z(-5.43,5.43),t=n*(8.95-2.36*x()**2));const h=o>=.78&&o<.793,c=!h&&x()<(s?.73:.864),r=Math.floor(a/2)+":"+Math.floor(t/2)+":"+Number(c);A.has(r)||A.set(r,[]);const f=c?z(.0015,.0085):.006+.044*x()**6,u=c?{thickness:.62*f,tilt:z(0,.044)}:Y(x),b=h?9:c?Math.floor(x()*4):4+Math.floor(x()*5);A.get(r).push(a,me(a,t),t,f,u.thickness,b,z(0,Math.PI*2),u.tilt),e%1e4===0&&self.postMessage({done:e})}const N=Array.from(A.values(),e=>new Float32Array(e));self.postMessage({data:N,done:C},{transfer:N.map(e=>e.buffer)})})();
