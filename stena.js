// zid od opeke na katerega z gladilko nanesemo omet (WebGL, brez knjižnic)
const VS=`attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS=`precision highp float;varying vec2 v;uniform vec2 R;uniform float S,F,T;uniform vec3 Lp;uniform sampler2D cd,cn,ch,on,ma,mo;
float th(vec2 q,vec2 b){float c=mix(texture2D(ma,q).r,1.,F);float n=texture2D(on,b*1.9).r-.5;return c*1.22-(texture2D(ch,b).r-.5)*.30-n*.55-(1.-c)*.1;}
void main(){vec2 px=vec2(v.x,1.-v.y)*R/S;vec2 b=px/620.;vec2 q=v;vec2 e=vec2(1.6)/R*S;
 float t=th(q,b),a=smoothstep(.36,.50,t);
 float tx=th(q+vec2(e.x,0.),b+vec2(1.6/620.,0.))-th(q-vec2(e.x,0.),b-vec2(1.6/620.,0.)),ty=th(q+vec2(0.,e.y),b-vec2(0.,1.6/620.))-th(q-vec2(0.,e.y),b+vec2(0.,1.6/620.));
 float rob=smoothstep(.30,.42,t)*(1.-smoothstep(.55,.95,t));
 float sx=texture2D(ma,q+vec2(e.x,0.)).r-texture2D(ma,q-vec2(e.x,0.)).r,sy=texture2D(ma,q+vec2(0.,e.y)).r-texture2D(ma,q-vec2(0.,e.y)).r;
 vec3 nb=texture2D(cn,b).xyz*2.-1.;nb.xy*=1.35;vec3 no=texture2D(on,b*.9).xyz*2.-1.;no.xy=no.xy*.34-vec2(sx,sy)*(1.-F)*2.6-vec2(tx,ty)*rob*2.2;
 vec3 N=normalize(mix(nb,no,a));vec3 P=vec3(v.x*R.x/R.y,v.y,0.);vec3 L=normalize(vec3(Lp.x*R.x/R.y,Lp.y,Lp.z)-P);float d=max(dot(N,L),0.);
 float mok=texture2D(mo,q).r*(1.-F);
 vec3 br=pow(texture2D(cd,b).rgb,vec3(2.2))*vec3(1.42,1.22,1.12);float ao=mix(.5,1.08,smoothstep(.25,.75,texture2D(ch,b).r));
 vec2 so=normalize(L.xy)*7./R*S;float se=smoothstep(.36,.62,th(q+so,b+vec2(so.x,-so.y)*R/S/620.))*(1.-a);
 vec3 suh=vec3(.80,.775,.72),mk=vec3(.40,.39,.37);vec3 om=mix(suh,mk,mok*.85);
 vec3 c=mix(br*ao*(1.-se*.62),om,a);
 vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(N,H),0.),38.)*mok*a*.42;
 c=c*(.30+1.02*d)+sp;c*=mix(1.,.86+.14*smoothstep(1.25,.2,distance(v,vec2(.35,.72))),1.);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));gl_FragColor=vec4(c,1.);}`;
export async function stena(cv,gl_,{foto='foto/',mir=false,naPokrito=()=>{}}={}){
  const g=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!g)throw Error('brez webgl');
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},pr=g.createProgram();
  g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'p');g.vertexAttribPointer(g.getAttribLocation(pr,'p'),2,g.FLOAT,false,0,0);
  const U=n=>g.getUniformLocation(pr,n),slika=n=>new Promise((o,x)=>{const i=new Image;i.onload=()=>o(i);i.onerror=x;i.src=foto+n});
  const tx=(k,n,src,rep)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+k);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,rep?0:1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);
    const w=rep?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(rep){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(U(n),k)};
  const I=await Promise.all(['opeka.jpg','opeka-n.jpg','opeka-h.jpg','omet-n.jpg'].map(slika));
  ['cd','cn','ch','on'].forEach((n,k)=>tx(k,n,I[k],1));
  const plat=()=>{const c=document.createElement('canvas');return[c,c.getContext('2d',{willReadFrequently:false})]},[mc,m]=plat(),[wc,wx]=plat();
  // čopič: sled gladilke s črtami
  const BL=168,BW=34,[bc,bx]=plat();bc.width=BW*2;bc.height=BL*2;{let r=11;const rnd=()=>(r=r*16807%2147483647)/2147483647;
    for(let y=0;y<BL*2;y++){const u=y/(BL*2),rob=Math.min(1,Math.min(u,1-u)*9+rnd()*.12),s=.80+.13*Math.sin(u*43)+.07*Math.sin(u*117+2)+rnd()*.10;const q=bx.createLinearGradient(0,0,BW*2,0),al=Math.max(0,rob*s);q.addColorStop(0,`rgba(255,255,255,0)`);q.addColorStop(.25,`rgba(255,255,255,${al*.55})`);q.addColorStop(.75,`rgba(255,255,255,${al*.55})`);q.addColorStop(1,`rgba(255,255,255,0)`);bx.fillStyle=q;bx.fillRect(0,y,BW*2,1)}}
  let W=1,H=1,ms=.6,pol=0,cilj=0,tece=false,zad=0,mokro=0,avto=null,zadnja=null,kot=0,umaz=true,GX=26,GY=12,mreza=new Uint8Array(GX*GY),fill=0,koncano=false,luc=[.12,1.25,.62],lucc=[.12,1.25,.62];
  const ura=()=>window.__t??performance.now();
  const vel=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||(w===W&&h===H))return;const d=Math.min(2,devicePixelRatio);cv.width=w*d;cv.height=h*d;g.viewport(0,0,cv.width,cv.height);
    const st=[mc,wc].map(c=>{const k=document.createElement('canvas');k.width=Math.max(1,c.width);k.height=Math.max(1,c.height);k.getContext('2d').drawImage(c,0,0);return k});W=w;H=h;[[mc,m],[wc,wx]].forEach(([c,x],i)=>{c.width=Math.round(w*ms);c.height=Math.round(h*ms);x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);if(st[i].width>1)x.drawImage(st[i],0,0,c.width,c.height)});tx(4,'ma',mc,0);tx(5,'mo',wc,0);umaz=true;zagon()};
  const orodje=(x,y,k,vid)=>{gl_.style.transform=`translate(${x}px,${y}px) rotate(${k}rad)`;gl_.classList.toggle('dela',!!vid)};
  const zig=(x,y,k,sc)=>{for(const x2 of[m,wx]){x2.save();x2.translate(x*ms,y*ms);x2.rotate(k);x2.scale(ms*sc,ms*sc);x2.drawImage(bc,-BW/2,-BL/2,BW,BL);x2.restore()}
    for(let i=0;i<7;i++){const o=(i/6-.5)*BL*.86*sc,cx=Math.floor((x-Math.sin(k)*o)/W*GX),cy=Math.floor((y+Math.cos(k)*o)/H*GY);if(cx>=0&&cx<GX&&cy>=0&&cy<GY)mreza[cy*GX+cx]=1}};
  const sc=()=>Math.max(.82,Math.min(1.25,W/900));
  const poteg=(x,y)=>{if(koncano)return;const z=zadnja||[x,y],dx=x-z[0],dy=y-z[1],D=Math.hypot(dx,dy);if(D>1){const zel=Math.atan2(dy,dx)+(dx<0?Math.PI:0),c=Math.max(-.6,Math.min(.6,((zel+Math.PI*1.5)%(Math.PI)-Math.PI/2)));kot+=(c-kot)*Math.min(1,D/60)}
    const n=Math.max(1,Math.ceil(D/7));for(let i=1;i<=n;i++)zig(z[0]+dx*i/n,z[1]+dy*i/n,kot,sc());zadnja=[x,y];orodje(x,y,kot,true);mokro=1;umaz=true;lucc=[.12+.35*x/W,1.2,.62];zagon();
    const p=mreza.reduce((a,b)=>a+b,0)/mreza.length;if(p>.93&&!koncano&&!avto?.vse)konec()};
  const konec=()=>{koncano=true;gl_.style.opacity=0;cv.style.cursor='default';fill=1;avto=null;zagon();naPokrito(true)};
  // pot, ki jo gladilka naredi sama
  const pot=(vse)=>{const s=sc(),k=BL*s*.80,v=vse?Math.max(2,Math.ceil((H+20)/k)):Math.min(2,Math.ceil(H/k)),P=[];const y0=vse?(H-(v-1)*k)/2:BL*s*.46;for(let i=0;i<v;i++){const y=y0+i*k,a=[-30,y+14],b=[W*(vse?1.04:i?.60:.86),y-8];P.push(...(i%2?[b,a]:[a,b]))}return P};
  const zacni=vse=>{const P=pot(vse),D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));avto={P,D,s:0,v:(vse?1.75:.62)*Math.max(420,W)/1000,vse};zadnja=null;zagon()};
  const kader=()=>{const t=ura(),dt=Math.min(50,Math.max(0,t-zad));zad=t;let gib=false;
    if(avto){const A=avto,L=A.D[A.D.length-1];const s1=Math.min(L,A.s+dt*A.v);while(A.s<s1){A.s=Math.min(s1,A.s+9);let i=1;while(i<A.D.length-1&&A.D[i]<A.s)i++;if(!(i%2)){A.s=Math.max(A.s,A.D[i]-1);zadnja=null;const q=A.P[i];orodje(q[0],q[1],kot,true);if(A.s>=s1-1)break;continue}const u=(A.s-A.D[i-1])/Math.max(1,A.D[i]-A.D[i-1]),a=A.P[i-1],b=A.P[i],y=Math.sin(u*Math.PI)*-10;poteg(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+y)}
      if(A.s>=L){avto=null;zadnja=null;if(A.vse)konec();else{pocivaj();naPokrito(false)}}gib=true}
    if(pol!==fill){const v=dt/900;pol=fill>pol?Math.min(fill,pol+v):Math.max(fill,pol-v*2.4);gib=true}
    for(let i=0;i<3;i++){if(Math.abs(lucc[i]-luc[i])>.002){luc[i]+=(lucc[i]-luc[i])*(1-Math.exp(-dt/260));gib=true}}
    if(mokro>0){mokro=Math.max(0,mokro-dt/6500);wx.globalCompositeOperation='source-over';susi+=dt;if(susi>90){wx.fillStyle=`rgba(0,0,0,${Math.min(.5,susi/2600)})`;wx.fillRect(0,0,wc.width,wc.height);susi=0}umaz=true;gib=true;if(!mokro){wx.fillStyle='#000';wx.fillRect(0,0,wc.width,wc.height)}}
    if(umaz){for(const[k,c]of[[4,mc],[5,wc]]){g.activeTexture(g.TEXTURE0+k);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c)}umaz=false}
    const e=pol*pol*(3-2*pol);g.uniform2f(U('R'),cv.width,cv.height);g.uniform1f(U('S'),cv.width/W);g.uniform1f(U('F'),e);g.uniform3f(U('Lp'),...luc);g.drawArrays(g.TRIANGLES,0,3);return gib};
  let susi=0;const zanka=()=>{if(kader())requestAnimationFrame(zanka);else tece=false},zagon=()=>{if(tece||window.__rocno)return;tece=true;zad=ura();requestAnimationFrame(zanka)};
  gl_.style.setProperty('--s',Math.max(.82,Math.min(1.25,(cv.clientWidth||900)/900)));const pocivaj=()=>orodje(W*.74,H*.70,.28,false);
  let drzi=false;const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener('pointerdown',e=>{if(koncano)return;avto=null;drzi=true;zadnja=null;cv.setPointerCapture(e.pointerId);poteg(...xy(e))});
  cv.addEventListener('pointermove',e=>{if(drzi)for(const c of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])poteg(...xy(c))});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{drzi=false;zadnja=null;gl_.classList.remove('dela')});
  const znova=()=>{koncano=false;gl_.style.opacity=1;cv.style.cursor='none';fill=0;avto=null;zadnja=null;mreza.fill(0);for(const[c,x]of[[mc,m],[wc,wx]]){x.fillStyle='#000';x.fillRect(0,0,c.width,c.height)}umaz=true;pocivaj();zagon()};
  vel();new ResizeObserver(vel).observe(cv);pocivaj();kader();
  if(mir){fill=pol=0;zacni(false);for(let i=0;i<400&&avto;i++){zad=ura()-50;kader()}}
  return{sam:()=>zacni(false),vse:()=>{if(koncano)znova();zacni(true)},znova,kader,poteg:(x,y)=>poteg(x,y),spusti:()=>{zadnja=null},get koncano(){return koncano},get delez(){return mreza.reduce((a,b)=>a+b,0)/mreza.length}};
}
