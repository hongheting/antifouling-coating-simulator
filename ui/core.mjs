// Ordered forward inputs: h, rho, w_pct, a_pct, eta_pct, J, days.
// Use the original decimal strings. Never pass a rounded display value back.
const S = 10n ** 12n
const A = 100n * S
const C = 10000n * S ** 3n
const D = C * S * S
function dec(v) {
  const s = String(v).trim()
  if (!/^(?:\d{1,12}(?:\.\d{0,12})?|\.\d{1,12})$/.test(s))
    throw new RangeError('decimal')
  const [a,b=''] = s.split('.')
  return BigInt(a || '0') * S + BigInt(b.padEnd(12,'0'))
}
function nums(row,k,pos,pct) {
  if (!Array.isArray(row) || row.length !== k) throw new RangeError('fields')
  const v = Array.from(row,dec)
  if (pos.some(i=>v[i] <= 0n) || pct.some(i=>v[i] > A))
    throw new RangeError('domain')
  return v
}
const read = x => nums(x,7,[0,1,5,6],[2,3,4])
function div(x,y) {
  if (y===0n) return null
  const z=x<0n ? -x : x
  return Number((x<0n ? '-' : '') + String(z/y)+'.'+
    String((z%y)*(10n**96n)/y).padStart(96,'0'))
}
const usable = ([h,r,w,a,e]) => h*r*w*a*e
const demand = x => x[5]*x[6]*C
const state = (l,u) => u<0n ? 'deficit' : l>=0n ? 'covered' : 'conditional'
export function point(row) {
  const x=read(row), [h,r,w,a,e,j,t]=x
  const m=h*r*w*a*A, u=usable(x), b=demand(x), g=u-b
  return {M:div(m,D), U:div(u,D), demand:div(b,D), G:div(g,D), state:state(g,g),
    durationDays:div(u*S,D*j), maxJ:div(u*S,D*t), ratio:div(b,u),
    minH:div(h*b,S*u), requiredEtaPct:div(100n*b,m)}
}
export function bounds(low,high) {
  const l=read(low), u=read(high)
  if (l.some((x,i)=>x>u[i])) throw new RangeError('order')
  const g0=usable(l)-demand(u), g1=usable(u)-demand(l)
  return {minG:div(g0,D),maxG:div(g1,D),state:state(g0,g1)}
}
export function thicknessRange(low,high) {
  bounds(low,high)
  const minH = (s,d) => point([...s.slice(0,5),...d.slice(5)]).minH
  return {best:minH(high,low),worst:minH(low,high)}
}
// The two-percent stress preset accepts point inputs with up to 10 decimals.
function fmt(v) {
  return String(v/S)+'.'+String(v%S).padStart(12,'0')
}
export function stress2(row) {
  const v=read(row)
  if (v.some(x=>x%100n!==0n)) throw new RangeError('stress precision')
  return [98n,102n].map(k=>v.map((x,i)=>{
    const y=x*k/100n
    return fmt([2,3,4].includes(i) && y>A ? A : y)
  }))
}
export function sensitivity(row,low,high) {
  bounds(low,high)
  const v=read(row), l=read(low), u=read(high)
  if (v.some((x,i)=>x<l[i] || x>u[i])) throw new RangeError('nominal')
  return row.map((_,i)=>{
    const p=row.slice(), q=row.slice()
    p[i]=low[i]
    q[i]=high[i]
    const r=bounds(p,q)
    return {i,...r,span:r.maxG-r.minG}
  }).sort((a,b)=>b.span-a.span || a.i-b.i)
}
// Paired inputs: h0, ht, rho0, rhot, Cu0_pct, Cut_pct, days, Jref.
export function paired(row, shiftPermille = null) {
  const [h,b,r,s,c,d,t,j] = nums(row,8,[0,2,3,6,7],[4,5])
  const k = 1000n
  if (shiftPermille !== null &&
      (!Number.isInteger(shiftPermille) || Math.abs(shiftPermille) >= 1000))
    throw new RangeError('density shift')
  const rt = shiftPermille === null ? s*k : r*(k+BigInt(shiftPermille))
  const thin = r*c*(h-b)*k
  const full = r*c*h*k - rt*d*b
  const ref = j*t*S*k
  const edge = r*c*h*k - ref
  return {
    Jh:div(thin,t*S*S*k), Jp:div(full,t*S*S*k), loss:div(full,S**3n*k),
    thinMeets:thin>=ref, pairedMeets:full>=ref,
    different:(thin>=ref)!==(full>=ref),
    qtPct:div(rt*d,r*S*k), qstarPct:div(edge,r*b*S*k),
    cutoffMeets:b===0n ? null : rt*d*b<=edge,
    signedPct:full>0n ? div(100n*(full-thin),full) : null
  }
}
export function densityScan(row, paint) {
  const half = paint==='A' ? 36 : paint==='B' ? 50 : null
  if (half===null) throw new RangeError('select a density scenario')
  const endpoints=[-half,half].map(shift=>({shiftPermille:shift,...paired(row,shift)}))
  const range=key=>{
    const a=endpoints.map(x=>x[key])
    return a.every(Number.isFinite) ? [Math.min(...a),Math.max(...a)] : null
  }
  return {endpoints,Jp:range('Jp'),signedPct:range('signedPct')}
}
// Built-in literature examples (Honma et al. 2010, day 307), paired order:
// h0, ht, rho0, rhot, Cu0_pct, Cut_pct, days, Jref. Endpoint density in the
// example is the initial density carried over (sameRho assumption).
export const pairedExamples = {
  A:['137.7','114.3','2.948','2.948','54.3','52.6','307','7'],
  B:['150.5','136.1','2.688','2.688','37.4','23.8','307','7']
}
const pairedFields = ['h0','ht','rho0','rhot','c0','ct','days','Jref']
// Exact decimal canonical form: 23.80 and 23.8 are the same observation.
// Input must already pass dec(); this only strips insignificant zeros.
function canon(v) {
  const [a,b=''] = String(v).trim().split('.')
  const ip = a.replace(/^0+(?=\d)/,'') || '0'
  const fp = b.replace(/0+$/,'')
  return fp ? ip+'.'+fp : ip
}
const pairedDiffs = (row,paint) =>
  pairedExamples[paint].map((v,i)=>canon(row[i])!==canon(v))
