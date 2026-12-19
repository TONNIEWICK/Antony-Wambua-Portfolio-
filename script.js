const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.vid').forEach(v=>v.addEventListener('error',async()=>{if(v.dataset.fix)return;v.dataset.fix=1;try{const u=v.currentSrc||v.getAttribute('src');v.src=URL.createObjectURL(await (await fetch(u)).blob());v.load()}catch(e){}}));
document.querySelectorAll('.gal .card').forEach(c=>c.onclick=()=>{$('#lb img').src=c.querySelector('img').src;$('#lb').showModal()});
$('#lb').onclick=()=>$('#lb').close();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -2% 0px'});
document.querySelectorAll('.card').forEach(c=>{if(!still){c.classList.add('rv');io.observe(c)}
c.onpointermove=e=>{if(still||e.pointerType=='touch')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
c.onpointerleave=()=>c.style.transform=''});
document.querySelectorAll('h2,section>p').forEach(e=>{if(!still){e.classList.add('rv');io.observe(e)}});
document.querySelectorAll('.grid,.svc').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%3)*.06+'s')));
addEventListener('scroll',()=>{const h=document.documentElement;h.style.setProperty('--sy',scrollY);h.style.setProperty('--p',scrollY/Math.max(1,h.scrollHeight-innerHeight))},{passive:true});
const links=[...document.querySelectorAll('nav a')];
function mark(){let a=links[0];links.forEach(l=>{if($(l.hash).getBoundingClientRect().top<innerHeight/2)a=l});
if(innerHeight+scrollY>=document.body.scrollHeight-4)a=links[5];
$('#pill').style.left=a.offsetLeft+'px';$('#pill').style.width=a.offsetWidth+'px'}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
// 3D shape that morphs on every tap (ray-marched in GLSL)
const COL=[[[.35,.2,.15],[.9,.55,.4]],[[.07,.14,.33],[.95,.7,.25]],[[.5,.56,.72],[1,.97,.9]],[[.1,.2,.5],[.45,.65,1]],[[.06,.1,.25],[.35,.5,.9]],[[.6,.38,.1],[1,.78,.35]],[[.45,.55,.75],[.97,.95,.9]],[[.65,.25,.38],[1,.68,.72]]];
const c=$('#blob'),g=c.getContext('webgl',{premultipliedAlpha:false});
let from=0,to=0,k=1,t0=0,m=[0,0],render=()=>{};
const go=()=>{if(k<.6)return;from=to;to=(to+1)%8;k=still?1:0;t0=performance.now();if(still)from=to;render(performance.now())};
if(g){
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float t,R,a,b,k;uniform vec2 m;uniform vec3 c1,c2;
vec3 rx(vec3 p,float q){float c=cos(q),s=sin(q);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec3 ry(vec3 p,float q){float c=cos(q),s=sin(q);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
vec3 rz(vec3 p,float q){float c=cos(q),s=sin(q);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float h,float r){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float cc(vec3 p,float h,float r1,float r2){vec2 q=vec2(length(p.xz),p.y);vec2 k1=vec2(r2,h),k2=vec2(r2-r1,2.*h);vec2 ca=vec2(q.x-min(q.x,(q.y<0.)?r1:r2),abs(q.y)-h);vec2 cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);float s=(cb.x<0.&&ca.y<0.)?-1.:1.;return s*sqrt(min(dot(ca,ca),dot(cb,cb)));}
float tor(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float chr(vec3 p,out float M){p.y+=.04*sin(t*3.);float d,x;d=bx(p-vec3(0,.2,0),vec3(.3,.36,.18),.12);M=1.;
x=cap(p,vec3(-.38,.45,0),vec3(-.5,.2,0),.11);if(x<d){d=x;M=1.;}
vec3 S=vec3(.38,.45,0.),E=vec3(.68,.32,0.);float w=.55*sin(t*6.);vec3 dr=vec3(sin(w),cos(w),0.);vec3 Hh=E+dr*.36;
x=cap(p,S,E,.11);if(x<d){d=x;M=1.;}
float sk=length(p-vec3(0,.78,0))-.27;sk=min(sk,cy(p-vec3(0,.55,0),.12,.09));sk=min(sk,cap(p,vec3(-.5,.2,0),vec3(-.48,-.12,.04),.085));sk=min(sk,length(p-vec3(-.48,-.2,.05))-.1);sk=min(sk,cap(p,E,Hh,.085));sk=min(sk,length(p-(Hh+dr*.08))-.1);
if(sk<d){d=sk;M=0.;}
x=max(length(p-vec3(0,.83,-.03))-.285,max(.79-p.y,p.z-.1));if(x<d){d=x;M=3.;}
x=cap(vec3(abs(p.x),p.y,p.z),vec3(.14,-.15,0),vec3(.14,-.78,0),.12);if(x<d){d=x;M=2.;}
x=bx(vec3(abs(p.x)-.14,p.y+.88,p.z-.07),vec3(.11,.06,.17),.05);if(x<d){d=x;M=4.;}
x=length(vec3(abs(p.x)-.09,p.y-.8,p.z-.25))-.035;if(x<d){d=x;M=5.;}
return d*.9;}
float sh(float i,vec3 p){
if(i<.5){float M;return chr(p,M);}
if(i<1.5){p=rz(p,.7);p.y+=.18;float d=cy(p,.7,.14);d=min(d,cc(p+vec3(0,.9,0),.2,.02,.14));d=min(d,cy(p-vec3(0,.72,0),.05,.15));return min(d,bx(p-vec3(.17,.35,0),vec3(.03,.3,.05),.02));}
if(i<2.5){p=rx(p,.45);p=ry(p,.3);p.y-=.2*p.z*p.z+.03*sin(p.x*4.+t*2.);return bx(p,vec3(.75,.025,.95),.02)*.7;}
if(i<3.5){p=rx(p,.5);p=ry(p,-.5);float d=bx(p,vec3(.7,.26,.95),.04);d=max(d,-bx(p-vec3(.08,0,0),vec3(.68,.2,.99),0.));return min(d,bx(p-vec3(.08,0,0),vec3(.64,.17,.92),.02));}
if(i<4.5){p=rx(p,.9);vec3 q=vec3(abs(p.x),p.y,p.z);float d=bx(p,vec3(.55,.14,.3),.12);d=sm(d,cap(q,vec3(.5,0,.05),vec3(.7,-.03,.5),.19),.15);
d=min(d,length(p-vec3(.5,.2,-.12))-.055);d=min(d,length(p-vec3(.5,.2,.08))-.055);d=min(d,length(p-vec3(.4,.2,-.02))-.055);d=min(d,length(p-vec3(.6,.2,-.02))-.055);
d=min(d,bx(p-vec3(-.45,.2,-.02),vec3(.13,.03,.04),.01));return min(d,bx(p-vec3(-.45,.2,-.02),vec3(.04,.03,.13),.01));}
if(i<5.5){p=ry(p,.7);p=rx(p,.2);p.y+=.1;float d=min(bx(p,vec3(.55,.06,.55),.03),bx(p-vec3(0,.6,-.52),vec3(.55,.5,.05),.03));return min(d,cy(vec3(abs(p.x)-.48,p.y+.5,abs(p.z)-.48),.45,.06));}
if(i<6.5){p=rx(p,.4);float d=max(cc(p,.6,.5,.65),-cc(p-vec3(0,.12,0),.6,.42,.58));vec3 q=p-vec3(.72,.05,0);return min(d,max(tor(vec3(q.x,q.z,q.y),vec2(.3,.07)),.55-p.x));}
p=rx(p,.2);p.y+=.05;float d=ell(vec3(abs(p.x)-.32,p.y,p.z),vec3(.58,.62,.88));d+=.035*sin(11.*p.x+3.*p.y)*sin(10.*p.y+2.*p.z)*sin(11.*p.z);
d=sm(d,ell(p-vec3(0,-.5,-.55),vec3(.4,.22,.3)),.1);return min(d,cap(p,vec3(0,-.45,-.1),vec3(0,-.95,0),.13));}
vec3 cq(vec3 p){vec3 q=ry(p,.5*sin(t*.7)+m.x*.6);return rx(q,-m.y*.25);}
float map(vec3 p){vec3 q=ry(p,t*.35+m.x*.8);q=rx(q,-m.y*.4);vec3 qc=cq(p);if(k>.999)return sh(b,b<.5?qc:q);float e=k*k*(3.-2.*k);
return mix(sh(a,a<.5?qc:q),sh(b,b<.5?qc:q),e)+.07*sin(3.14159*e)*sin(4.*q.x+t*5.)*sin(4.*q.y+t*4.);}
void main(){vec2 u=gl_FragCoord.xy/R*2.-1.;vec3 o=vec3(0,0,3.3),r=normalize(vec3(u,-2.4));float l=0.;
for(int i=0;i<80;i++){float h=map(o+r*l);l+=h*.6;if(h<.003||l>8.)break;}
if(l>8.){gl_FragColor=vec4(0);return;}
vec3 q=o+r*l;vec2 e=vec2(.004,-.004);vec3 n=normalize(e.xyy*map(q+e.xyy)+e.yyx*map(q+e.yyx)+e.yxy*map(q+e.yxy)+e.xxx*map(q+e.xxx));
float f=pow(1.-max(dot(n,-r),0.),2.),sp=pow(max(dot(n,normalize(vec3(m+vec2(-.5,.8),1))),0.),30.);
vec3 col=mix(c1,c2,n.y*.5+.5);col=mix(col,vec3(1,.93,.8),f*.8)+sp;
float ee=k*k*(3.-2.*k),wc=k>.999?(b<.5?1.:0.):((a<.5?1.-ee:0.)+(b<.5?ee:0.));
if(wc>0.){float M;chr(cq(q),M);vec3 mc=M<.5?vec3(.62,.38,.25):M<1.5?vec3(.88,.07,.1):M<2.5?vec3(.1,.16,.36):M<3.5?vec3(.07,.05,.05):M<4.5?vec3(.93):vec3(.03);
float df=clamp(dot(n,normalize(vec3(-.4,.7,.6)))*.5+.5,0.,1.);col=mix(col,mc*(.4+.7*df)+sp*.3+f*.12,wc);}
gl_FragColor=vec4(col,1);}`;
const p=g.createProgram();
[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,FS]].forEach(([type,src])=>{const h=g.createShader(type);g.shaderSource(h,src);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));g.attachShader(p,h)});
g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());
g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(p,n);
addEventListener('pointermove',e=>m=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2]);
render=ms=>{const w=Math.min(c.clientWidth*Math.min(devicePixelRatio,2),600)|0;if(c.width!=w||c.height!=w)c.width=c.height=w;
if(k<1)k=Math.min(1,(ms-t0)/1100);const e=k*k*(3-2*k),A=COL[from],B=COL[to],L=(x,y)=>x.map((v,i)=>v+(y[i]-v)*e);
g.viewport(0,0,w,w);g.uniform1f(U('t'),still?2:ms/900);g.uniform1f(U('R'),w);g.uniform1f(U('a'),from);g.uniform1f(U('b'),to);g.uniform1f(U('k'),k);
g.uniform2f(U('m'),m[0],m[1]);g.uniform3fv(U('c1'),L(A[0],B[0]));g.uniform3fv(U('c2'),L(A[1],B[1]));g.drawArrays(g.TRIANGLES,0,3)};
const loop=ms=>{render(ms);if(!still)requestAnimationFrame(loop)};requestAnimationFrame(loop);
let d0;c.addEventListener('pointerdown',e=>d0=[e.clientX,e.clientY,performance.now()]);
c.addEventListener('pointerup',e=>{if(d0&&Math.hypot(e.clientX-d0[0],e.clientY-d0[1])<12&&performance.now()-d0[2]<500)go()});
c.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}});
window.__shape=i=>{from=to=i;k=1;render(performance.now())};
}
