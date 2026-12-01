import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E0=-2209161600000;
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},NE={e:'#NUM!'},NA={e:'#N/A'},RE={e:'#REF!'},ME={e:'#NAME?'},CE={e:'#CIRC!'};
const X=v=>typeof v?.e=='string';
const DS=(y,m,d)=>(Date.UTC(y,m-1,d)-E0)/864e5;
const DP=(n,k)=>{const t=new Date(E0+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let RF;
function ps(s){const t=[...s.matchAll(TK)];let i=0;
const op=v=>t[i]?.[5]===v;
const pr=()=>{const e=t[i++];
if(e[1])return['l',+e[1]];
if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[p,q=p]=e[3].replaceAll('$','').split(':').map(at),g=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RF.push(g);return['g',g,p===q]}
if(e[4]){const w=e[4].toUpperCase();if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:ME];const z=[];for(i++;!op(')');op(',')&&i++)z.push(cm());i++;return['f',w,z]}
const x=cm();i++;return x};
const pc=()=>{let a=op('-')||op('+')?['n',t[i++][5],pc()]:pr();for(;op('%');i++)a=['p',a];return a};
const cm=(p=0)=>{let a=pc();while(t[i]&&t[i][5]in P&&P[t[i][5]]>p){const o=t[i++][5];a=['b',o,a,cm(P[o])]}return a};
RF=[];return cm()}
function wb(tx){const cs=new Map(),od=[];
for(const ln of tx.split('\n')){if(!ln)continue;const[rr,s]=ln.split('\t'),[c,r]=at(rr),x={c,r,f:rr};
if(s[0]=='='){x.a=ps(s.slice(1));x.rf=RF;od.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cs.set(r*32+c,x)}
const fs=[...cs.values()].filter(x=>x.a);
const dp=new Map();
for(const f of fs){const ou=new Set();for(const q of f.rf)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])ou.add(g);dp.set(f,ou)}
const ci=new Set();
for(const f of fs){const sn=new Set(),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(sn.has(w))continue;sn.add(w);for(const u of dp.get(w))st.push(u)}}
const gt=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return CE;if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v}return x.v};
const fn=x=>Number.isFinite(x)?x:NE;
const tN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const s=v.trim();if(!s)return VE;const p=s.endsWith('%'),t=p?s.slice(0,-1):s;if(!t)return VE;const n=Number(t);return Number.isNaN(n)?VE:p?n/100:n};
const tT=v=>{if(typeof v=='string')return v;if(v===null)return '';if(X(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)};
const tB=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:VE};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od2=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;
const r=rk(a)-rk(b);if(r)return r;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n[1]:null;
const cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q!==null?cf(q):[tN(ev(x))])if(X(v))return v;else if(q===null||typeof v=='number')o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||rk(x)!==rk(v))continue;const o=od2(x,v);if(t===0){if(o===0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>X(v)?v:Math.trunc(v);
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const gi=(a,i)=>wh(tN(ev(a[i])));
const ag=(a,k)=>{const x=nm(a);if(X(x))return x;let s=0,m=x.length?x[0]:0;for(const y of x){s+=y;if(k>1&&(k==2?y<m:y>m))m=y}return k?k==1?(x.length?fn(s/x.length):DE):m:fn(s)};
const pt=(a,k)=>{if(!cn(a,1,1))return VE;let n=tN(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NE;return DP(n,k)};
const sd=(a,l)=>{if(!cn(a,1,2))return VE;const t=tT(ev(a[0]));if(X(t))return t;const n=a.length==2?gi(a,1):1;if(X(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cf(q))if(typeof v=='number')n++}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!X(tN(v))?1:0}}return n},
IF:a=>{if(!cn(a,2,3))return VE;const c=tB(ev(a[0]));return X(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return VE;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(q===null)return VE;const c=gi(a,2);if(X(c))return c;const p=a.length==4?tB(ev(a[3])):true;if(X(p))return p;if(c<1)return VE;if(c>q[2]-q[0]+1)return RE;const k=lk(v,cf([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return NA;return gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return VE;const q=rc(a[0]);if(q===null)return VE;let r=gi(a,1);if(X(r))return r;let c=1;if(a.length==3){c=gi(a,2);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VE;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(q===null)return VE;let t=1;if(a.length==3){t=gi(a,2);if(X(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,cf(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cf(q):[ev(x)]){const t=tT(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return VE;const t=tT(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return VE;const p=a.map((x,i)=>gi(a,i));for(const v of p)if(X(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return NE;const s=DS(y,m,d);if(s<61||s>2958465)return NE;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const[k,a,b,c]=n;
if(k=='l')return a;
if(k=='g')return b?gt(a[0],a[1]):VE;
if(k=='n'||k=='p'){const v=ev(k=='n'?b:a);if(k=='n'&&a=='+')return v;const x=tN(v);return X(x)?x:k=='p'?x/100:x===0?0:-x}
if(k=='f'){const f=G[a];return f?f(b):ME}
const o=a,x=ev(b),y=ev(c);
if(o=='&'){const s=tT(x);if(X(s))return s;const t=tT(y);return X(t)?t:s+t}
if('=<>'.includes(o[0])){if(X(x))return x;if(X(y))return y;const z=od2(x,y);return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}
const u=tN(x);if(X(u))return u;const v=tN(y);if(X(v))return v;
if(o!='^')return o=='+'?fn(u+v):o=='-'?fn(u-v):o=='*'?fn(u*v):v===0?DE:fn(u/v);
if(!u)return v===0?NE:v<0?DE:0;
const p=Math.pow(u,v);return Number.isNaN(p)?NE:fn(p)}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return od.map(x=>x.f+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of b(I)){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
