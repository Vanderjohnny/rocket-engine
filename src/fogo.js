import * as T from 'three';
export const RUIDO=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb3(vec3 p){return n3(p)*.55+n3(p*2.1+3.)*.29+n3(p*4.3+7.)*.16;}`;
const VS=`varying vec2 q;varying vec3 N,P,O;uniform float L,R0,W,vac,abre;
void main(){float t=uv.y,a=uv.x*6.2831853;q=vec2(uv.x,t);float s=.85*sqrt(max(1.-t,0.))*(1.+.16*sin(min(t*5.,3.14159)));float v=(1.+abre*pow(t,.55))*(1.-t*.15);float r=R0*W*mix(s,v,vac);
vec3 n=vec3(cos(a),0.,sin(a));vec3 p=vec3(n.x*r,-t*L,n.z*r);O=n;mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=modelMatrix*instanceMatrix;
O+=instanceMatrix[3].xyz;
#endif
N=normalize(mat3(m)*n);vec4 w=m*vec4(p,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=RUIDO+`varying vec2 q;varying vec3 N,P,O;uniform float t,p,I,niti,diam,nd,duro,esc;uniform vec3 c1,c2;
void main(){float v=clamp(q.y,0.,1.);float f=pow(abs(dot(normalize(N),normalize(cameraPosition-P))),niti);float n=clamp(fb3(vec3(O.x*1.7,v*esc-t*esc*2.,O.z*1.7))*2.2-.6,0.,1.);
float ero=clamp(1.-v*1.25*(1.-n),0.,1.);float d=1.-.6*min(1.,diam)+diam*pow(.5+.5*cos(v*nd*6.2832),5.);
gl_FragColor=vec4(mix(c1,c2,clamp(v*1.5-.05,0.,1.))*(I*p*f*pow(1.-v,duro)*clamp(v*60.,0.,1.)*ero*d*(.4+.9*n)),1.);}`;
const geo=(()=>{const g=new T.CylinderGeometry(1,1,1,40,48,true);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,Math.pow(1-u.getY(i),1.25));return g})();
const CAM=[['externa',.60,[1,.19,.02],[1,.06,.004],1.25,1.4,0,.9,7.4,5],['media',.50,[1,.28,.12],[1,.11,.025],.7,1.5,.5,1.3,5.6,7],['nucleo',.30,[.32,.52,1],[.5,.25,1],2.0,1.7,2.4,1.7,4.6,9]];
export class Fogo{ // matrizes: posição de cada saída de motor (jato aponta para -y)
 constructor(matrizes,{escala=1,abre=3.4,comp=1,forca=1}={}){this.g=new T.Group();this.k=[];this.esc=escala;this.comp=comp;this.forca=forca;
  for(const[n,r,c1,c2,I,ni,di,du,co,es]of CAM){const u={t:{value:0},p:{value:0},L:{value:1},R0:{value:r*escala},W:{value:1},vac:{value:0},abre:{value:abre},I:{value:I*forca},niti:{value:ni},diam:{value:di},nd:{value:6},duro:{value:du},esc:{value:es},c1:{value:new T.Vector3(...c1)},c2:{value:new T.Vector3(...c2)}};
   const m=new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
   const o=new T.InstancedMesh(geo,m,matrizes.length);matrizes.forEach((x,i)=>o.setMatrixAt(i,x));o.frustumCulled=false;o.renderOrder=6;this.g.add(o);this.k.push({n,u,o,co})}}
 passo(t,p,vac,pop=0){const ar=1-vac,tr=1+.035*Math.sin(t*47)+.03*Math.sin(t*83)+.02*Math.sin(t*129);this.g.visible=p>.004;if(!this.g.visible)return;
  for(const{n,u,co}of this.k){let f=p*(n=='externa'?Math.pow(ar,.35)+.05:n=='media'?.55+.45*ar:.25+.75*ar);if(n=='externa')f+=pop*1.5;if(n!='nucleo')f*=1-.72*vac;else f*=1-.45*vac;
   u.p.value=f;u.t.value=t%600;u.nd.value=(5.2+2.6*(1-p))*(1-.55*vac);u.L.value=this.esc*this.comp*co*(.3+.7*p)*(1+1.1*vac)*tr;u.W.value=.9+.1*p+pop*.7;u.vac.value=Math.pow(Math.max(0,vac*1.02-.02),1.6)}}
 quantos(n){for(const k of this.k)k.o.count=n}}
export class Nuvens{ // fumaça macia, sempre virada para a câmera
 constructor(n){this.n=n;const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);this.a=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.c=new T.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute('a',this.a);g.setAttribute('c',this.c);g.instanceCount=n;
  this.o=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{chao:{value:0}},vertexShader:`attribute vec4 a,c;varying float al;uniform float chao;varying vec2 p;varying vec4 k;varying float id;void main(){p=position.xy;k=c;id=float(gl_InstanceID)*1.37;vec4 v=viewMatrix*vec4(a.xyz,1.);float r=float(gl_InstanceID)*2.4;v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*a.w;k.a*=smoothstep(a.w*.2,a.w*1.6,-v.z);vec3 w=(inverse(viewMatrix)*v).xyz;al=(w.y-chao)/a.w;gl_Position=projectionMatrix*v;}`,
   fragmentShader:RUIDO+`varying vec2 p;varying vec4 k;varying float id;varying float al;void main(){float d=length(p);float n=fb3(vec3(p*2.3+mod(id,17.)*3.1,mod(id,7.)));float o=smoothstep(1.,.05,d+(n-.5)*.9)*k.a*smoothstep(0.,.55,al);if(o<.004)discard;gl_FragColor=vec4(k.rgb*(.55+.9*n),o);}`}));this.o.frustumCulled=false;this.o.renderOrder=4}
 por(i,x,y,z,r,cr,cg,cb,al){this.a.array.set([x,y,z,r],i*4);this.c.array.set([cr,cg,cb,al],i*4)}
 pronto(){this.a.needsUpdate=this.c.needsUpdate=true}}
