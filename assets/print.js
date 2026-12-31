// IntoRest print motion: ten 3D scenes, each inked with its own print screen.
// Pass 1 marches the form into shade, material and surface coordinates. Pass 2 prints it.
(()=>{
const V='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FORM=`precision highp float;precision highp int;
uniform vec2 R,P,E;uniform vec4 K;uniform float t,N,cut;uniform sampler2D X;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
#define TAU 6.2831853
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ease(float x){x=clamp(x,0.,1.);return x<.5?16.*x*x*x*x*x:1.-pow(2.-2.*x,5.)/2.;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
vec3 pick(vec3 a,vec3 b){return a.x<b.x?a:b;}
float W;
float ink2(vec2 p){vec2 q=abs(p)-E;vec2 u=clamp(p/E*.5+.5,.003,.997);return texture(X,vec2(u.x,1.-u.y)).r+length(max(q,0.));}
float slab(vec3 p,float h,float r){vec2 w=vec2(ink2(p.xy)+r,abs(p.z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
// K: first syllable edge, advance, baseline, slant. The cut follows the 12 degree lean of the slanted face.
float cell(vec3 p){return clamp(floor((p.x-K.x-(p.y-K.z)*K.w)/K.y),0.,N-1.);}
float mid(float i){return N<1.5?0.:K.x+(i+.5)*K.y-K.z*K.w;}
#if TYPE
vec3 map(vec3 p){
#if SCENE==0
 p.xz*=rot(.24*sin(TAU*t));p.yz*=rot(-.10);p*=1.14;vec3 q=p;q.z+=.10*sin(q.x*2.2+TAU*t);vec3 m=vec3(slab(q,.13,.006)*.8,3.,p.z*3.);
 q=p;q.xy*=rot(-.24);q.yz*=rot(.22);float r=length(q.xz);vec3 g=vec3(max(abs(q.y)-.010,abs(r-1.36)-.05),2.,r*5.);m=pick(m,g);
 q.xz*=rot(TAU*t);return pick(m,vec3(length(q-vec3(1.36,0,0))-.095,1.,q.y*4.));
#elif SCENE==1
 p.xz*=rot(.30+.12*sin(TAU*t));float w=p.x*2.6-TAU*t;p.z+=.20*sin(w)*(.55+.45*smoothstep(-1.2,1.2,p.x));p.y+=.05*sin(w+.8);
 float s=slab(p,.11,.012)*.68;return vec3(s,p.z>.095?1.:2.,p.y*3.+.25*sin(w));
#elif SCENE==2
 p.xz*=rot(.14+.16*sin(TAU*t));p.yz*=rot(-.12);float i=cell(p),b=abs(sin(TAU*t+i*1.5708));p.y+=.05-.16*b;vec3 q=p;q.x-=mid(i);q.xy*=rot(.09*sin(TAU*t+i*3.1416));q.x+=mid(i);
 return vec3(slab(q,.15,.05)*.75,1.+step(.5,mod(i,2.)),p.y);
#elif SCENE==3
 p.xz*=rot(.16+.20*sin(TAU*t));p.yz*=rot(-.14);float i=cell(p),k=1.+.22*sin(TAU*(2.*t)+i*2.4);p.y=(p.y+E.y)/k-E.y*.96;
 return vec3(slab(p,.20,.02)*.72,1.+step(.13,abs(p.z)),p.y*3.);
#elif SCENE==4
 float k=pow(.5+.5*cos(TAU*t),4.);p.xz*=rot(.26+.16*sin(TAU*t));p.yz*=rot(-.20);p*=1.04-.10*k;
 float h=.10+.26*k;return vec3(slab(p,h,.02)*.8,p.z>h-.025?1.:2.,p.z*3.);
#elif SCENE==5
 p.yz*=rot(-.34);p.xz*=rot(.42+.12*sin(TAU*t));float h=.08+.20*(.5-.5*cos(TAU*t));return vec3(slab(p,h,.0)*.85,p.z>h-.012?1.:2.,p.z*4.);
#elif SCENE==6
 p.xz*=rot(.34*sin(TAU*t));float d=ink2(p.xy);float in2=max(-d,0.);float h=sqrt(in2*(.30+in2)+.0004)*1.15;
 vec2 w=vec2(d-.035,abs(p.z)-h-.03);float s=min(max(w.x,w.y),0.)+length(max(w,0.));
 vec3 q=p-vec3(1.02*cos(TAU*t),.52*sin(TAU*t),.30*sin(TAU*t));return vec3(smin(s,length(q)-.13,.13)*.55,1.,p.x);
#elif SCENE==7
 float i=cell(p);p.xz*=rot(.26);p.yz*=rot(-.12);float f=ease(clamp((t-.12-i*.13)/.5,0.,1.));p.yz*=rot(3.14159*2.*f);
 return vec3(slab(p,.17,.012)*.7,abs(p.z)>.155?1.:2.,p.z*3.);
#elif SCENE==8
 p.yz*=rot(-.24);p.xz*=rot(.34);float i=cell(p);float f=clamp(t*1.5-i*.22,0.,1.);float up=sin(3.14159*f);p.y-=(N>1.5?.30:.14)*up*up;p.x-=mid(i);p.xz*=rot(N>1.5?TAU*ease(f):.30*sin(TAU*f)-.10);float c=N>1.5?abs(p.x)-K.y*.5:-9.;p.x+=mid(i);
 return vec3(max(slab(p,.20,.012),c)*.65,1.+mod(i,3.),p.y);
#else
 float k=pow(max(0.,cos(TAU*t)),6.);p.yz*=rot(-.40+.16*sin(TAU*t));p.xz*=rot(.36*sin(TAU*t));p.xy*=rot(-.10);
 float a=atan(p.y,p.x),r=length(p.xy);float R0=1.20+.035*cos(a*28.);vec2 w=vec2(r-R0,abs(p.z)-.12)+.03;float s=(min(max(w.x,w.y),0.)+length(max(w,0.))-.03)*.8;
 vec3 m=vec3(s,1.,r*3.);m=pick(m,vec3(max(abs(r-1.05)-.022,abs(p.z)-.16)*.9,2.,r));
 vec3 q=p;q.xy*=1.42;return pick(m,vec3(slab(vec3(q.xy,p.z),.17+.06*(1.-k),.012)*.62,2.,r));
#endif
}
#else
vec3 map(vec3 p){
#if SCENE==0
 p*=1.10;p.xy*=rot(-.36);p.yz*=rot(.36+.10*sin(TAU*t));vec3 q=p;q.xz*=rot(TAU*t);
 float l=atan(q.z,q.x);vec3 m=vec3(length(p)-.66,1.,p.y*3.+.10*sin(l*3.+p.y*5.)+.05*sin(l*5.));
 float r=length(p.xz);m=pick(m,vec3(max(abs(p.y)-.008,abs(r-1.02)-.20),2.,r*5.));
 m=pick(m,vec3(max(abs(p.y)-.008,abs(r-1.285)-.025),2.,r*5.));
 return pick(m,vec3(length(q-vec3(1.285,0,0))-.10,3.,q.y*4.));
#elif SCENE==1
 p.yz*=rot(-.50);p.xz*=rot(.26*sin(TAU*t));p*=1.04;float a=atan(p.y,p.x);vec2 q=vec2(length(p.xy)-.86,p.z);q*=rot(a*2.+TAU*t);
 vec2 d=abs(q)-vec2(.34,.016);return vec3((min(max(d.x,d.y),0.)+length(max(d,0.))-.006)*.52,q.y>0.?1.:2.,q.x*3.4);
#elif SCENE==2
 p.yz*=rot(-.46+.12*sin(TAU*t));p.xz*=rot(.34+.14*cos(TAU*t));p.xy*=rot(TAU*t/8.);float r=length(p.xy);
 vec3 m=vec3(9);for(int k=0;k<2;k++){float f=float(k),n=TAU/8.;vec3 q=p;q.xy*=rot(n*.5*f+.1*f);float a=atan(q.y,q.x);a=mod(a+n*.5,n)-n*.5;q.xy=r*vec2(cos(a),sin(a));
  q.z+=.02+.17*f-.30*(1.-.55*f)*r*r;float s=clamp((r-.16)/(.84+.26*f),0.,1.);float w=(.36+.05*f)*pow(sin(3.14159*pow(s,.72)),.62);q.z+=.10*cos(min(abs(q.y)/max(w,.12),1.)*3.14)*smoothstep(0.,.2,w);
  vec2 e=vec2(max(abs(q.y)-w,r-1.02-.24*f),abs(q.z)-.018);float d=min(max(e.x,e.y),0.)+length(max(e,0.))-.016;m=pick(m,vec3(d*.42,1.+f,r));}
 vec3 q=p-vec3(0,0,.02);float b=length(q*vec3(1,1,1.25))-.27;b+=.014*sin(q.x*44.)*sin(q.y*44.);return pick(m,vec3(b*.6,3.,r));
#elif SCENE==3
 p*=1.1;p.y+=.16;p.yz*=rot(.74+.08*sin(TAU*t));p.xz*=rot(TAU*t);float r=length(p.xz),a=atan(p.z,p.x);vec3 m=vec3(cyl(p,.80,.035,.012),r<.27?2.:1.,r*9.);
 m.x=max(m.x,.03-r);m=pick(m,vec3(cyl(p-vec3(0,.045,0),.27,.014,.004),2.,r));
 float n=TAU/28.,i=floor(a/n);for(int k=-1;k<2;k++){float g=mod(i+float(k),28.),an=(i+float(k)+.5)*n;vec2 q=rot(-an)*p.xz;float h=.08+.24*(.5+.5*sin(g*TAU*4./28.+TAU*2.*t))+.17*(.5+.5*sin(g*TAU*7./28.-TAU*3.*t));
  m=pick(m,vec3(box(vec3(q.x-1.02,p.y-h+.03,q.y),vec3(.10,h,.072),.02)*.9,mod(g,4.)<.5?2.:3.,p.y*4.));}
 return m;
#elif SCENE==4
 float b=pow(.5+.5*cos(TAU*t),3.);p.xy*=rot(.25);p.yz*=rot(.55359);p.yz*=rot(.3*sin(TAU*t));p.yz*=rot(0.);p.xz*=rot(.4*cos(TAU*t));p.xy*=rot(TAU*t);
 vec3 q=abs(p);float f=1.618034;vec3 A=normalize(vec3(0,1,f)),B=normalize(vec3(1,f,0)),C=normalize(vec3(f,0,1));
 float d=length(p)-.36;float L=1.18+.16*b;vec3 S[3]=vec3[3](A,B,C);
 for(int i=0;i<3;i++){float x=dot(q,S[i]),y=length(q-S[i]*x);float s=1.-x/L;d=smin(d,s>0.?(y-.34*s*s-.004):length(q-S[i]*L),.07);}
 vec3 T[4]=vec3[4](normalize(vec3(1)),normalize(vec3(0,1./f,f).xzy),normalize(vec3(1./f,f,0).yxz),normalize(vec3(f,0,1./f).yxz));
 float M=.86-.10*b;for(int i=0;i<4;i++){float x=dot(q,T[i]),y=length(q-T[i]*x);float s=1.-x/M;d=smin(d,s>0.?(y-.26*s*s-.004):length(q-T[i]*M),.05);}
 return vec3(d*.55,length(p)>.74+.05*b?2.:1.,length(p)*4.);
#elif SCENE==5
 p.yz*=rot(.42);p*=1.02;float edge=abs(p.y)-cut;float n=TAU/16.,H=1.36,s=n/TAU*H;float yo=t*s;p.y+=yo;p.xz*=rot(t*n+.4);
 float r=length(p.xz),a=atan(p.z,p.x);float i=floor(a/n);vec3 m=vec3(r-.10,1.,p.y*8.);
 for(int k=-1;k<2;k++){float j=i+float(k),an=(j+.5)*n;float y=an/TAU*H;y+=H*round((p.y-y)/H);vec2 q=rot(-an)*p.xz;m=pick(m,vec3(box(vec3(q.x-.55,p.y-y,q.y),vec3(.46,.034,.19*clamp(q.x,.2,1.)),.004)*.75,2.,q.x*6.));
  m=pick(m,vec3(max(length(q-vec2(.95,0.))-.012,abs(p.y-y-.20)-.20)*.8,1.,p.y*6.));}
 float y=a/TAU*H+.40;y+=H*round((p.y-y)/H);m=pick(m,vec3(max((length(vec2(r-.95,(p.y-y)*.97))-.034)*.8,.30-p.y+yo-cut),3.,a*6.));
 p.y-=yo;m.x=max(m.x,edge);return m;
#elif SCENE==6
 float d=9.;for(int i=0;i<4;i++){float f=float(i);float a=TAU*(t+f*.25);vec3 c=vec3(.66*cos(a),.62*sin(a+f*.35),.40*sin(a+f*2.1));d=smin(d,length(p-c)-(.27+.075*f),.20);}return vec3(d*.9,1.,p.x);
#elif SCENE==7
 float f=ease(clamp(t*1.6-.2,0.,1.));p.yz*=rot(-.26);p.xz*=rot(.50+TAU*f);p*=1.02;
 vec2 q=p.xy;float w=.17;vec2 e=abs(q-vec2(-.52,-.49))-vec2(w,.47);float d=max(e.x,e.y);
 vec2 g=q-vec2(-.04,-.08);float c=abs(length(g)-.48)-w;c=max(c,max(g.x,-g.y));d=min(d,c);
 e=abs(q-vec2(.17,.40))-vec2(.25,w);d=min(d,max(e.x,e.y));
 vec2 h=q-vec2(.40,.40);float tr=max(-h.x,dot(vec2(h.x,abs(h.y)),normalize(vec2(1.,1.12)))-.36);d=min(d,tr);
 vec2 k=vec2(d,abs(p.z)-.22)+.02;return vec3((min(max(k.x,k.y),0.)+length(max(k,0.))-.02)*.85,abs(p.z)>.205?1.:2.,p.z*3.);
#elif SCENE==8
 float k=t*4.,s=floor(k);float a=(s+ease(fract(k)))*TAU/4.;p*=1.16;p.y-=.02;p.yz*=rot(.58);p.xz*=rot(.62);vec3 q=p;q.xz*=rot(a);
 float g=.43;vec3 m=vec3(box(q-vec3(-g,-g,-g),vec3(.40),.012),1.,0.);
 m=pick(m,vec3(cyl(q-vec3(g,-g,-g),.40,.40,.012),2.,0.));m=pick(m,vec3(max(box(q-vec3(-g,-g,g),vec3(.40),.012),.27-length((q-vec3(-g,-.83,g)).xy)),3.,0.));
 vec3 c=q-vec3(g,-.83,g);float cn=max(dot(vec2(length(c.xz),c.y),normalize(vec2(2.,1.)))-.375,-c.y);m=pick(m,vec3(cn,4.,0.));
 float u=sin(3.14159*fract(k));m=pick(m,vec3(length(q-vec3(-g,.37+.34*u*u,-g))-.40,4.,0.));
 c=q-vec3(g,.37,-g);m=pick(m,vec3(max(length(c-vec3(0,-.40,0))-.55,-.40-c.y)+.0,1.,0.));return m;
#else
 float f=ease(t);p.yz*=rot(-.30);p.xz*=rot(.44+TAU*f);p.xy*=rot(-.14);p*=1.04;float a=atan(p.y,p.x),r=length(p.xy);
 float w=.98+.060*cos(a*18.);vec2 e=vec2(r-w,abs(p.z)-.12)+.05;float d=(min(max(e.x,e.y),0.)+length(max(e,0.))-.05)*.75;d=max(d,-max(abs(r-.74)-.022,.085-abs(p.z)));
 vec3 m=vec3(d,1.,r*3.);vec2 q=abs(p.xy);float s=pow(sqrt(q.x)+sqrt(q.y*.82),2.)-.62;m=pick(m,vec3(max(s*.42,abs(p.z)-.185)*.75,2.,r));
 float n=TAU/18.;float b=mod(a+n*.5,n)-n*.5;vec2 z=r*vec2(cos(b),sin(b))-vec2(.855,0);return pick(m,vec3((length(vec3(z,abs(p.z)-.12))-.036)*.9,3.,r));
#endif
}
#endif
vec3 nrm(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
void main(){vec2 uv=(gl_FragCoord.xy*2.-R)/min(R.x,R.y);const float Z=4.6,F=3.35;vec3 ro=vec3(0,0,Z),rd=normalize(vec3(uv,-F));
 mat2 ry=rot(P.x),rx=rot(P.y);ro.yz*=rx;rd.yz*=rx;ro.xz*=ry;rd.xz*=ry;
 float d=Z-1.75,near=9.;vec3 h=vec3(9);float px=1.9/(F*min(R.x,R.y));bool hit=false;
 for(int i=0;i<110;i++){h=map(ro+rd*d);near=min(near,h.x/(d*px));if(h.x<px*d*.45){hit=true;break;}d+=h.x;if(d>Z+1.9)break;}
 if(!hit){o0=vec4(1.,0.,0.,clamp(.5-near*.25,0.,.49));o1=vec4(0);return;}
 vec3 p=ro+rd*d,n=nrm(p);
#if TYPE
 vec3 L=vec3(-.46,.62,1.05);
#else
 vec3 L=vec3(-.52,.70,.74);
#endif
 L.xy*=rot(.22*sin(TAU*t));L=normalize(L);L.yz*=rx;L.xz*=ry;vec3 Hf=normalize(L-rd);
 float sh=1.,s=.05;for(int i=0;i<16;i++){float q=map(p+n*.012+L*s).x;sh=min(sh,9.*q/s);s+=clamp(q,.03,.16);if(sh<.01||s>1.8)break;}sh=clamp(sh,0.,1.);
#if SCENE==4 && TYPE==0
 sh=mix(sh,1.,.6);
#endif
 
 float ao=clamp(1.-1.9*(.10-map(p+n*.10).x)-.9*(.26-map(p+n*.26).x),0.,1.);
 float df=max(dot(n,L),0.);float bounce=max(dot(n,-L),0.)*.12;float v=(.20+.92*df*(.20+.80*sh)+bounce)*mix(.45,1.,ao);
 
#if SCENE==0 && TYPE==0
 v*=.80;
#elif SCENE==3 && TYPE==0
 v=v*.62+.38+.12*smoothstep(-.1,.6,p.y);
#elif SCENE==4 && TYPE==0
 v=v*.86+.16;
#endif
#if TYPE && SCENE==0
 v=max(v,.62);
#elif TYPE && SCENE!=6
 float fc=smoothstep(.72,.95,n.z);v=mix(.16+v*.9+SG*smoothstep(-.32,.34,p.z),v-FG*smoothstep(.42,-.72,p.y+.35*p.x),fc);
#endif
 float sp=pow(max(dot(n,Hf),0.),46.)*sh;vec3 q=n;q.xz*=transpose(ry);q.yz*=transpose(rx);
 o0=vec4(v,h.y,h.z,1.);o1=vec4(q,sp+floor(d*400.)*4.);}`
const INK=`precision highp float;precision highp int;
uniform sampler2D G,H;uniform vec2 R,S;uniform vec3 C[8];uniform float pit,t,layer,flat2,ang;out vec4 col;
#define TAU 6.2831853
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec4 g(vec2 p){return texelFetch(G,ivec2(clamp(p*S/R,vec2(0),S-1.)),0);}
float mask(vec2 p){return texture(G,p/R).a;}
float spec(vec2 p){return mod(texelFetch(H,ivec2(clamp(p*S/R,vec2(0),S-1.)),0).w,4.);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
// Ink needed at q; outside the form it falls back to the pixel being printed, so edge dots stay round.
float need(vec2 q,vec2 p,float mt){vec4 a=g(q);if(abs(a.y-mt)>.5)a=g(p);return clamp(1.-a.x*1.16,0.,1.);}
float dot2(vec2 p,float mt,float a,float gain,float k){mat2 m=rot(a);vec2 q=m*p/k;float o=0.;for(int i=0;i<2;i++){vec2 c=floor(q+.5*float(i))+.5-.5*float(i);vec2 w=(c*k)*m;float v=need(w,p,mt)*gain;float r=sqrt(clamp(v,0.,1.))*.66;if(v>.02)o=max(o,clamp((r-length(q-c))*k+.5,0.,1.));}return o;}
float line2(vec2 p,float mt,float a,float gain,float k){mat2 m=rot(a);vec2 q=m*p;float y=(floor(q.y/k)+.5)*k;float v=clamp(need(vec2(q.x,y)*m,p,mt)*gain,0.,1.);return v<.03?0.:clamp((v*.54*k-abs(q.y-y))+.5,0.,1.);}
float grain(vec2 p,float mt,float gain,float k){vec2 c=floor(p/k);float o=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 q=c+vec2(x,y);vec2 j=(q+.5+.42*(vec2(hash(q),hash(q+71.))*2.-1.))*k;float v=clamp(need(j,p,mt)*gain,0.,1.);v=v*v*(3.-2.*v);float r=(hash(q+19.)<v*1.12?.36+.34*v:0.)*k;if(r>0.)o=max(o,clamp(r-length(p-j)+.5,0.,1.));}return o;}
float wrap(vec2 p,float mt,float f,float gain){float a=g(p).z*f;vec2 e=vec2(1.5,0);vec4 x0=g(p-e),x1=g(p+e),y0=g(p-e.yx),y1=g(p+e.yx);float dx=abs(x0.y-mt)<.5&&abs(x1.y-mt)<.5?(x1.z-x0.z)/3.:0.,dy=abs(y0.y-mt)<.5&&abs(y1.y-mt)<.5?(y1.z-y0.z)/3.:0.;float w=max(length(vec2(dx,dy))*f,.001);float v=clamp(need(p,p,mt)*gain,0.,1.);float u=abs(fract(a)-.5);float o=clamp((v*.52-u)/w+.5,0.,1.);return mix(o,v,smoothstep(.45,.85,w));}
float edge(vec2 p,float k){vec4 a=texelFetch(H,ivec2(clamp(p*S/R,vec2(0),S-1.)),0);float o=0.;for(int i=0;i<4;i++){float r=float(i)*TAU/4.;vec2 q=p+k*vec2(cos(r),sin(r));vec4 b=texelFetch(H,ivec2(clamp(q*S/R,vec2(0),S-1.)),0);o=max(o,max(step(.35,1.-dot(a.xyz,b.xyz)),step(9.,abs(floor(a.w/4.)-floor(b.w/4.)))));}return o;}
vec4 over(vec4 a,vec3 c,float k){return vec4(mix(a.rgb,c,k),max(a.a,k));}
vec4 put(vec2 p){
 float m=smoothstep(.40,.60,mask(p));vec4 a=g(p);if(a.y<.5&&m>0.){vec2 e=vec2(1.6,0);for(int i=0;i<4;i++){vec4 b=g(p+(i<2?e.xy:e.yx)*(i%2==0?1.:-1.));if(b.y>.5){a=b;break;}}}
 float mt=a.y;vec4 c=vec4(C[0],0.);
#if TECH==5
 // Glass: the striped ground bends through the lens, thicker toward the rim.
 vec3 n=texelFetch(H,ivec2(clamp(p*S/R,vec2(0),S-1.)),0).xyz;float k=min(R.x,R.y);vec2 q=p-n.xy*k*.115*smoothstep(.0,1.,length(n.xy))*m;
 float st=k/17.;float u=(rot(.5)*q).x/st;float w=clamp((abs(fract(u)-.5)-.25)*st+.5,0.,1.);vec3 gr=mix(C[0],C[4],w*.62);c.rgb=gr;if(layer<0.&&flat2>.5)c.a=0.;
 float fr=pow(1.-clamp(n.z,0.,1.),2.2);float ir=.5+.5*sin(TAU*(n.x*.55+n.y*.75+t));vec3 tint=mix(C[2],C[3],ir);
 vec3 gl=mix(gr,tint,ang+.50*fr);gl=mix(gl,C[1],smoothstep(.62-ang*.45,1.,fr)*(.5+ang*.55));gl=mix(gl,C[5],smoothstep(.10,.55,spec(p)));gl=mix(gl,C[5],.55*smoothstep(.93,.99,dot(n,normalize(vec3(.55,-.62,.56)))));
 float sd=smoothstep(.2,.6,mask(p+vec2(-.035,.05)*k))*(1.-m);vec3 b2=mix(c.rgb,C[1],sd*.16);c=vec4(mix(b2,gl,m),max(m,1.-flat2));return c;
#else
 float K=pit;vec3 base=mt<1.5?C[2]:mt<2.5?C[3]:mt<3.5?C[4]:C[5];float gain=dot(base,vec3(.3,.59,.11))<.2?.0:1.;float o=0.,l=0.;float sv=spec(p);
#if TECH==0
 o=wrap(p,mt,mt<1.5?LF:LF*.8,.98);l=0.;
#elif TECH==1
 o=line2(p,mt,ang,1.02,K);
#elif TECH==2
 o=grain(p,mt,.92,K*.46);
#elif TECH==3
 o=dot2(p,mt,ang,1.12,K);
#elif TECH==4
 o=max(line2(p,mt,.785,.86,K),line2(p,mt,-.785,1.7*.62,K)*step(.52,need(p,p,mt)));o=max(o,edge(p,max(1.1,K*.17)));
#endif
 o*=smoothstep(.0,.05,need(p,p,mt));float hl=smoothstep(.16,.5,sv);
#if TECH==3 || TECH==1
 {mat2 r=rot(ang);vec2 q=r*p/K;vec2 cc=floor(q)+.5;float v=smoothstep(.02,.5,spec((cc*K)*r));l=v>.03?clamp((sqrt(v)*.62-length(q-cc))*K+.5,0.,1.):0.;}
#elif TECH==2
 l=hl*step(.35,hash(floor(p/(K*.4))+5.));
#endif
 // Printed ground shadow, cut by the same screen.
 float s=0.;vec2 of=vec2(-.075,.105)*min(R.x,R.y);
#if TECH==3
 {mat2 r=rot(ang);vec2 q=r*p/K;vec2 cc=floor(q)+.5;float v=smoothstep(.3,.6,mask((cc*K)*r+of));s=clamp((v*.52-length(q-cc))*K+.5,0.,1.);}
#elif TECH==2
 {vec2 cc=floor(p/(K*.46));vec2 j=(cc+.5)*K*.46;float v=smoothstep(.3,.6,mask(j+of));s=step(hash(cc+3.),v*.62)*clamp(.42*K*.46-length(p-j)+.5,0.,1.);}
#elif TECH==0
 s=0.;
#else
 {mat2 r=rot(TECH==4?.785:ang);vec2 q=r*p;float y=(floor(q.y/K)+.5)*K;float v=smoothstep(.3,.6,mask(vec2(q.x,y)*r+of));s=clamp(v*.24*K-abs(q.y-y)+.5,0.,1.)*step(.1,v);}
#endif
 if(layer>=0.){float k=layer<.5?s*(1.-m):layer<4.5?m*(1.-step(.5,abs(mt-layer))):layer<5.5?o*m*step(.5,mt):l*m;return vec4(vec3(1.-k),1.);}
 if(flat2<.5)c=over(vec4(C[0],1.),C[6],s);
 vec3 b=mix(base,mix(C[1],C[7],step(.5,1.-gain)),o);b=mix(b,C[5],l);c=vec4(mix(c.rgb,b,m),max(c.a,m));if(flat2>.5)c.rgb=b;return c;
#endif
}
void main(){vec4 s=vec4(0);vec2 p=gl_FragCoord.xy;for(int i=0;i<4;i++){vec4 c=put(p+vec2(i%2,i/2)*.5-.25);s+=vec4(c.rgb*c.a,c.a);}col=s*.25;}`
// colours: ground, dark ink, material 1–4 (4 doubles as highlight), ground shadow, ink on dark materials
const moods={
 k200:{n:0,name:'궤도',screen:'동판 선',word:'공전',face:'IntoRest',w:200,tech:0,lf:7,pit:9,ang:0,T:6,c:['#11143a','#11143a','#c3b2ff','#6f7dff','#f5f1ff','#f5f1ff','#0a0c28','#c3b2ff']},
 k300:{n:1,name:'바람',screen:'사선 스크린',word:'바람',face:'IntoRest',w:300,tech:1,lf:6,pit:9.5,ang:-.42,T:6,c:['#cfe8ff','#14356e','#ff7452','#ffffff','#ffffff','#ffffff','#a3cdf6','#14356e']},
 k400:{n:2,name:'산책',screen:'점묘',word:'산책',face:'IntoRest',w:400,tech:2,lf:6,pit:10,ang:0,T:6,c:['#f6eed8','#22452f','#e2603a','#f3b51b','#fff3c4','#fffaf0','#d9cda6','#22452f']},
 k500:{n:3,name:'리듬',screen:'망점 45도',word:'리듬',face:'IntoRest',w:500,tech:3,lf:6,pit:11,ang:.785,T:4,c:['#ff6f9c','#230f3a','#4a2473','#ffe35a','#ffffff','#ffffff','#e2487b','#230f3a']},
 k600:{n:4,name:'불꽃',screen:'굵은 망점',word:'지금',face:'IntoRest',w:600,tech:3,lf:6,pit:15,ang:.244,T:4,c:['#1f41e0','#0f0f12','#ff5a36','#d7ff43','#ffffff','#ffffff','#0f1f8a','#1f41e0']},
 b200:{n:5,name:'제도',screen:'교차 해칭',word:'설계',face:'IntoRestUp',w:200,tech:4,lf:6,pit:8,ang:.785,T:4,c:['#eef1ee','#1b2b45','#ffffff','#c9d6e2','#e4432c','#ffffff','#b9c6d4','#1b2b45']},
 b300:{n:6,name:'유리',screen:'굴절',word:'투명',face:'IntoRestUp',w:300,tech:5,lf:6,pit:9,ang:0,T:6,c:['#ece7ff','#37228c','#ff86b5','#6fd6e6','#b9a8ff','#ffffff','#cfc4ff','#37228c']},
 b400:{n:7,name:'안내',screen:'수평선 스크린',word:'출구',face:'IntoRestUp',w:400,tech:1,lf:6,pit:12,ang:0,T:4,c:['#ffd21f','#141414','#ffffff','#0b7a53','#ffffff','#ffffff','#e0a800','#ffd21f']},
 b500:{n:8,name:'블록',screen:'리소 그레인',word:'조립',face:'IntoRestUp',w:500,tech:2,lf:6,pit:6.5,ang:0,T:6,c:['#f3e9d4','#171717','#e23d28','#2456d8','#ffc83d','#fffaf0','#d3c39e','#171717']},
 b600:{n:9,name:'도장',screen:'별색 망점',word:'한정',face:'IntoRestUp',w:600,tech:3,lf:6,pit:11.5,ang:.52,T:4,c:['#e8442e','#1b1b1b','#fff5e2','#ffd03a','#e8442e','#ffffff','#b52713','#1b1b1b']}
}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
// Exact distance transform of the lettering, so the font itself becomes the solid.
function field(text,face,w){
 const S=240,pad=46,m=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),f=`${w} ${S}px ${face}`
 m.font=f;const lines=text.split('\n');const box=lines.map(l=>m.measureText(l))
 const tw=Math.max(...box.map(b=>b.actualBoundingBoxRight+b.actualBoundingBoxLeft)),asc=Math.max(...box.map(b=>b.actualBoundingBoxAscent)),des=Math.max(...box.map(b=>b.actualBoundingBoxDescent)),lead=S*.98
 const W=Math.ceil(tw)+pad*2,H=Math.ceil(asc+des+lead*(lines.length-1))+pad*2
 m.canvas.width=W;m.canvas.height=H;m.font=f;lines.forEach((l,i)=>m.fillText(l,pad+box[i].actualBoundingBoxLeft,pad+asc+i*lead))
 const px=m.getImageData(0,0,W,H).data,INF=1e9
 const pass=(g,n)=>{const v=new Int32Array(n),z=new Float32Array(n+1),d=new Float32Array(n);let k=0;z[0]=-INF;z[1]=INF;for(let q=1;q<n;q++){let s;do{const r=v[k];s=(g[q]-g[r]+q*q-r*r)/(q-r)/2}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])**2+g[v[k]]}return d}
 const edt=a=>{const c=new Float32Array(H),r=new Float32Array(W);for(let x=0;x<W;x++){for(let y=0;y<H;y++)c[y]=a[y*W+x];const d=pass(c,H);for(let y=0;y<H;y++)a[y*W+x]=d[y]}for(let y=0;y<H;y++){for(let x=0;x<W;x++)r[x]=a[y*W+x];a.set(pass(r,W),y*W)}return a}
 const o=new Float32Array(W*H),i=new Float32Array(W*H)
 for(let j=0;j<W*H;j++){const a=px[j*4+3]/255;o[j]=a>=1?0:a<=0?INF:Math.max(0,.5-a)**2;i[j]=a<=0?0:a>=1?INF:Math.max(0,a-.5)**2}
 edt(o);edt(i)
 const s=Math.min(2.2/(W-pad*2),1.5/(H-pad*2)),d=new Float32Array(W*H);for(let j=0;j<W*H;j++)d[j]=(Math.sqrt(o[j])-Math.sqrt(i[j]))*s
 const even=lines.every(l=>l.length===lines[0].length&&/^[가-힣]+$/.test(l)),n=even?lines[0].length:1
 return {W,H,d,e:[W*s/2,H*s/2],n,k:[-W*s/2+(pad+box[0].actualBoundingBoxLeft)*s,even?box[0].width/n*s:9,H*s/2-(pad+asc)*s+S*.4*s,face==='IntoRest'?.2126:0]}
}
function make(){
 const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true})
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
 const progs={},words={}
 const prog=(key,src,defs,names)=>progs[key]||=(()=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,'#version 300 es\n'+defs+src]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(key+' '+gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const n of names)u[n]=gl.getUniformLocation(p,n);return {p,u}})()
 const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
 const g0=tex(),g1=tex(),fb=gl.createFramebuffer();let gw=0,gh=0
 const size=(w,h)=>{if(w===gw&&h===gh)return;gw=w;gh=h;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);[g0,g1].forEach((t,i)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0)});gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1])}
 const word=(m,text)=>{const k=m.face+m.w+text;if(!words[k]){const keys=Object.keys(words);if(keys.length>24){gl.deleteTexture(words[keys[0]].t);delete words[keys[0]]}const f=field(text,m.face,m.w),t=tex();gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,f.W,f.H,0,gl.RED,gl.FLOAT,f.d);words[k]={t,...f}}return words[k]}
 // opts: type, text, w, h, t (0..1), tilt [x,y], clear (transparent), layer (separation), max (form resolution)
 function draw(id,o){
  const m=moods[id],w=o.w,h=o.h,q=Math.min(1,(o.max||1100)/Math.max(w,h))*(o.over||1),sw=Math.round(w*q),sh=Math.round(h*q)
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const a=prog('f'+m.n+(o.type?1:0),FORM,`#define FG ${m.n===7?'.16':'.34'}\n#define SG ${m.n===8?'.02':'.42'}\n#define SCENE ${m.n}\n#define TYPE ${o.type?1:0}\n`,['R','P','E','K','t','N','cut','X'])
  size(sw,sh);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,sw,sh);gl.useProgram(a.p);gl.uniform2f(a.u.R,sw,sh);gl.uniform2f(a.u.P,...(o.tilt||[0,0]));gl.uniform1f(a.u.t,o.t||0);gl.uniform1f(a.u.cut,o.clear||o.layer>=0?1.08:9)
  gl.activeTexture(gl.TEXTURE0);if(o.type){const x=word(m,o.text||m.word);gl.bindTexture(gl.TEXTURE_2D,x.t);gl.uniform1i(a.u.X,0);gl.uniform2f(a.u.E,...x.e);gl.uniform1f(a.u.N,x.n);gl.uniform4f(a.u.K,...x.k)}else gl.bindTexture(gl.TEXTURE_2D,null)
  gl.drawArrays(gl.TRIANGLES,0,3)
  const tech=o.tech??m.tech,b=prog('i'+tech+m.lf,INK,`#define TECH ${tech}\n#define LF ${m.lf.toFixed(1)}\n`,['G','H','R','S','C','pit','t','layer','flat2','ang'])
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(b.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,g0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,g1)
  gl.uniform1i(b.u.G,0);gl.uniform1i(b.u.H,1);gl.uniform2f(b.u.R,w,h);gl.uniform2f(b.u.S,sw,sh);gl.uniform3fv(b.u.C,(o.colors||m.c).flatMap(rgb));gl.uniform1f(b.u.pit,Math.max(m.pit*Math.min(w,h)/1080*(o.pitch||1),2.6))
  gl.uniform1f(b.u.t,o.t||0);gl.uniform1f(b.u.layer,o.layer??-1);gl.uniform1f(b.u.flat2,o.clear?1:0);gl.uniform1f(b.u.ang,tech===5?(o.type?.5:.32):tech===m.tech?m.ang:.5);gl.drawArrays(gl.TRIANGLES,0,3);return cv
 }
 return {canvas:cv,gl,draw}
}
window.IRPrint={moods,make}
})()
