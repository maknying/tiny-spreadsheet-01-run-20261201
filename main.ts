import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const[VE,NA,RE,NU,DI,NM,CI]='#VALUE!|#N/A|#REF!|#NUM!|#DIV/0!|#NAME?|#CIRC!'.split('|').map(e=>({e})),E=v=>v&&v.e,L=Math.floor;
function P(s){
const R=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?!\w)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const T=[];
const rr=s=>{const z=s.replaceAll('$','').split(':').map(x=>[x.charCodeAt()&31,+x.slice(1)]),p=z[0],q=z[1]||p;return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]};
for(let m;m=R.exec(s);)T.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?rr(m[3]):m[4]?['w',m[4].toUpperCase()]:m[5]);
let i=0;
const B=['=<><><=>=','&','+-','*/','^'];
function ex(l,a){
if(l<5)a=ex(l+1);
else if(T[i]=='-'|T[i]=='+')a=['n',T[i++],ex(5)];
else{const t=T[i++];
if(t=='('){a=ex(0);i++}
else if(t[0]=='w'){const w=t[1];if(T[i]=='('){const b=[];for(i++;T[i]!=')';i+=T[i]==',')b.push(ex(0));i++;a=['f',w,b]}else a=w=='TRUE'|w=='FALSE'?['l',w=='TRUE']:['w',w]}
else a=t;
while(T[i]=='%')i++,a=['p',a]}
while(l<5&&B[l].includes(T[i]))a=[T[i++],a,ex(l+1)];
return a}
return ex(0)}
function wb(t){
const C={},Fs=[];
for(const L of t.split('\n'))if(L){
const[f,s]=L.split('\t'),c=f.charCodeAt()&31,r=+f.slice(1),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));x.f=f;Fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'|s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[r*32+c]=x}
const rf=(n,o)=>{if(n[0]=='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else n.forEach(v=>Array.isArray(v)&&rf(v,o))};
for(const f of Fs){const s=[f],q=[f];let b=0;while(q.length&&!b){const g=q.pop(),o=[];rf(g.a,o);for(const h of o)if(h==f)b=1;else if(!s.includes(h)){s.push(h);q.push(h)}}if(b)f.i=1}
const tr=a=>{try{return ev(a)}catch(e){return e}};
const G=(c,r)=>{const x=C[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.i)return CI;return x.v??=tr(x.a)??0};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>{if(typeof v=='number'|v==null)return+v;if(v.e)throw v;if(typeof v=='boolean')return+v;const m=NR.exec(v);if(m)return+m[1]/(m[4]?100:1);throw VE};
const T=v=>{if(typeof v=='string')return v;if(v==null)return'';if(v.e)throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const Bo=v=>typeof v=='boolean'?v:v==null?false:v.e?v:typeof v=='number'?!!v:/^(true|false)$/i.test(v)?/^true$/i.test(v):VE;
const rk=v=>({number:0,string:1,boolean:2})[typeof v];
const bl=w=>typeof w=='number'?0:typeof w=='string'?'':false;
const od=(a,b)=>{a=a??bl(b);b=b??bl(a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const rc=n=>n[0]=='g'?n.slice(1):null;
const all=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?all(q):[N(ev(n))]){if(E(v))return v;if(!q|v===+v)o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||x.e||rk(x)-rk(v))continue;const o=od(x,v);if(!t&&!o)return k;if(t){if(o*t<=0)f=k;else break}}return f};
const gn=a=>Math.trunc(N(ev(a)));
const fin=x=>isFinite(x)?x:NU;
const sm=x=>x.reduce((s,y)=>s+y,0);
const ag=(a,f)=>{const x=nums(a);return x.e?x:f(x)};
const df=(y,m,d)=>{y-=m<=2;const a=L(y/400),o=y-a*400;return a*146097+o*365+L(o/4)-L(o/100)+L((153*((m+9)%12)+2)/5)+d-719469};
const ck=(f,l,h)=>a=>!(a.length<l|a.length>h)?f(a):VE;
const sd=(a,l)=>{const t=T(ev(a[0]));const n=gn(a[1]||['l',1]);return n<0?VE:l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{const n=N(ev(a[0]));const f=L(n);return f<61|f>2958465?NU:+new Date((f-25569)*864e5).toJSON().slice(0,10).split('-')[k]};
const vv=a=>ev(a[0])??NA;
const lr=l=>ck(a=>sd(a,l),1,2),ym=k=>ck(a=>pt(a,k),1,1);
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):DI),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+all(q).filter(v=>v===+v).length;const v=tr(x);return n+(v!=null&&!v.e&&(typeof v!='string'|NR.test(v))?1:0)},0),
IF:ck(a=>{const c=Bo(ev(a[0]));if(c.e)return c;return c?ev(a[1]):ev(a[2]||['l',false])},2,3),
VLOOKUP:ck(a=>{const v=vv(a);if(v.e)return v;const q=rc(a[1])||VE;if(q.e)return q;const col=gn(a[2]);const ap=a[3]?Bo(ev(a[3])):true;if(ap.e)return ap;const k=lk(v,all([q[0],q[1],q[0],q[3]]),ap?1:0);return col<1?VE:col>q[2]-q[0]+1?RE:k<0?NA:G(q[0]+col-1,q[1]+k)},3,4),
INDEX:ck(a=>{const q=rc(a[0])||VE;if(q.e)return q;let row=gn(a[1]),col=a[2]?gn(a[2]):1;if(!a[2]&&q[1]==q[3]&&q[2]>q[0]){col=row;row=1}return row<1|col<1?VE:row>q[3]-q[1]+1|col>q[2]-q[0]+1?RE:G(q[0]+col-1,q[1]+row-1)},2,3),
MATCH:ck(a=>{const v=vv(a);if(v.e)return v;const q=rc(a[1])||VE;if(q.e)return q;let t=Math.sign(a[2]?gn(a[2]):1);if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lk(v,all(q),t);return k<0?NA:k+1},2,3),
CONCAT:a=>a.map(n=>{const q=rc(n);return q?all(q).map(T).join(''):T(ev(n))}).join(''),
LEFT:lr(1),RIGHT:lr(0),
LEN:ck(a=>T(ev(a[0])).length,1,1),
DATE:ck(a=>{const[y,m,d]=a.map(gn);if(y<1900|y>9999)return NU;const mo=y*12+m-1,yy=L(mo/12),s=df(yy,mo-yy*12+1,1)+d+25568;return s<61|s>2958465?NU:s},3,3),
YEAR:ym(0),MONTH:ym(1),DAY:ym(2)};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'g':return n[1]-n[3]|n[2]-n[4]?VE:G(n[1],n[2]);
case'w':return NM;
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return -x||0}
case'p':{const x=N(ev(n[1]));return x/100}
case'f':{const f=F[n[1]];return f?f(n[2]):NM}
default:{const q=n[0],a=ev(n[1]),b=ev(n[2]);
if(q=='&')return T(a)+T(b);
if('=<><><=>='.includes(q)){if(E(a))return a;if(E(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[q]}
const x=N(a),y=N(b);
if(q=='/')return y==0?DI:fin(x/y);
if(q=='^'){if(x==0)return y==0?NU:y<0?DI:0;return fin(x**y)}
return fin(q=='+'?x+y:q=='-'?x-y:x*y)}}}
const fm=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return Fs.map(x=>x.f+'\t'+fm(G(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).forEach(d=>{const o=O+'/'+d;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+d+'/workbook.txt')+''))});
