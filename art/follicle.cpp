#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <algorithm>
#include <vector>
using namespace std;
struct C {
 double r,g,b;
 C operator+(C v)const{return {r+v.r,g+v.g,b+v.b};}
 C operator*(double f)const{return {r*f,g*f,b*f};}
};
double sat(double x){return min(1.,max(0.,x));}
C mix(C a,C b,double t){return a*(1-sat(t))+b*sat(t);}
double sq(double x){return x*x;}
double hash2(int x,int y){unsigned z=unsigned(x)*1597334677u+unsigned(y)*3812015801u; z=(z^(z>>16))*0x7feb352du; z=(z^(z>>15))*0x846ca68bu;return (z^(z>>16))/4294967296.-.5;}
double ease(double t){t=sat(t);return t*t*(3-2*t);}
double noise(double x,double y){
 int a=floor(x),b=floor(y); double u=ease(x-a),v=ease(y-b);
 return (hash2(a,b)*(1-u)+hash2(a+1,b)*u)*(1-v)+(hash2(a,b+1)*(1-u)+hash2(a+1,b+1)*u)*v;
}
double fb(double x,double y,double s,int n=5,double f=.61){
 double t=0,a=1;x/=s;y/=s;
 for(int k=0;k<n;k++){t+=noise(x,y)*a; double xx=1.69*x-1.22*y;y=1.22*x+1.69*y;x=xx;a*=f;}return t;
}
double ga(double x){return exp(-x*x);}
const double pi=M_PI;
struct pixel{double h,alpha,shine; C c;};
pixel draw(double x,double y,int mode){
 double n=fb(x,y,36,6,.71), l=fb(y+50,x,8,4,.72), g=noise(x*1.6,y*1.6),f=fb(x,y,95,5,.65);
 double a=atan2(y,x),r=hypot(x,y);
 double m=fb(x+200,y,14,4),tex=l*2.7+g*.8+n*.45;
 if(mode==1 || mode==2){
  double d=r/(376+21*sin(a*5)+13*cos(a*3)+n*32+l*5);
  double b=sqrt(sat(1-d*d)),p=fb(x+n*13,y+m*15,18,5,.78);
  double ridge=ga((p-.11)*5),q=ga((p+.22)*7);
  double detail=(p*7+ridge*5+q*3+f*10+n*10+l*3);
  double light=.34+.47*b-.35*y/400-.28*x/400+f*.42+l*.27+ridge*.16;
  C c=mix({25,10,61},{158,76,227},light)+C{109,102,93}*(light*light*.4+sq(d)*.24+ridge*.18)+C{60,6,40}*m;
  if(mode==2)c=mix({59,11,45},{235,63,105},light)+C{71,115,98}*(light*light*.41+sq(d)*.22+ridge*.18);
  return {b*129+detail,sat((1-d)*52),.87,c};
 }
 double xx=x*.966-y*.259,yy=(x*.259+y*.966)*1.103;
 r=hypot(xx,yy);a=atan2(yy,xx);
 double ra=r+8*sin(a*3+.4)+5*cos(a*7)+n*5+1.5*l;
 if(mode==3)ra=r+12*sin(5*a)+6*sin(8*a)+n*12;
 if(mode==3 || ra<220){
  double d=mode==3 ? ra/397 : ra/(224+3*sin(a*25));
  double b=sqrt(sat(1-d*d));
  double p=fb(x+12*f,y+8*n,27,5,.72);
  double h=19*b+tex*.16+f*2+2.5*n;
  double fl=ga((d-.96)*18),rim=ga((d-.98)*108);
  C c=mix({155,51,25},{255,162,69},.57+n*.37+p*.4+l*.28+f*.52-.55*y/240-.23*x/240);
  c=c*(1-.38*sq(d*d)) + C{108,86,32}*(fl*.6+rim+.18*b)+C{48,52,9}*ga((p+.25)*10)*.36;
  if(mode==3){
   c=mix({7,46,74},{37,166,183},.52+f*.5+n*.26+l*.3-y*.001)+C{126,190,224}*(fl*.47+rim*.88);
   h+=fl*12;
  }
  return {h,sat((1-d)*90),.19,c};
 }
 const int N=21;
 double t=(a+pi)/(2*pi)*N+.09*sin(a*6)+.06*sin(a*9)+n*.038+.024*l+.05*sin(ra*.032+a*11);
 int k=int(floor(t))%N;
 double u=t-floor(t)-.5;
 double start=216+5*sin(21*a)+7*hash2(k,11);
 double end=362+13*hash2(k,24)+9*sin(a*4)+7*cos(21*a)+2*l;
 double v=(ra-start)/(end-start);
 double edge=2*min(min(v,1-v),.5-abs(u));
 double w=sqrt(sat(1-pow(abs(2*u),3.7)-pow(abs(2*v-1),3.3)));
 double h=34+40*w+8*ease(edge*5)+n*4+tex*.38+hash2(k,3)*10;
 double nuc=hypot((u-hash2(k,1)*.19)*2.97,(v-.60-hash2(k,2)*.13)*4.7)+m*.05+l*.026;
 double o=ga(edge*19)+.37*ga((1-v)*10)+.38*ga((v-.055)*26);
 double bright=.53-y/1220-x/1700+n*.33+.24*f+.22*l+.28*hash2(k,7)+.18*w;
 C c=mix({6,35,69},{42,186,202},bright)+C{53,90,120}*(o+.27*m)+C{47,23,4}*(sin(150*u+f*8+v*5)*.11+.12);
 c=c*(.74+.40*w);
 c=c+C{72,60,21}*(ga(v*9)*.95);
 if(nuc<1.38){
  double z=sqrt(sat(1-nuc*nuc)), t=ga((nuc-.96)*13);
  double p=fb(x+n*2,y,7,4,.8);
  C cn=mix({6,16,56},{72,88,176},.29+.36*n+.37*l+.34*p+.11*z)+C{93,141,212}*(.48*t+.22*ga((nuc-.8)*7)+.29*ga((p-.56)*6));
  h+=z*11+t*1.2;
  c=mix(c,cn,ease((1.13-nuc)*6));
 }
 double alpha=sat((end+5-ra)/4);
 if(v<0) c={56,64,69};
 if(v>1) c={30,95,123};
 return {h,alpha,.56,c};
}
int main(int argc,char **argv){
 int mode=atoi(argv[1]),s=atoi(argv[2]);
 vector<pixel> px(s*s);
 for(int j=0;j<s;j++)for(int i=0;i<s;i++){
  double x=(i-s*.5)*1000/s,y=(j-s*.5)*1000/s;
  px[j*s+i]=draw(x,y,mode);
 }
 for(int j=0;j<s;j++)for(int i=0;i<s;i++){
  int z=j*s+i;pixel p=px[z];C c=p.c;
  if(p.alpha>0&&i>0&&i<s-1&&j>0&&j<s-1){
   double x=(px[z-1].h-px[z+1].h)*s*.0005,y=(px[z-s].h-px[z+s].h)*s*.0005;
   double d=1/sqrt(x*x+y*y+1);x*=d;y*=d;
   double l=sat(-.52*x-.67*y+.53*d),r=sat(.71*x+.59*y+.38*d);
   double spec=pow(sat(-.26*x-.393*y+.882*d),14),s2=pow(sat(.69*x+.62*y+.37*d),9);
   double ao=0;
   for(int a:{4,13,35})for(int b:{-1,1})for(int e:{-1,1}){
    int u=z+(b+e*s)*a;if(u>0&&u<s*s)ao+=sat((px[u].h-p.h)*s*.00055/a)*px[u].alpha;
   }
   c=c*((.54+.66*l+.17*r)*exp(-ao*.086))+C{168,191,202}*(p.shine*spec)+C{57,134,170}*(s2*p.shine)+C{17,18,25}*hash2(i,j);
  }
  for(double a:{c.r,c.g,c.b,p.alpha*255})putchar((int)clamp(a,0.,255.));
 }
}
