import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[VE,DE,RE,NE,AE,UE,CE]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const isE=v=>v?.e!==undefined;
const Y=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const RR=s=>{const[a,b]=s.replaceAll('$','').split(':'),A=Y(a);if(!b)return['r',A[0],A[1]];const B=Y(b);return['g',A[0],A[1],B[0],B[1]]};
function K(s){const t=[];let m;const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;while(RX.lastIndex<s.length&&(m=RX.exec(s)))t.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?RR(m[3]):m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);return t}
function P(s){const t=K(s);let i=0,g=[];const j=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const R=()=>{const a=t[i++];if(!a)throw 0;if(a[0]=='n'||a[0]=='s')return['n',a[1]];if(a[0]=='r'||a[0]=='g'){g.push(a[0]=='r'?[a[1],a[2],a[1],a[2]]:a.slice(1));return a}
if(a[0]=='w'){if(j('(')){i++;const q=[];if(!j(')')){q.push(E3(4));while(j(',')){i++;q.push(E3(4))}}if(!j(')'))throw 0;i++;return['f',a[1],q]}return{TRUE:['n',true],FALSE:['n',false]}[a[1]]||['x',a[1]]}
if(a[1]=='('){const e=E3(4);if(!j(')'))throw 0;i++;return e}throw 0};
const U=()=>j('-')||j('+')?['u',t[i++][1],U()]:R();
const Q=()=>{let a=U();while(j('%')){i++;a=['p',a]}return a};
const OP=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']];
const E3=p=>{let a=p<0?Q():E3(p-1);while(p>=0&&OP[p].includes(t[i]?.[1])){const x=t[i++][1];a=['b',x,a,E3(p-1)]}return a};
const e=E3(4);if(i<t.length)throw 0;e.g=g;return e}
function H(x){const A=[],G=[];for(const l of x.trim().split('\n')){const[r,s]=l.split('\t'),[c,d]=Y(r),y={c,r:d,n:r,f:s[0]=='='};if(y.f){y.a=P(s.slice(1));G.push(y)}else y.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:isNaN(s)?s:+s;A[d*32+c]=y}
for(const f of G){const o=[];for(const q of f.a.g)for(const z of G)if(z.c>=q[0]&&z.c<=q[2]&&z.r>=q[1]&&z.r<=q[3])o.push(z);f.d=o}
for(const f of G){const q=[...f.d];while(q.length){const w=q.pop();if(w===f){f.z=1;break}if(w.m!==f){w.m=f;q.push(...w.d)}}}
const V=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.z)return CE;if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const NT=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(()=>{const m=NT.exec(v);if(!m)throw VE;return m[2]=='%'?+m[1]/100:+m[1]})();
const tt=v=>{if(typeof v=='string'||v===null)return v??'';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':+v.toPrecision(15)+''};
const tb=v=>{if(typeof v!='string')return v===null?false:typeof v=='number'?v!==0:v;if((v=v.toUpperCase())=='TRUE')return true;if(v=='FALSE')return false;throw VE};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return a.toLowerCase().localeCompare(b.toLowerCase());return+a<+b?-1:+a>+b?1:0};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=n=>{const q=rc(n);if(!q)return null;const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const ns=a=>{const o=[];for(const n of a)for(const v of cs(n)??[tn(ev(n))]){if(isE(v))throw v;typeof v=='number'&&o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const o=od(l[k],v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const ck=(a,l,h)=>a.length<l||a.length>h;
const it=x=>Math.trunc(tn(ev(x)));
const mm=(a,h)=>{const x=ns(a);return x.length?Math[h?'max':'min'](...x):0};
const F={
SUM:a=>ns(a).reduce((p,q)=>p+q,0),
AVERAGE:a=>{const x=ns(a);if(!x.length)throw DE;return x.reduce((p,q)=>p+q,0)/x.length},
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const vs=cs(x);if(vs){for(const v of vs)n+=typeof v=='number';continue}try{const v=ev(x);if(typeof v!='string')n+=v===null?0:1;else if(NT.test(v))n++}catch{}}return n},
IF:a=>{if(ck(a,2,3))throw VE;return tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))throw VE;const v=ev(a[0]);if(v===null)throw AE;const q=rc(a[1]);if(!q)throw VE;const c=it(a[2]);if(c<1)throw VE;if(c>q[3]-q[1]+1)throw RE;q[3]=q[1];const k=lk(v,cs(q),a.length===4?tb(ev(a[3]))?1:0:1);if(k<0)throw AE;return V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))throw VE;const q=rc(a[0]);if(!q)throw VE;let r=it(a[1]);let c=1;if(a.length===3)c=it(a[2]);else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)throw VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw RE;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))throw VE;const v=ev(a[0]);if(v===null)throw AE;const q=rc(a[1]);if(!q)throw VE;let t=a.length===3?Math.sign(it(a[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])throw AE;const k=lk(v,cs(q),t);if(k<0)throw AE;return k+1},
CONCAT:a=>a.flatMap(x=>cs(x)??[ev(x)]).map(tt).join(''),
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))throw VE;return tt(ev(a[0])).length},
DATE:a=>{if(ck(a,3,3))throw VE;const[y,m,d]=a.map(it);if(y<1900||y>9999)throw UE;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw UE;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function sd(a,l){if(ck(a,1,2))throw VE;const t=tt(ev(a[0]));const n=a.length===2?it(a[1]):1;if(n<0)throw VE;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){if(ck(a,1,1))throw VE;const n=it(a[0]);if(n<61||n>2958465)throw UE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){const k=n[0];if(k=='n')return n[1];if(k=='r'){const v=V(n[1],n[2]);if(isE(v))throw v;return v}if(k=='g')throw VE;if(k=='x')throw NE;if(k=='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return-x}if(k=='p')return tn(ev(n[1]))/100;if(k=='f'){const g=F[n[1]];if(g)return g(n[2]);throw NE}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){if(op==='&')return tt(a)+tt(b);if(/[=<>]/.test(op)){const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a),y=tn(b);if(op==='/'){if(y===0)throw DE;return x/y}const z={'+':x+y,'-':x-y,'*':x*y}[op];if(z!==undefined)return z;if(x===0&&y<=0)throw y===0?UE:DE;const p=x**y;if(p!=p)throw UE;return p}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?`"${v}"`:''+v;
return G.map(f=>`${f.n}\t${fm(V(f.c,f.r))}\n`).join('')}
for(const i of b(I)){const p=O+'/'+i;a(p,{recursive:true});d(p+'/values.txt',H(c(I+'/'+i+'/workbook.txt','utf8')))}
