import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,Q=v=>v&&v.e,T=Math.trunc,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const V={e:'#VALUE!'},J={e:'#DIV/0!'},K={e:'#REF!'},H={e:'#N/A'},U={e:'#NUM!'},N={e:'#NAME?'};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const lv=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function P(s){const t=[];let m;P.d=[];while(m=TK.exec(s))t.push(m);let i=0;const is=v=>t[i]?.[5]===v,be=d=>{let a=d<4?be(d+1):un();while(lv[d].includes(t[i]?.[5])){const o=t[i++][5];a=['b',o,a,d<4?be(d+1):un()]}return a},un=()=>{let a=is('-')||is('+')?['u',t[i++][5],un()]:(()=>{const x=t[i++];if(x[1]!=null)return['l',+x[1]];if(x[2]!=null)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!=null){const p=x[3].replaceAll('$','').split(':'),A=at(p[0]),B=p.length<2?A:at(p[1]),g=p.length<2?['r',A[0],A[1]]:['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];P.d.push(g);return g}if(x[4]!=null){const w=x[4].toUpperCase();if(is('(')){i++;const a=[];while(!is(')')){a.push(be(0));is(',')&&i++}i++;return['f',w,a]}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['n',w]}const e=be(0);i++;return e})();for(;is('%');i++)a=['p',a];return a};return be(0)}
const EP=Date.UTC(1899,11,30);
function R(text){const S={},od=[];for(const ln of text.split('\n'))if(ln){const[rf,s]=ln.split('\t'),[c,r]=at(rf),x={c,r};if(s[0]==='='){x.a=P(s.slice(1));x.e=P.d;x.f=rf;od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;S[r*32+c]=x}
const fs=Object.values(S).filter(x=>x.a);
const dep=f=>{const o=new Set();for(const d of f.e)if(d[0]==='r'){const g=S[d[2]*32+d[1]];g?.a&&o.add(g)}else for(const g of fs)if(g.c>=d[1]&&g.c<=d[3]&&g.r>=d[2]&&g.r<=d[4])o.add(g);return o};
const ci=new Set();for(const f of fs){const sn=new Set(),st=[...dep(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(sn.has(w))continue;sn.add(w);for(const u of dep(w))st.push(u)}}
const G=(c,r)=>{const x=S[r*32+c];if(!x||!x.a)return x?.v??null;if(ci.has(x))return{e:'#CIRC!'};x.v??=ev(x.a)??0;return x.v};
const fn=x=>isFinite(x)?x:U;
const wh=v=>Q(v)?v:T(v);
const tN=v=>typeof v==='number'?v:v===null?0:Q(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const tT=v=>rk(v)===1?v:v===null?'':Q(v)?v:rk(v)===2?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const tB=v=>Q(v)?v:v===null?!1:rk(v)===2?v:rk(v)===0?v!==0:(v=v.toUpperCase())==='TRUE'?!0:v==='FALSE'?!1:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,w)=>v??(typeof w==='number'?0:typeof w==='string'?'':!1);
const or=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b)};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cO(q)){if(Q(v))return v;rk(v)===0&&o.push(v)}}else{const v=tN(ev(x));if(Q(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Q(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(o===0&&t===0)return k;if(t!==0){if(t===1?o<=0:o>=0)f=k;else break}}return f};
const ck=(a,l,h)=>a.length<l||a.length>h?V:0;
const ag=(a,f)=>{const x=nm(a);return Q(x)?x:f(x)};
const sd=(a,l)=>{const z=ck(a,1,2);if(z)return z;const t=tT(ev(a[0]));if(Q(t))return t;const n=a.length===2?wh(tN(ev(a[1]))):1;if(Q(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{const z=ck(a,1,1);if(z)return z;let n=wh(tN(ev(a[0])));if(Q(n))return n;if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):J),
MIN:a=>ag(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>ag(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cO(q))rk(v)===0&&n++;continue}const v=ev(x);rk(v)===0?n++:typeof v==='boolean'||typeof v==='string'&&!Q(tN(v))?n++:0}return n},
IF:a=>{const z=ck(a,2,3);if(z)return z;const c=tB(ev(a[0]));if(Q(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{const z=ck(a,3,4);if(z)return z;const v=ev(a[0]);if(Q(v))return v;if(v===null)return H;const q=rc(a[1]);if(!q)return V;const c=wh(tN(ev(a[2])));if(Q(c))return c;const p=a.length===4?tB(ev(a[3])):!0;if(Q(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return K;const k=lk(v,cO(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return H;return G(q[1]+c-1,q[2]+k)},
INDEX:a=>{const z=ck(a,2,3);if(z)return z;const q=rc(a[0]);if(!q)return V;let r=wh(tN(ev(a[1])));if(Q(r))return r;let c=1;if(a.length===3){c=wh(tN(ev(a[2])));if(Q(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return K;return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const z=ck(a,2,3);if(z)return z;const v=ev(a[0]);if(Q(v))return v;if(v===null)return H;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wh(tN(ev(a[2])));if(Q(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return H;const k=lk(v,cO(q),t);return k<0?H:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cO(q):[ev(x)]){const t=tT(v);if(Q(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{const z=ck(a,1,1);if(z)return z;const t=tT(ev(a[0]));return Q(t)?t:t.length},
DATE:a=>{const z=ck(a,3,3);if(z)return z;const p=[];for(const x of a){const v=tN(ev(x));if(Q(v))return v;p.push(T(v))}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;if(s<61||s>2958465)return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return G(n[1],n[2]);case'g':return V;case'n':return N;case'u':{const v=ev(n[2]),x=tN(v);return n[1]==='+'?v:Q(x)?x:-x||0}case'p':{const x=tN(ev(n[1]));return Q(x)?x:x/100}case'f':return FN[n[1]]?FN[n[1]](n[2]):N;case'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);if(op==='&'){const s=tT(a);if(Q(s))return s;const t=tT(b);return Q(t)?t:s+t}if(op[0]>='<'&&op[0]<='>'){if(Q(a))return a;if(Q(b))return b;const o=or(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=tN(a);if(Q(x))return x;const y=tN(b);if(Q(y))return y;if(op!=='^')return op==='/'?y===0?J:fn(x/y):fn(op==='+'?x+y:op==='-'?x-y:x*y);if(x===0)return y===0?U:y<0?J:0;const p=x**y;return p!==p?U:fn(p)}}}
const fm=v=>Q(v)?v.e:rk(v)===1?'"'+v+'"':v===null?'0':rk(v)===2?(v?'TRUE':'FALSE'):''+(v||0);
return od.map(x=>x.f+'\t'+fm(G(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const p='/'+id;fs.mkdirSync(O+p,{recursive:!0});fs.writeFileSync(O+p+'/values.txt',R(fs.readFileSync(I+p+'/workbook.txt','utf8')))}