const obsDiffCount = d => d.slice(0,7).filter(Boolean).length
// A file may only nominate a candidate source via parent_case / case. Only an
// exact built-in case id is recognised; anything else is user input and must
// not acquire a literature attribution. If both hints are recognised but
// disagree, the one whose observations are closer to the inputs wins.
export function pairedCandidate(parentCase, caseName, row) {
  nums(row,8,[0,2,3,6,7],[4,5])
  const hint = v => v==='Honma2010-A-307' ? 'A'
    : v==='Honma2010-B-307' ? 'B' : null
  const p = hint(parentCase), c = hint(caseName)
  if (!p || !c || p===c) return p || c
  return obsDiffCount(pairedDiffs(row,p)) <= obsDiffCount(pairedDiffs(row,c)) ? p : c
}
// Single attribution judgement shared by form editing, example loading and
// JSON import. Stored case/modified/source/result in a file are never trusted:
// attribution is recomputed from the normalised inputs against the built-in
// example. Observation fields are h0..days; Jref and the endpoint-density
// assumption are analysis conditions — changing only those keeps the original
// observation provenance and is flagged as customised analysis instead.
export function pairedAttribution(row, candidate, sameRho = true) {
  nums(row,8,[0,2,3,6,7],[4,5])
  if (candidate!=='A' && candidate!=='B')
    return {case:'custom',parentCase:null,paint:null,modified:false,
      analysisCustomized:false,changedFields:[],customizedFields:[]}
  const other = candidate==='A' ? 'B' : 'A'
  // Inputs that exactly match the other paint's observations are that case,
  // whatever the candidate hint said; otherwise the candidate is the parent.
  const paint = obsDiffCount(pairedDiffs(row,other))===0 ? other : candidate
  const d = pairedDiffs(row,paint)
  const changedFields = pairedFields.filter((_,i)=>i<7 && d[i])
  const customizedFields = []
  if (d[7]) customizedFields.push('Jref')
  if (sameRho!==true) customizedFields.push('density_assumption')
  const modified = changedFields.length>0
  const parentCase = 'Honma2010-'+paint+'-307'
  return {case:modified ? 'custom' : parentCase, parentCase, paint, modified,
    analysisCustomized:customizedFields.length>0, changedFields, customizedFields}
}
