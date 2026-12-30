// MarineCoatSim companion, revision 1. Exact rational arithmetic, no dependencies.
// Inputs: decimal strings or integer fractions. Paths report times in original units.
function gcd(a,b){a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a||1n}
function rat(a,b=1n){if(!b)throw Error("Zero denominator");if(b<0n){a=-a;b=-b}
 const q=gcd(a,b);return [a/q,b/q]}
function read(v,extended=false){
 const s=String(v).trim()
 if(!/^-?(?:\d+(?:\.\d+)?|\d+\/\d+)$/.test(s)||(!extended&&s.length>48))throw Error("Use integers, decimals or integer fractions (e.g. 1/24).")
 if(s.includes('/')){const [a,b]=s.split('/');return rat(BigInt(a),BigInt(b))}
 const [w,d='']=s.split('.');return rat(BigInt(w+d),10n**BigInt(d.length))
}
const add=([a,b],[c,d])=>rat(a*d+c*b,b*d), sub=([a,b],[c,d])=>rat(a*d-c*b,b*d)
const mul=([a,b],[c,d])=>rat(a*c,b*d), div=([a,b],[c,d])=>rat(a*d,b*c)
const cmp=([a,b],[c,d])=>a*d-c*b, key=([a,b])=>b===1n?String(a):a+'/'+b
function calculate(input,target,keep=-1){
 const {kind,budget:k}=input
 const [t,l,h]=[input.t,input.lower,input.upper].map(xs=>xs.map(x=>read(x)))
 const n=t.length-1,J=read(target)
 if(!['interval','point'].includes(kind)||l.length!==h.length||l.length!==n+Number(kind==='point'))throw Error("Check lengths: one rate per interval or one rate per time.")
 if(!Number.isInteger(k)||k<0||k>=n||n>256||k>32)throw Error("Use 1–256 segments and a budget of 0–32 smaller than the number of segments.")
 if(t.some((x,i)=>i>0&&cmp(x,t[i-1])<=0n)||l.some((x,i)=>cmp(x,h[i])>0n))throw Error("Times must increase strictly. Lower bounds cannot exceed upper bounds.")
 const prefix=v=>{const a=[rat(0n)];for(let i=1;i<=n;i++)a.push(add(a[i-1],mul(sub(t[i],t[i-1]),v[i-1])));return a}
 const L=prefix(l),H=prefix(h)
 const build=()=>Array.from({length:n+1},()=>Array(k+1))
 const B=build(),A=build(),pB=build(),pA=build()
 A[0].fill(rat(0n))
 let edges=0
 for(let j=1;j<=n;j++){
   for(let q=0;q<=Math.min(j-1,k);q++){
    const i=j-q-1, dt=sub(t[j],t[i])
    if(i<keep&&keep<j)continue
    const hi=kind==='interval'?div(sub(H[j],H[i]),dt):mul(add(h[i],h[j]),rat(1n,2n))
    const lo=kind==='interval'?sub(L[j],L[i]):mul(mul(add(l[i],l[j]),dt),rat(1n,2n))
    for(let b=q;b<=k;b++){
     const prev=B[i][b-q], bottleneck=(!prev||cmp(hi,prev)<0n)?hi:prev
     const amount=add(A[i][b-q],lo)
     if(!B[j][b]||cmp(bottleneck,B[j][b])>0n){B[j][b]=bottleneck;pB[j][b]=i}
     if(!A[j][b]||cmp(amount,A[j][b])<0n){A[j][b]=amount;pA[j][b]=i}
     edges++
    }
   }
 }
 function missing(path,b){
  const indices=[]
  for(let j=n;j>0;){const i=path[j][b];for(let f=j-1;f>i;--f)indices.push(f); b-=j-i-1;j=i}
  return indices.reverse().map(i=>key(t[i]))
 }
 const ranges=B[n].map((x,b)=>{
  const y=div(A[n][b],sub(t[n],t[0]))
  return {budget:b,lowerOpen:key(x),upperClosed:key(y),nonempty:cmp(x,y)<0n,
     persistent:cmp(x,J)<0n&&cmp(J,y)<=0n,lowerOmissions:missing(pB,b),upperOmissions:missing(pA,b)}
 })
 return {version:'schedule-1',input,target:key(J),ranges,transitions:edges}
}

export function assess(input,target){
 const result=calculate(input,target),r=result.ranges.at(-1)
 let status="already",dates=[]
 if(!r.persistent){
  const bad=[],J=read(target)
  if(cmp(read(r.lowerOpen,true),J)>=0n)bad.push(r.lowerOmissions)
  if(cmp(read(r.upperClosed,true),J)<0n)bad.push(r.upperOmissions)
  const keys=input.t.map(d=>key(read(d)))
  for(const time of bad[0]){
   if(bad.every(list=>list.includes(time))&&calculate(input,target,keys.indexOf(time)).ranges.at(-1).persistent)dates.push(time)
  }
  status=dates.length?"restored":"none"
 }
 return {...result,protection:{status,dates}}
}
