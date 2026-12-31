// IntoRest form studio: ten 3D scenes under softbox lighting, with any Korean word as solid type.
(()=>{
const V='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FORM=`precision highp float;precision highp int;
uniform vec2 R,P,E;uniform vec4 K,view,J;uniform float t,N,cut,clear,hq;uniform vec3 C[6];uniform vec3 M[4];uniform sampler2D X,Y;uniform float hasArt;out vec4 col;
#define TAU 6.2831853
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ease(float x){x=clamp(x,0.,1.);return x<.5?16.*x*x*x*x*x:1.-pow(2.-2.*x,5.)/2.;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
vec3 pick(vec3 a,vec3 b){return a.x<b.x?a:b;}
float W;bool smoothInk=false;
float ink2(vec2 p){vec2 q=abs(p)-E;vec2 u=clamp(p/E*.5+.5,.003,.997);u.y=1.-u.y;float o=length(max(q,0.));if(!smoothInk)return texture(X,u).r+o;
 vec2 Z=vec2(textureSize(X,0)),c=u*Z-.5,f=fract(c);c-=f;vec2 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(c-.5+w1/g0)/Z,b=(c+1.5+w3/g1)/Z;
 return g0.y*(g0.x*texture(X,a).r+g1.x*texture(X,vec2(b.x,a.y)).r)+g1.y*(g0.x*texture(X,vec2(a.x,b.y)).r+g1.x*texture(X,b).r)+o;}
float slab(vec3 p,float h,float r){vec2 w=vec2(ink2(p.xy)+r,abs(p.z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
// K: first syllable edge, advance, baseline, slant. The cut follows the 12 degree lean of the slanted face.
float cell(vec3 p){return clamp(floor((p.x-K.x-(p.y-K.z)*K.w)/K.y),0.,N-1.);}
float mid(float i){return N<1.5?0.:K.x+(i+.5)*K.y-K.z*K.w;}
#if TYPE
vec3 shape(vec3 p){
#if SCENE==0
 p.xz*=rot(.24*sin(TAU*t));p.yz*=rot(-.10);p*=1.14;vec3 q=p;q.z+=.10*sin(q.x*2.2+TAU*t);vec3 m=vec3(slab(q,.10,.014)*.8,3.,p.z*3.);
 q=p;q.xy*=rot(-.24);q.yz*=rot(.22);float r=length(q.xz);vec3 g=vec3(max(abs(q.y)-.010,abs(r-1.36)-.05),2.,r*5.);m=pick(m,g);
 q.xz*=rot(TAU*t);return pick(m,vec3(length(q-vec3(1.36,0,0))-.095,1.,q.y*4.));
#elif SCENE==1
 p.xz*=rot(.30+.12*sin(TAU*t));float w=p.x*2.6-TAU*t;p.z+=.20*sin(w)*(.55+.45*smoothstep(-1.2,1.2,p.x));p.y+=.05*sin(w+.8);
 float s=slab(p,.12,.026)*.68;return vec3(s,p.z>.095?1.:2.,p.y*3.+.25*sin(w));
#elif SCENE==2
 p.xz*=rot(.14+.16*sin(TAU*t));p.yz*=rot(-.12);float i=cell(p),b=abs(sin(TAU*t+i*1.5708));p.y+=.05-.16*b;vec3 q=p;q.x-=mid(i);q.xy*=rot(.09*sin(TAU*t+i*3.1416));q.x+=mid(i);
 return vec3(slab(q,.16,.052)*.75,1.+step(.5,mod(i,2.)),p.y);
#elif SCENE==3
 p.xz*=rot(.16+.20*sin(TAU*t));p.yz*=rot(-.14);float i=cell(p),k=1.+.22*sin(TAU*(2.*t)+i*2.4);p.y=(p.y+E.y)/k-E.y*.96;
 return vec3(slab(p,.20,.04)*.72,1.+step(.13,abs(p.z)),p.y*3.);
#elif SCENE==4
 float k=pow(.5+.5*cos(TAU*t),4.);p.xz*=rot(.26+.16*sin(TAU*t));p.yz*=rot(-.20);p*=1.04-.10*k;
 float h=.10+.26*k;return vec3(slab(p,h,.045)*.8,p.z>h-.05?2.:1.,p.z*3.);
#elif SCENE==5
 p.yz*=rot(-.34);p.xz*=rot(.42+.12*sin(TAU*t));float h=.08+.20*(.5-.5*cos(TAU*t));return vec3(slab(p,h,.010)*.85,1.,p.z*4.);
#elif SCENE==6
 p.xz*=rot(.34*sin(TAU*t));float d=ink2(p.xy);float in2=max(-d,0.);float h=sqrt(in2*(.30+in2)+.0004)*1.15;
 vec2 w=vec2(d-.035,abs(p.z)-h-.03);float s=min(max(w.x,w.y),0.)+length(max(w,0.));
 vec3 q=p-vec3(1.02*cos(TAU*t),.52*sin(TAU*t),.30*sin(TAU*t));return vec3(smin(s,length(q)-.13,.13)*.55,1.,p.x);
#elif SCENE==7
 float i=cell(p);p.xz*=rot(.26);p.yz*=rot(-.12);float f=ease(clamp((t-.12-i*.13)/.5,0.,1.));p.yz*=rot(3.14159*2.*f);
 return vec3(slab(p,.17,.026)*.7,abs(p.z)>.142?1.:2.,p.z*3.);
#elif SCENE==8
 p.yz*=rot(-.24);p.xz*=rot(.34);float i=cell(p);float f=clamp(t*1.5-i*.22,0.,1.);float up=sin(3.14159*f);p.y-=(N>1.5?.30:.14)*up*up;p.x-=mid(i);p.xz*=rot(N>1.5?TAU*ease(f):.30*sin(TAU*f)-.10);float c=N>1.5?abs(p.x)-K.y*.5:-9.;p.x+=mid(i);
 return vec3(max(slab(p,.22,.040),c)*.65,1.+mod(i,3.),p.y);
#else
 float k=pow(max(0.,cos(TAU*t)),6.);p.yz*=rot(-.40+.16*sin(TAU*t));p.xz*=rot(.36*sin(TAU*t));p.xy*=rot(-.10);
 float a=atan(p.y,p.x),r=length(p.xy);float R0=1.20+.035*cos(a*28.);vec2 w=vec2(r-R0,abs(p.z)-.12)+.03;float s=(min(max(w.x,w.y),0.)+length(max(w,0.))-.03)*.8;
 vec3 m=vec3(s,1.,r*3.);m=pick(m,vec3(max(abs(r-1.05)-.022,abs(p.z)-.16)*.9,2.,r));
 vec3 q=p;q.xy*=1.42;return pick(m,vec3(slab(vec3(q.xy,p.z),.17+.05*(1.-k),.030)*.62,2.,r));
#endif
}
#else
vec3 shape(vec3 p){
#if SCENE==0
 p*=1.10;p.xy*=rot(-.36);p.yz*=rot(.36+.10*sin(TAU*t));vec3 q=p;q.xz*=rot(TAU*t);
 float l=atan(q.z,q.x);vec3 m=vec3(length(p)-.66,1.,p.y*3.+.10*sin(l*3.+p.y*5.)+.05*sin(l*5.));
 float r=length(p.xz);m=pick(m,vec3(max(abs(p.y)-.018,abs(r-1.02)-.20)*.9,2.,r*5.));
 m=pick(m,vec3(max(abs(p.y)-.018,abs(r-1.285)-.025)*.9,2.,r*5.));
 return pick(m,vec3(length(q-vec3(1.285,0,0))-.10,3.,q.y*4.));
#elif SCENE==1
 p.yz*=rot(-.50);p.xz*=rot(.26*sin(TAU*t));p*=1.04;float a=atan(p.y,p.x);vec2 q=vec2(length(p.xy)-.86,p.z);q*=rot(a*2.+TAU*t);
 vec2 d=abs(q)-vec2(.34,.016);return vec3((min(max(d.x,d.y),0.)+length(max(d,0.))-.006)*.52,q.y>0.?1.:2.,q.x*3.4);
#elif SCENE==2
 p.yz*=rot(-.46+.12*sin(TAU*t));p.xz*=rot(.34+.14*cos(TAU*t));p.xy*=rot(TAU*t/8.);p*=1.04;float r=length(p.xy);
 vec3 m=vec3(9);for(int k=0;k<2;k++){float f=float(k),n=TAU/8.;vec3 q=p;q.xy*=rot(n*.5*f);float a=atan(q.y,q.x);a=mod(a+n*.5,n)-n*.5;q.xy=r*vec2(cos(a),sin(a));
  q.z+=.02+.19*f-.30*(1.-.55*f)*r*r;float x=(q.x-.62-.10*f)/(.46+.12*f);q.z+=.16*q.y*q.y*0.-.07*exp(-q.y*q.y*90.)*smoothstep(1.,.2,abs(x));
  float w=(.285+.045*f)*(1.+.24*x);vec2 u=vec2(x,q.y/w);float l=length(u),e=(l-1.)*(l+.001)/(length(u/vec2(.46,w))+.0035);
  vec2 g=vec2(e+.045,abs(q.z)-.045+.03);float d=min(max(g.x,g.y),0.)+length(max(g,0.))-.045;m=pick(m,vec3(d*.55,1.+f,r));}
 // The petals repeat every eighth turn; the centre does not, so it stays put.
 vec3 q=p-vec3(0,0,.02);q.xy*=rot(-TAU*t/8.);float b=length(q*vec3(1,1,1.2))-.235;
 for(int k=0;k<3;k++){float c=k==0?1.:k==1?6.:12.,R0=k==0?0.:k==1?.115:.215,z=k==0?.225:k==1?.195:.115;float n=TAU/c,a=atan(q.y,q.x)+float(k)*.26;a=mod(a+n*.5,n)-n*.5;vec2 v=k==0?q.xy:r*vec2(cos(a),sin(a));b=min(b,length(vec3(v-vec2(R0,0),q.z-z))-.062);}
 return pick(m,vec3(b*.8,3.,r));
#elif SCENE==3
 p*=1.1;p.y+=.16;p.yz*=rot(.74+.08*sin(TAU*t));p.xz*=rot(TAU*t);float r=length(p.xz),a=atan(p.z,p.x);vec3 m=vec3(cyl(p,.80,.035,.012),r<.27?2.:1.,r*9.);
 m.x=max(m.x,.03-r);m=pick(m,vec3(cyl(p-vec3(0,.045,0),.27,.014,.004),2.,r));
 float n=TAU/28.,i=floor(a/n);for(int k=-1;k<2;k++){float g=mod(i+float(k),28.),an=(i+float(k)+.5)*n;vec2 q=rot(-an)*p.xz;float h=.08+.24*(.5+.5*sin(g*TAU*4./28.+TAU*2.*t))+.17*(.5+.5*sin(g*TAU*7./28.-TAU*3.*t));
  m=pick(m,vec3(box(vec3(q.x-1.02,p.y-h+.03,q.y),vec3(.10,h,.072),.025)*.6,mod(g,4.)<.5?2.:3.,p.y*4.));}
 return m;
#elif SCENE==4
 float b=pow(.5+.5*cos(TAU*t),3.);p.yz*=rot(-.16+.10*sin(TAU*t));p.xz*=rot(.42*sin(TAU*t)+.30);p*=1.02;
 // A puffed lightning bolt in front of a stepped starburst.
 vec3 q=p;q.z+=.26;q.xy*=rot(TAU*t/12.);float n=TAU/12.,a=atan(q.y,q.x),r=length(q.xy);a=abs(mod(a+n*.5,n)-n*.5);vec2 u=r*vec2(cos(a),sin(a));
 float R0=1.16+.06*b;vec2 A=vec2(R0,0),B=.76*vec2(cos(n*.5),sin(n*.5)),e=normalize(B-A);float d=dot(u-A,vec2(e.y,-e.x));d=-d;d=e.y*(u.x-A.x)-e.x*(u.y-A.y);
 vec2 k=vec2(d,abs(q.z)-.10)+.045;vec3 m=vec3((min(max(k.x,k.y),0.)+length(max(k,0.))-.045)*.8,2.,0.);
 q=p;q.z-=.16;q.xy*=rot(-.10);q.xy/=1.06+.07*b;vec2 v[6]=vec2[6](vec2(.24,1.02),vec2(-.52,-.10),vec2(-.06,-.10),vec2(-.26,-1.02),vec2(.54,.20),vec2(.08,.20));
 float D=dot(q.xy-v[0],q.xy-v[0]),S=1.;for(int i=0,j=5;i<6;j=i,i++){vec2 E1=v[j]-v[i],w=q.xy-v[i],h=w-E1*clamp(dot(w,E1)/dot(E1,E1),0.,1.);D=min(D,dot(h,h));bvec3 c=bvec3(q.y>=v[i].y,q.y<v[j].y,E1.x*w.y>E1.y*w.x);if(all(c)||all(not(c)))S*=-1.;}
 d=S*sqrt(D);k=vec2(d+.02,abs(q.z)-.17)+.085;return pick(m,vec3((min(max(k.x,k.y),0.)+length(max(k,0.))-.085)*.8,1.,0.));
#elif SCENE==5
 p.yz*=rot(.42);p*=1.02;float edge=abs(p.y)-cut;float n=TAU/16.,H=1.36,s=n/TAU*H;float yo=t*s;p.y+=yo;p.xz*=rot(.4-t*n);
 float r=length(p.xz),a=atan(p.z,p.x);float i=floor(a/n);vec3 m=vec3(r-.10,1.,p.y*8.);
 for(int k=-1;k<2;k++){float j=i+float(k),an=(j+.5)*n;float y=an/TAU*H;y+=H*round((p.y-y)/H);vec2 q=rot(-an)*p.xz;m=pick(m,vec3(box(vec3(q.x-.55,p.y-y,q.y),vec3(.46,.034,.19*clamp(q.x,.2,1.)),.004)*.75,2.,q.x*6.));
  m=pick(m,vec3(max(length(q-vec2(.95,0.))-.012,abs(p.y-y-.20)-.20)*.8,1.,p.y*6.));}
 float y=a/TAU*H+.40;y+=H*round((p.y-y)/H);m=pick(m,vec3(max((length(vec2(r-.95,(p.y-y)*.97))-.034)*.8,.30-p.y+yo-cut),3.,a*6.));
 p.y-=yo;m.x=max(m.x,edge);return m;
#elif SCENE==6
 float d=9.;for(int i=0;i<4;i++){float f=float(i);float a=TAU*(t+f*.25);vec3 c=vec3(.66*cos(a),.62*sin(a+f*.35),.40*sin(a+f*2.1));d=smin(d,length(p-c)-(.27+.075*f),.30);}return vec3(d*.9,1.,p.x);
#elif SCENE==7
 float f=ease(clamp(t*1.6-.2,0.,1.));p.yz*=rot(-.26);p.xz*=rot(.50+TAU*f);p*=1.02;
 vec2 q=p.xy;float w=.17;vec2 e=abs(q-vec2(-.52,-.49))-vec2(w,.47);float d=max(e.x,e.y);
 vec2 g=q-vec2(-.04,-.08);float c=abs(length(g)-.48)-w;c=max(c,max(g.x,-g.y));d=min(d,c);
 e=abs(q-vec2(.17,.40))-vec2(.25,w);d=min(d,max(e.x,e.y));
 vec2 h=q-vec2(.40,.40);float tr=max(-h.x,dot(vec2(h.x,abs(h.y)),normalize(vec2(1.,1.12)))-.36);d=min(d,tr);
 vec2 k=vec2(d,abs(p.z)-.22)+.02;return vec3((min(max(k.x,k.y),0.)+length(max(k,0.))-.02)*.85,abs(p.z)>.205?1.:2.,p.z*3.);
#elif SCENE==8
 float k=t*4.,s=floor(k);float a=(s+ease(fract(k)))*TAU/4.;p*=1.16;p.y-=.02;p.yz*=rot(.50);p.xz*=rot(.62);vec3 q=p;q.xz*=rot(a);
 float g=.43;vec3 m=vec3(box(q-vec3(-g,-g,-g),vec3(.40),.03),1.,0.);
 m=pick(m,vec3(cyl(q-vec3(g,-g,-g),.40,.40,.03),2.,0.));m=pick(m,vec3(max(box(q-vec3(-g,-g,g),vec3(.40),.03),.25-length((q-vec3(-g,-.83,g)).xy)),3.,0.));
 vec3 c=q-vec3(g,-.80,g);vec2 z=vec2(length(c.xz),c.y);float cn=max(dot(z-vec2(.37,0.),normalize(vec2(2.1,1.))),-c.y);m=pick(m,vec3((cn-.03)*.9,4.,0.));
 float u=sin(3.14159*fract(k));m=pick(m,vec3(length(q-vec3(-g,.37+.34*u*u,-g))-.40,4.,0.));
 c=q-vec3(g,-.03,-g);m=pick(m,vec3((max(length(c)-.37,-c.y)-.03)*.9,3.,0.));return m;
#else
 float f=ease(t);p.yz*=rot(-.30);p.xz*=rot(.44+TAU*f);p.xy*=rot(-.14);p*=1.04;float a=atan(p.y,p.x),r=length(p.xy);
 float w=.98+.060*cos(a*18.);vec2 e=vec2(r-w,abs(p.z)-.12)+.05;float d=(min(max(e.x,e.y),0.)+length(max(e,0.))-.05)*.75;d=max(d,-max(abs(r-.74)-.022,.085-abs(p.z)));
 vec3 m=vec3(d,1.,r*3.);vec2 q=abs(p.xy);float s=pow(sqrt(q.x)+sqrt(q.y*.82),2.)-.62;m=pick(m,vec3(max(s*.42,abs(p.z)-.185)*.75,2.,r));
 float n=TAU/18.;float b=mod(a+n*.5,n)-n*.5;vec2 z=r*vec2(cos(b),sin(b))-vec2(.855,0);return pick(m,vec3((length(vec3(z,abs(p.z)-.12))-.036)*.9,3.,r));
#endif
}
#endif
// Scenes scale their space, so distances are scaled back to stay safe to march.
vec3 map(vec3 p){vec3 m=shape(p);m.x*=(SCENE==0||SCENE==3||SCENE==8)?.85:.95;return m;}
vec3 nrm(vec3 p){vec2 e=vec2(1,-1)*(TYPE==1?.005:.0022);smoothInk=true;vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);smoothInk=false;return n;}
const float WALL=-1.25;
// Studio: a large key softbox, a strip on the right, an overhead bank and a floor tinted by the ground colour.
vec3 studio(vec3 d,float r){
 float b=.05+r*.75;vec3 k=normalize(vec3(-.62,.62,.62));vec3 u=normalize(cross(vec3(0,1,0),k)),v=cross(k,u);
 float f=dot(d,k);vec2 q=vec2(dot(d,u),dot(d,v))/max(f,.05);vec2 q0=q;float key=f>0.?smoothstep(.55+b,.55-b,abs(q.x))*smoothstep(.62+b,.62-b,abs(q.y)):0.;
 k=normalize(vec3(.95,.15,.42));u=normalize(cross(vec3(0,1,0),k));v=cross(k,u);f=dot(d,k);q=vec2(dot(d,u),dot(d,v))/max(f,.05);float rim=f>0.?smoothstep(.16+b,.16-b,abs(q.x))*smoothstep(1.3+b,1.3-b,abs(q.y)):0.;
 float top=smoothstep(.55-b,.95+b*.3,d.y);
 vec3 room=mix(C[0]*.55+.03,vec3(.62)+C[0]*.18,smoothstep(-.7,.8,d.y));key*=mix(.28,1.,smoothstep(-.75,.6,q0.y-q0.x*.35));return room*.72+key*vec3(2.2,2.13,2.04)/(1.+r*1.2)+rim*vec3(1.05,1.15,1.35)/(1.+r)+top*vec3(.75);}
// Lettering printed on the backdrop: it receives shadows and bends behind glass.
vec3 art(vec3 c,vec2 p){if(hasArt<.5)return c;vec2 u=((p*(4.05/6.85)*view.z+view.xy)*min(R.x,R.y)/R+1.)*.5;vec4 a=texture(Y,clamp(u,0.,1.));return c*(1.-a.a)+a.rgb*a.a;}
float shadow(vec3 p,vec3 L,float k){float s=.02+.05*fract(J.x*7.+J.z*3.+.5),o=1.;for(int i=0;i<44;i++){float h=map(p+L*s).x;o=min(o,.5+.5*h*k/s);if(o<0.)break;s+=clamp(h,.022,.16);if(s>3.4)break;}o=clamp(o,0.,1.);return o*o*(3.-2.*o);}
float occ(vec3 p,vec3 n){float o=0.,w=1.;for(int i=1;i<6;i++){float h=.0135*float(i)*float(i)+.008;o+=(h-map(p+n*h).x)*w;w*=.72;}return clamp(1.-1.9*o,0.,1.);}
vec3 light(){vec3 L=normalize(vec3(-.55,.78,.92));vec3 u=normalize(cross(L,vec3(0,1,0)));return normalize(L+(u*J.z+cross(u,L)*J.w)*.30);}
vec3 lens(vec3 rd,vec3 o){vec2 p=o.xy;float a=smoothstep(1.7,.0,length(p-vec2(-.75,.62))),b=smoothstep(1.6,0.,length(p-vec2(.85,-.35))),c=smoothstep(1.3,0.,length(p-vec2(.3,.95)));return mix(mix(mix(C[0],C[2],a*.62),C[3],b*.66),vec3(1),c*.55);}
vec3 wall(vec3 ro,vec3 rd,vec3 L,vec2 uv){
#if SCENE==6
 vec3 base=art(lens(rd,ro+rd*((WALL-ro.z)/rd.z)),(ro+rd*((WALL-ro.z)/rd.z)).xy);
#else
 vec3 base=C[0]*(1.05-.10*smoothstep(.2,2.1,length(uv-vec2(-.35,.45))));base=art(base,(ro+rd*((WALL-ro.z)/rd.z)).xy);
#endif
 vec3 p=ro+rd*((WALL-ro.z)/rd.z);float s=shadow(p,L,mix(2.2,7.,hq));vec3 dark=base*mix(vec3(.50),base/(max(base.r,max(base.g,base.b))+.02),.45)*.80;
 return mix(dark,base,s);}
vec3 glass(vec3 p,vec3 n,vec3 rd,vec3 ro,vec3 L){
 float fr=.04+.96*pow(1.-max(dot(n,-rd),0.),5.);vec3 c=vec3(0);float d=0.;
 vec3 ri=refract(rd,n,1./1.30),q=p-n*.02;for(int i=0;i<56;i++){float h=-map(q).x;if(h<.0015&&i>1)break;q+=ri*max(h,.004);d+=max(h,.004);}
 vec3 m=-nrm(q);for(int k=0;k<3;k++){float ior=1.26+.035*float(k);vec3 o=refract(ri,m,ior);if(dot(o,o)<.1)o=reflect(ri,m);vec3 w=studio(o,.25);if(o.z<-.05){vec3 b=q+o*((WALL-q.z)/o.z);w=art(lens(o,b),b.xy);}c[k]=w[k];}
 vec3 tint=mix(C[2],C[3],smoothstep(-.8,.8,p.x*.8+p.y*.7+.25*sin(TAU*t)));c*=mix(vec3(1),tint,1.-exp(-d*1.5));c+=tint*.10;if(TYPE==1)c=mix(c,vec3(1),.30);
 vec3 e=studio(reflect(rd,n),.02);c=mix(c,e,clamp(fr+.05,0.,1.));float rim=pow(1.-max(dot(n,-rd),0.),2.6);return min(mix(c,mix(C[1],tint,.45),rim*.34),vec3(1.6));}
void main(){vec2 fc=gl_FragCoord.xy+J.xy;vec2 uv=(fc*2.-R)/min(R.x,R.y);uv=(uv-view.xy)/view.z;const float Z=5.6,F=4.05;vec3 ro=vec3(0,0,Z),rd=normalize(vec3(uv,-F));
 vec3 L=light();vec3 wro=ro,wrd=rd;mat2 ry=rot(P.x),rx=rot(P.y);ro.yz*=rx;rd.yz*=rx;ro.xz*=ry;rd.xz*=ry;L.yz*=rx;L.xz*=ry;
 float d=Z-1.9;vec3 h=vec3(9);float px=2./(F*min(R.x,R.y)*view.z),near=9.,nd=0.;bool hit=false;
 for(int i=0;i<120;i++){h=map(ro+rd*d);if(h.x<px*d*.4){hit=true;break;}d+=h.x;if(d>Z+1.9)break;}
 if(!hit){if(clear>.5){col=vec4(0);return;}col=vec4(wall(wro,wrd,light(),uv),1.);return;}
 vec3 p=ro+rd*d,n=nrm(p);int id=int(h.y+.5);id=clamp(id,1,4);vec3 a=C[id==1?2:id==2?3:id==3?4:5],m=M[id-1];float rough=m.x,metal=m.y,coat=m.z;
#if SCENE==6
 col=vec4(glass(p,n,rd,ro,L),1.);return;
#else
 float sh=shadow(p+n*.012,L,mix(3.2,9.,hq)),ao=occ(p,n);float nl=dot(n,L);
 // Wrapped key, sky and bounce. Occlusion keeps the hue instead of falling to grey.
 float df=smoothstep(-.18,1.,nl)*mix(.12,1.,sh);vec3 aoc=mix(vec3(ao),pow(vec3(max(ao,.02)),1.-a*.62),.85);
 vec3 up=n;up.xz*=transpose(ry);up.yz*=transpose(rx);float sky=.5+.5*up.y;
 vec3 amb=(mix(C[0]*.34+.07,vec3(.43,.45,.50),sky)+vec3(.12)*max(up.x,0.))*aoc;
 vec3 dif=a*(amb+df*vec3(1.02,1.,.96)*.70);
 vec3 v=-rd,rf=reflect(rd,n);float fr=pow(1.-max(dot(n,v),0.),5.);vec3 rw=rf;rw.xz*=transpose(ry);rw.yz*=transpose(rx);
 float so=clamp(pow(ao+max(dot(n,v),0.),1.4)-1.+ao,0.,1.);vec3 env=studio(rw,rough);
 if(metal>.4||coat>.5){float s=.04;vec3 g;for(int i=0;i<26;i++){g=map(p+n*.01+rf*s);if(g.x<.006||s>2.)break;s+=g.x;}if(g.x<.006){int k=clamp(int(g.y+.5),1,4);vec3 b=C[k==1?2:k==2?3:k==3?4:5];env=mix(b*.42,env,rough*.5);}}
 vec3 f0=mix(vec3(.04),a,metal);vec3 F1=f0+(max(vec3(1.-rough),f0)-f0)*fr;
 if(metal>.4)env=pow(env,vec3(1.3))*.60+.20;vec3 c=dif*(1.-metal)*(1.-F1*.6)+env*F1*mix(.55+.45*so,1.,.2)*(metal>.4?1.:mix(1.,.18,clamp(rough*1.5,0.,1.)));
 float cf=.04+.96*fr;c=mix(c,studio(rw,.06),cf*coat*so);
 c+=a*pow(1.-max(dot(n,v),0.),3.)*(1.-metal)*(1.-coat)*.10*(.4+.6*sky);
 col=vec4(c,1.);
#endif
}`
const POST=`precision highp float;uniform sampler2D A;uniform vec2 R;uniform float fx;out vec4 col;
vec3 tone(vec3 c){c=max(c,0.);vec3 k=vec3(.76);vec3 s=k+(1.-k)*(1.-exp(-(c-k)/(1.-k)));s=mix(c,s,step(k,c));float M=max(c.r,max(c.g,c.b));if(M>.76){float q=(.76+.24*(1.-exp(-(M-.76)/.24)))/M;s=mix(c*q,s,.35);}c=s;return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));}
vec4 px(vec2 p){vec4 c=texture(A,p/R);return vec4(tone(c.a>0.?c.rgb/c.a:vec3(0))*c.a,c.a);}
float lum(vec4 c){return dot(c.rgb,vec3(.3,.59,.11))+c.a*.2;}
void main(){vec2 p=gl_FragCoord.xy;vec4 m=px(p);if(fx<.5){col=m;return;}
 float a=lum(px(p+vec2(-1,-1))),b=lum(px(p+vec2(1,-1))),c=lum(px(p+vec2(-1,1))),d=lum(px(p+vec2(1,1))),e=lum(m);float lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));
 if(hi-lo<.03){col=m;return;}vec2 s=vec2((c+d)-(a+b),(a+c)-(b+d));s=clamp(s/(min(abs(s.x),abs(s.y))+.03),-6.,6.);
 vec4 u=.5*(px(p+s*(-1./6.))+px(p+s*(1./6.))),v=u*.5+.25*(px(p-s*.5)+px(p+s*.5));float l=lum(v);col=(l<lo||l>hi)?u:v;}`
// colours: ground, dark accent, material 1-4. finish: roughness, metal, clear coat for each material
const moods={
 k200:{n:0,name:'궤도',finish:'진주 새틴',word:'공전',face:'IntoRest',w:200,T:8,c:['#11143a','#0a0c28','#ff8d6b','#c9c4ff','#fff1d6','#fff6ea'],m:[[.40,0,.30],[.34,0,.35],[.36,0,.3],[.4,0,0]]},
 k300:{n:1,name:'바람',finish:'실크 리본',word:'바람',face:'IntoRest',w:300,T:8,c:['#bfe0fb','#14356e','#ff6a48','#ffffff','#ffffff','#ffffff'],m:[[.42,0,.18],[.42,0,.18],[.4,0,0],[.4,0,0]]},
 k400:{n:2,name:'산책',finish:'무광 점토',word:'산책',face:'IntoRest',w:400,T:8,c:['#f3e6c8','#22452f','#ef6a3f','#f6b72a','#3f7a4e','#fff3c4'],m:[[.72,0,0],[.72,0,0],[.7,0,0],[.7,0,0]]},
 k500:{n:3,name:'리듬',finish:'유광 플라스틱',word:'리듬',face:'IntoRest',w:500,T:6,c:['#ff6f9c','#230f3a','#4c1f86','#ffd93b','#fff4f8','#ffffff'],m:[[.22,0,.85],[.24,0,.7],[.26,0,.7],[.3,0,.5]]},
 k600:{n:4,name:'불꽃',finish:'래커 도장',word:'지금',face:'IntoRest',w:600,T:6,c:['#1f41e0','#0c1a6b','#ff5a2c','#d7ff43','#ffffff','#ffffff'],m:[[.2,0,.9],[.24,0,.7],[.3,0,.5],[.3,0,.5]]},
 b200:{n:5,name:'제도',finish:'석고 모형',word:'설계',face:'IntoRestUp',w:200,T:6,c:['#7f9ab9','#1b2b45','#fbfaf6','#f7f5ef','#f0482c','#ffffff'],m:[[.8,0,0],[.8,0,0],[.25,0,.8],[.8,0,0]]},
 b300:{n:6,name:'유리',finish:'굴절 유리',word:'투명',face:'IntoRestUp',w:300,T:8,c:['#5b3fe6','#1d0f6e','#ff74b4','#62e2f2','#b9a8ff','#ffffff'],m:[[.05,0,1],[.05,0,1],[.05,0,1],[.05,0,1]]},
 b400:{n:7,name:'안내',finish:'도장 철판',word:'출구',face:'IntoRestUp',w:400,T:6,c:['#ffcf1a','#141414','#ffffff','#1d1d1f','#0b7a53','#ffffff'],m:[[.3,0,.55],[.3,0,.55],[.3,0,.5],[.3,0,.5]]},
 b500:{n:8,name:'블록',finish:'채색 원목',word:'조립',face:'IntoRestUp',w:500,T:8,c:['#efe3c9','#171717','#e5402a','#2a5be0','#ffc22e','#fdf6e8'],m:[[.5,0,.12],[.5,0,.12],[.5,0,.12],[.5,0,.12]]},
 b600:{n:9,name:'도장',finish:'금박 압인',word:'한정',face:'IntoRestUp',w:600,T:6,c:['#e8442e','#4a0d06','#fff1da','#f6b445','#f6c266','#fff0cf'],m:[[.42,0,.22],[.34,1,0],[.26,1,0],[.3,0,0]]}
}
const lin=h=>[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
// Exact distance transform of the lettering, so the font itself becomes the solid.
function field(text,face,w){
 const S=300,pad=56,m=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),f=`${w} ${S}px ${face}`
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
 // A light blur removes the pixel steps that would show up as ridges on the sides.
 {const b=new Float32Array(W*H),G=[.06136,.24477,.38774,.24477,.06136];for(let k=0;k<2;k++)for(const [u,v,A,B] of [[1,W,d,b],[W,1,b,d]]){B.set(A);const m=u===1?[W,H]:[H,W];for(let j=0;j<m[1];j++)for(let i=2;i<m[0]-2;i++){const c=j*v+i*u;B[c]=A[c-2*u]*G[0]+A[c-u]*G[1]+A[c]*G[2]+A[c+u]*G[3]+A[c+2*u]*G[4]}}}
 const even=lines.every(l=>l.length===lines[0].length&&/^[가-힣]+$/.test(l)),n=even?lines[0].length:1
 return {W,H,d,e:[W*s/2,H*s/2],n,k:[-W*s/2+(pad+box[0].actualBoundingBoxLeft)*s,even?box[0].width/n*s:9,H*s/2-(pad+asc)*s+S*.4*s,face==='IntoRest'?.2126:0]}
}
function make(){
 const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true})
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null
 gl.getExtension('EXT_float_blend');gl.getExtension('OES_texture_float_linear')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
 const progs={},words={}
 const prog=(key,src,defs,names)=>progs[key]||=(()=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,'#version 300 es\n'+defs+src]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(key+' '+gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const n of names)u[n]=gl.getUniformLocation(p,n);return {p,u}})()
 const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
 const acc=tex(),fb=gl.createFramebuffer();let aw=0,ah=0
 const size=(w,h)=>{if(w===aw&&h===ah)return;aw=w;ah=h;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.bindTexture(gl.TEXTURE_2D,acc);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,acc,0)}
 const sheets=new Map(),sheet=a=>{let t=sheets.get(a.key);if(!t){if(sheets.size>9){const [k,o]=sheets.entries().next().value;gl.deleteTexture(o);sheets.delete(k)}
  t=tex();gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,a.canvas);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);sheets.set(a.key,t)}return t}
 const word=(m,text)=>{const k=m.face+m.w+text;if(!words[k]){const keys=Object.keys(words);if(keys.length>24){gl.deleteTexture(words[keys[0]].t);delete words[keys[0]]}const f=field(text,m.face,m.w),t=tex();gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,f.W,f.H,0,gl.RED,gl.FLOAT,f.d);words[k]={t,...f}}return words[k]}
 const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r}
 // opts: type, text, w, h, t (0..1), tilt [x,y], at [x,y] and zoom (framing), samples, clear, colors, max
 function draw(id,o){
  const m=moods[id],w=o.w,h=o.h,q=Math.min(1,(o.max||1100)/Math.max(w,h)),sw=Math.round(w*q),sh=Math.round(h*q),n=o.samples||1
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const a=prog('f'+m.n+(o.type?1:0),FORM,`#define SCENE ${m.n}\n#define TYPE ${o.type?1:0}\n`,['R','P','E','K','view','J','t','N','cut','clear','hq','C','M','X','Y','hasArt'])
  size(sw,sh);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,sw,sh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(a.p)
  gl.uniform2f(a.u.R,sw,sh);gl.uniform2f(a.u.P,...(o.tilt||[0,0]));gl.uniform1f(a.u.t,o.t||0);gl.uniform1f(a.u.cut,m.n===5&&o.cut?o.cut:9);gl.uniform1f(a.u.clear,o.clear?1:0);gl.uniform1f(a.u.hq,n>3?1:0)
  const at=o.at||[0,0];gl.uniform4f(a.u.view,at[0],at[1],o.zoom||1,0);gl.uniform3fv(a.u.C,(o.colors||m.c).flatMap(lin));gl.uniform3fv(a.u.M,(o.finish||m.m).flat())
  gl.uniform1f(a.u.hasArt,o.art?1:0);gl.uniform1i(a.u.X,0);gl.uniform1i(a.u.Y,1);if(o.art){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,sheet(o.art))}
  gl.activeTexture(gl.TEXTURE0);if(o.type){const x=word(m,o.text||m.word);gl.bindTexture(gl.TEXTURE_2D,x.t);gl.uniform2f(a.u.E,...x.e);gl.uniform1f(a.u.N,x.n);gl.uniform4f(a.u.K,...x.k)}else gl.bindTexture(gl.TEXTURE_2D,null)
  gl.enable(gl.BLEND);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);gl.blendColor(0,0,0,1/n)
  for(let i=0;i<n;i++){const r=Math.sqrt(halton(i+1,5)),k=halton(i+1,7)*6.2832;gl.uniform4f(a.u.J,n>1?halton(i+1,2)-.5:0,n>1?halton(i+1,3)-.5:0,n>1?r*Math.cos(k):0,n>1?r*Math.sin(k):0);gl.drawArrays(gl.TRIANGLES,0,3);if(i%8===7||w*h>4e6)gl.flush()}
  gl.disable(gl.BLEND)
  const b=prog('post',POST,'',['A','R','fx']);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(b.p);gl.bindTexture(gl.TEXTURE_2D,acc);gl.uniform1i(b.u.A,0);gl.uniform2f(b.u.R,w,h);gl.uniform1f(b.u.fx,n>1?0:1);gl.drawArrays(gl.TRIANGLES,0,3);return cv
 }
 return {canvas:cv,gl,draw}
}
// Finished pieces. Lettering on the wall layer sits behind the object; the rest prints on top.
// at, zoom: framing in half-widths of the short side. title: top, bottom, split or side. ink: two text colours.
const formats={poster:{name:'포스터',w:1190.8,h:1684,m:70,small:27,out:4961},thumb:{name:'썸네일',w:1280,h:720,m:52,small:33,out:1280},card:{name:'카드뉴스',w:1080,h:1350,m:72,small:36,out:1080}}
const house={
 k200:{ink:'#f5f1ff',poster:{at:[.02,.08],zoom:.98,t:.85,title:'split',copy:['밤의','궤도'],sub:['별빛언덕 천문대 야간 개방','10. 17 금 19:00'],tag:['관측회','사전 신청']},thumb:{at:[.92,-.06],zoom:1.12,t:.62,title:'left',copy:['달의','뒷면'],tag:['우리가 한 번도 못 본 이유']},card:{at:[.20,-.62],zoom:1.06,t:.1,title:'top',copy:['이번 주','별 보는 법'],sub:['맑은 날 밤 9시, 남쪽부터 보세요.'],tag:['생활 천문','1 / 5']}},
 k300:{ink:'#14356e',poster:{at:[.0,.15],zoom:.80,t:.46,title:'split',copy:['바람의','방향'],sub:['종이비행기 날리기 대회','5. 23 토 14:00'],tag:['한강 잔디마당','누구나 참여']},thumb:{at:[1.10,.02],zoom:1.02,t:.62,title:'left',copy:['제주','3박 4일'],tag:['렌터카 없이 다녀왔어요']},card:{at:[.22,-.60],zoom:.90,t:.35,title:'top',copy:['여름 짐','반만 챙기기'],sub:['옷은 세 벌, 신발은 한 켤레면 충분해요.'],tag:['여행 준비','1 / 6']}},
 k400:{ink:'#22452f',poster:{at:[.22,.74],zoom:1.16,t:.1,title:'bottom',copy:['들꽃','산책'],sub:['동네 공원을 함께 걸어요','4. 11 토 10:00']},thumb:{at:[1.14,-.06],zoom:1.12,t:.4,title:'left',copy:['꽃집의','하루'],tag:['새벽 시장부터 마감까지']},card:{at:[.34,-.68],zoom:1.06,t:.85,title:'top',copy:['화분이 자꾸','시드는 이유'],sub:['물보다 바람이 먼저예요.'],tag:['식물 돌보기','1 / 5']}},
 k500:{ink:'#230f3a',poster:{at:[.02,-.66],zoom:.96,t:.35,title:'top',copy:['한밤의','리듬'],sub:['바이닐 청음회','11. 6 금 21:00'],tag:['지하 1층 음감실','입장 무료']},thumb:{at:[1.12,-.14],zoom:.98,t:.6,title:'left',copy:['시티팝','1시간'],tag:['밤에 틀어 두기 좋은 노래']},card:{at:[.06,-.72],zoom:.94,t:.35,title:'top',copy:['이달의','앨범 다섯 장'],sub:['퇴근길에 한 장씩 들어 보세요.'],tag:['음악 추천','1 / 7']}},
 k600:{ink:'#ffffff',poster:{at:[.04,.56],zoom:1.06,t:.62,title:'bottom',copy:['첫 번째','불꽃'],sub:['여름밤 불꽃 축제','8. 14 금 20:00']},thumb:{at:[1.04,-.04],zoom:1.12,t:.62,title:'left',copy:['배터리','두 배'],hot:'#d7ff43',tag:['설정 5개만 바꾸세요']},card:{at:[.30,-.64],zoom:.98,t:.85,title:'top',copy:['전기요금','줄이는 습관'],hot:'#d7ff43',sub:['플러그 세 개만 뽑아도 달라져요.'],tag:['생활 절약','1 / 6']}},
 b200:{ink:'#1b2b45',poster:{at:[.80,0],zoom:1.10,t:.2,title:'bottom',cap:.20,copy:['도시의','설계'],sub:['건축 도면 전시']},thumb:{at:[1.12,0],zoom:1.06,t:.1,title:'left',copy:['계단','놓기'],tag:['10평 집에 층을 더하다']},card:{at:[.80,0],zoom:1.12,t:.6,title:'bottom',cap:.158,copy:['편한','계단의','조건'],sub:['디딤판부터 보세요.'],tag:['집짓기 노트']}},
 b300:{ink:'#ffffff',poster:{at:[-.04,.02],zoom:1.0,t:.85,title:'split',copy:['투명한','겹'],sub:['유리 공예 기획전','6. 2 — 6. 30'],tag:['빛과 색의 방','사진 촬영 가능']},thumb:{at:[1.04,-.02],zoom:1.18,t:.85,title:'left',copy:['수분','크림'],tag:['겉돌지 않게 바르는 순서']},card:{at:[.08,-.62],zoom:1.04,t:.6,title:'top',copy:['세안 후','3분이 중요'],sub:['물기가 마르기 전에 시작하세요.'],tag:['피부 관리','1 / 5']}},
 b400:{ink:'#141414',poster:{at:[.12,.70],zoom:1.02,t:.02,title:'bottom',copy:['골목의','표지판'],sub:['거리 기호 답사','9. 19 토 15:00']},thumb:{at:[1.08,-.02],zoom:1.16,t:.02,title:'left',copy:['길치','탈출'],tag:['지도 앱에서 세 가지만 켜세요']},card:{at:[.34,-.62],zoom:1.04,t:.02,title:'top',copy:['처음 오는','분께 드려요'],sub:['정문에서 접수대까지 3분 걸립니다.'],tag:['방문 안내','1 / 4']}},
 b500:{ink:'#171717',poster:{at:[.04,-.60],zoom:1.16,t:.72,title:'top',copy:['블록','놀이터'],sub:['어린이 조형 수업','매주 토 11:00'],tag:['6세부터 10세','재료 제공']},thumb:{at:[1.14,-.10],zoom:1.06,t:.72,title:'left',copy:['로고','만들기'],tag:['도형 세 개로 끝내는 방법']},card:{at:[.20,-.64],zoom:.98,t:.22,title:'top',copy:['장난감 정리','세 칸이면 돼'],sub:['모양보다 쓰는 순서로 나눠요.'],tag:['아이 방','1 / 6']}},
 b600:{ink:'#1b1b1b',poster:{at:[.0,.11],zoom:.92,t:.97,title:'split',copy:['한정판','마켓'],sub:['작은 공방 열두 곳','12. 12 토 하루만'],tag:['성수 창고 2층','현장 판매']},thumb:{at:[1.04,-.04],zoom:1.12,t:.97,title:'left',copy:['품절','간식'],tag:['일주일 동안 먹어 본 후기']},card:{at:[.28,-.64],zoom:1.04,t:.03,title:'top',copy:['단골만 아는','할인 쿠폰'],sub:['계산 전에 화면을 보여 주세요.'],tag:['매장 소식','1 / 4']}}
}
const READ='Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',pen=document.createElement('canvas').getContext('2d')
// Places every line in format units, so the canvas, the SVG and the guide share one set of numbers.
// edit overrides any house value: at, zoom, copy, sub, tag, ink.
function layout(id,f,copy,edit={}){
 const m=moods[id],z=formats[f],q={...house[id][f],...edit},M=z.m,out=[],lines=(copy&&copy.length?copy:q.copy).slice(0,3),ink=edit.ink||house[id].ink
 const wide=(v,s)=>{pen.font=`${m.w} 200px ${m.face}`;const b=pen.measureText(v);return Math.max(b.width,b.actualBoundingBoxRight)*s/200}
 const put=(v,x,y,s,o={})=>v&&out.push({text:v,x,y,size:s,face:m.face,weight:m.w,color:ink,anchor:'start',wall:false,role:'title',...o}),read=(v,x,y,s,role,o={})=>put(v,x,y,s,{face:READ,weight:600,role,...o})
 const room=q.title==='left'?z.w*.64-M:z.w-M*2,fit=(v,cap)=>Math.min(cap,room*100/wide(v,100)),s=z.small,tag=q.tag||[]
 const tags=y=>tag.forEach((v,i)=>i?read(v,z.w-M,y,s,'caption',{anchor:'end'}):read(v,M,y,s,'caption'))
 if(q.title==='left'){
  const one=Math.min(...lines.map(v=>fit(v,z.h*.385))),lead=one*1.04,h=lead*(lines.length-1)+one*.86,y0=(z.h-h)/2+one*.80+s*.7
  lines.forEach((v,i)=>put(v,M,y0+i*lead,one,{color:q.hot&&i===lines.length-1?q.hot:ink}));read(tag[0],M+4,M+s*.9,s*1.12,'body')
 }else if(q.title==='split'){
  const a=lines[0],b=lines.slice(1).join(' ')||'',sa=fit(a,z.w*.48),sb=b?fit(b,z.w*.48):0
  tags(M+s*.8);put(a,M,M+s*2.3+sa*.82,sa,{wall:true})
  if(b)put(b,z.w-M,z.h-M-s*3.1,sb,{wall:true,anchor:'end'})
 }else{
  const cap=z.w*(q.cap||(f==='poster'?.36:.235)),one=Math.min(...lines.map(v=>fit(v,cap))),lead=one*1.06
  tags(M+s*.8)
  const y0=q.title==='top'?M+s*(f==='poster'?2.6:2.5)+one*.82:z.h-M-(q.sub?s*3.4:0)-lead*(lines.length-1)
  lines.forEach((v,i)=>put(v,M-one*.03,y0+i*lead,one,{wall:q.title==='top',color:q.hot&&i===lines.length-1?q.hot:ink}))
  if(f==='card'&&q.sub)q.title==='bottom'?read(q.sub[0],M,z.h-M,s*1.08,'body'):read(q.sub[0],M+3,y0+lead*(lines.length-1)+one*.24+s*1.5,s*1.08,'body')
 }
 if(f==='poster'&&q.sub){read(q.sub[0],M,z.h-M,s*1.12,'body');if(q.sub[1])read(q.sub[1],z.w-M,z.h-M,s*1.12,'body',{anchor:'end'})}
 return out
}
const write=(c,rows,k)=>{for(const l of rows){c.font=`${l.weight} ${l.size*k}px ${l.face}`;c.fillStyle=l.color;c.textAlign=l.anchor==='end'?'right':'left';c.textBaseline='alphabetic';c.fillText(l.text,l.x*k,l.y*k)}}
const fonts=(id,copy='')=>document.fonts.load(`${moods[id].w} 80px ${moods[id].face}`,copy+moods[id].word+Object.values(house[id]).flatMap(q=>q.copy||[]).join(''))
const walls=new Map
// Draws one finished piece onto a canvas. o: copy, edit, colors, t, tilt, samples, max, plain (no lettering)
function compose(engine,cv,id,f,o={}){
 const z=formats[f],q={...house[id][f],...o.edit},w=cv.width,h=cv.height,k=w/z.w,rows=o.plain?[]:layout(id,f,o.copy,o.edit),back=rows.filter(r=>r.wall),c=cv.getContext('2d');let art
 if(back.length){const key=[id,f,w,h,(o.copy||[]).join('/'),JSON.stringify(o.edit||0),document.fonts.status].join();art=walls.get(key)
  if(!art){const a=document.createElement('canvas');a.width=w;a.height=h;write(a.getContext('2d'),back,k);art={key,canvas:a};if(walls.size>9)walls.delete(walls.keys().next().value);walls.set(key,art)}}
 c.drawImage(engine.draw(id,{w,h,t:o.t??q.t,at:q.at,zoom:q.zoom,tilt:o.tilt,colors:o.colors,samples:o.samples,max:o.max||Math.max(w,h),clear:o.clear,art}),0,0);write(c,rows.filter(r=>!r.wall),k);return cv
}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const link=(c,type,q)=>new Promise(r=>c.toBlob(b=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(b)},type,q))
// Editable file: backdrop, title and object stay on separate layers, so the title remains live text.
async function svg(engine,id,f,o={}){
 const z=formats[f],k=f==='poster'?2000/z.h:1,c=document.createElement('canvas');c.width=Math.round(z.w*k);c.height=Math.round(z.h*k);o={samples:32,...o,plain:true}
 const back=await link(compose(engine,c,id,f,o),'image/jpeg',.93);c.getContext('2d').clearRect(0,0,c.width,c.height)
 const front=await link(compose(engine,c,id,f,{...o,clear:true}),'image/png'),rows=layout(id,f,o.copy,o.edit)
 const text=l=>`<text x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-family="${(l.face==='IntoRestUp'?'IntoRest Upright':l.face).replace(/"/g,"'")}" font-size="${l.size.toFixed(1)}" font-weight="${l.weight}" fill="${l.color}" text-anchor="${l.anchor}">${esc(l.text)}</text>`
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${z.w} ${z.h}" width="${f==='poster'?'297mm':z.w}" height="${f==='poster'?'420mm':z.h}"><image id="backdrop" width="${z.w}" height="${z.h}" href="${back}"/><g id="title-behind">${rows.filter(l=>l.wall).map(text).join('')}</g><image id="object" width="${z.w}" height="${z.h}" href="${front}"/><g id="text">${rows.filter(l=>!l.wall).map(text).join('')}</g></svg>`
}
// Full-bleed still for the layout guide, framed around the space a layout gives to art.
function scene(engine,id,l){const [,x,y,s]=l.art[0],m=Math.min(l.w,l.h),k=1300/Math.max(l.w,l.h)
 return engine.draw(id,{w:Math.round(l.w*k),h:Math.round(l.h*k),t:.1,at:[(2*(x+s/2)-l.w)/m,(l.h-2*(y+s/2))/m],zoom:s/m*1.1,cut:.95,samples:16,max:1300}).toDataURL('image/jpeg',.9)}
window.IRForm={moods,make,formats,house,layout,compose,svg,scene,fonts}
})()
