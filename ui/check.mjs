import assert from 'node:assert/strict'
import {point,bounds,paired,densityScan,stress2,sensitivity,thicknessRange,pairedExamples,pairedCandidate,pairedAttribution} from './core.mjs'
const near=(x,y,eps=1e-8)=>assert.ok(Number.isFinite(x) && Math.abs(x-y)<=eps, [x,y].join(' vs '))
const d=[150,1.85,40,88.8,75,7,1095.75]
const film=(h,e=75)=>[h,...d.slice(1,4),e,...d.slice(5)]
const lo=film(150,70), hi=film(150,80)
for (const [h,l,u,k] of [[145,-1000.482,-47.658,'deficit'],[150,-770.49,215.19,'conditional'],
                        [160,-310.506,740.886,'conditional'],[170,149.478,1266.582,'covered']]) {
  const r=bounds(film(h,70),film(h,80))
  near(r.minG,l); near(r.maxG,u); assert.equal(r.state,k)
}
near(thicknessRange(lo,hi).best,145.9065695763)
near(thicknessRange(lo,hi).worst,166.7503652301)
near(point(d).requiredEtaPct,77.8168371074)
near(point(film(160)).requiredEtaPct,72.9532847882)
near(sensitivity(d,lo,hi)[0].span,985.68)
const b=[150,1.50,50,97.4,100,10,1095.75]
const below=['149.999999999999',...b.slice(1)]
assert.equal(bounds(b,b).state,'covered')
assert.equal(bounds(below,b).state,'conditional')
assert.equal(point(below).state,'deficit')
const zero=[150,1.85,0,88.8,75,7,1095.75]
assert.equal(point(zero).durationDays,0)
assert.equal(point(zero).minH,null)
assert.equal(point(zero).ratio,null)
assert.equal(point(zero).requiredEtaPct,null)
for(const [i,v] of [[0,-1],[1,0],[2,''],[3,101],[3,' '],[4,Infinity],[5,0],[6,-1]])
  assert.throws(()=>point(d.map((a,k)=>k===i?v:a)))
assert.throws(()=>bounds(hi,lo))
assert.throws(()=>sensitivity(film(150,85),lo,hi))
assert.equal(paired([10,0,2,2,15,0,10,7]).qstarPct,null)
assert.equal(paired([10,11,2,2,15,15,10,7]).signedPct,null)
assert.equal(paired([10,5,1,1,20,10,10,15]).different,true)
assert.equal(paired([10,5,1,1,20,10,10,10]).different,false)
// id,h,rho,w%,a%,eta%,J, M_ui,U_ui,duration_ui,unit,maxJ_ui,state_ui,factor_ui, minG_2%,maxG_2%,state_2%
const cases = [
  ["C1",75.0,1.85,40.0,88.8,75.0,5.0,"4928.4","3696.3","739","d","3.3733","deficit","1.48",-2358.92905878816,-1180.77762713184,"deficit"],
  ["C2",75.0,1.85,40.0,88.8,75.0,10.0,"4928.4","3696.3","370","d","3.3733","deficit","2.96",-8059.02055878816,-6442.56912713184,"deficit"],
  ["C3",75.0,1.85,40.0,88.8,75.0,20.0,"4928.4","3696.3","185","d","3.3733","deficit","5.93",-19459.20355878816,-16966.15212713184,"deficit"],
  ["C4",150.0,1.85,40.0,88.8,75.0,5.0,"9856.8","7392.6","1479","d","6.7466","covered","1.35",982.23338242368,2900.23624573632,"covered"],
  ["C5",150.0,1.85,40.0,88.8,75.0,10.0,"9856.8","7392.6","739","d","6.7466","deficit","1.48",-4717.85811757632,-2361.55525426368,"deficit"],
  ["C6",150.0,1.85,40.0,88.8,75.0,20.0,"9856.8","7392.6","370","d","6.7466","deficit","2.96",-16118.04111757632,-12885.13825426368,"deficit"],
  ["C7",300.0,1.85,40.0,88.8,75.0,5.0,"19713.6","14785.2","2957","d","13.4932","covered","2.70",7664.55826484736,11062.26399147264,"covered"],
  ["C8",300.0,1.85,40.0,88.8,75.0,10.0,"19713.6","14785.2","1479","d","13.4932","covered","1.35",1964.46676484736,5800.47249147264,"covered"],
  ["C9",300.0,1.85,40.0,88.8,75.0,20.0,"19713.6","14785.2","739","d","13.4932","deficit","1.48",-9435.71623515264,-4723.11050852736,"deficit"],
  ["C10",600.0,1.85,40.0,88.8,75.0,10.0,"39427.2","29570.4","2957","d","26.9864","covered","2.70",15329.11652969472,22124.52798294528,"covered"],
  ["A1",30.0,1.35,3.0,20.0,65.0,0.5,"24.30","15.80","31.59","d","0.0144","deficit","34.69",-555.731721014544,-508.740193713456,"deficit"],
  ["A2",30.0,1.35,3.0,20.0,65.0,1.5,"24.30","15.80","10.53","d","0.0144","deficit","104.06",-1695.750021014544,-1561.098493713456,"deficit"],
  ["A3",30.0,1.35,3.0,20.0,65.0,3.0,"24.30","15.80","5.27","d","0.0144","deficit","208.12",-3405.777471014544,-3139.635943713456,"deficit"],
  ["A4",60.0,1.35,3.0,20.0,65.0,0.5,"48.60","31.59","63.18","d","0.0288","deficit","17.34",-541.454292029088,-491.301237426912,"deficit"],
  ["A5",60.0,1.35,3.0,20.0,65.0,1.5,"48.60","31.59","21.06","d","0.0288","deficit","52.03",-1681.472592029088,-1543.659537426912,"deficit"],
  ["A6",60.0,1.35,3.0,20.0,65.0,3.0,"48.60","31.59","10.53","d","0.0288","deficit","104.06",-3391.500042029088,-3122.196987426912,"deficit"],
  ["A7",120.0,1.35,3.0,20.0,65.0,0.5,"97.20","63.18","126","d","0.0577","deficit","8.67",-512.899434058176,-456.423324853824,"deficit"],
  ["A8",120.0,1.35,3.0,20.0,65.0,1.5,"97.20","63.18","42.12","d","0.0577","deficit","26.01",-1652.917734058176,-1508.781624853824,"deficit"],
  ["A9",120.0,1.35,3.0,20.0,65.0,3.0,"97.20","63.18","21.06","d","0.0577","deficit","52.03",-3362.945184058176,-3087.319074853824,"deficit"],
  ["A10",40.0,1.35,2.0,1.0,65.0,1.5,"1.08","0.702","11.2","h","0.0006","deficit","2341.35",-1709.3928976006464,-1577.7623852761535,"deficit"],
  ["A11",60.0,1.35,3.0,100.0,65.0,1.5,"243.0","158.0","105","d","0.1441","deficit","10.41",-1567.25316014544,-1407.567290328,"deficit"],
  ["B1",145.0,1.5,50.0,97.4,100.0,10.0,"10592.3","10592.3","1059","d","9.6667","deficit","1.03",-1825.6279400952,941.80904676,"conditional"],
  ["B2",150.0,1.5,50.0,97.4,100.0,10.0,"10957.5","10957.5","1096","d","10.0000","covered","1.00",-1495.470869064,1337.1673932,"conditional"],
  ["B3",155.0,1.5,50.0,97.4,100.0,10.0,"11322.8","11322.8","1132","d","10.3333","covered","1.03",-1165.3137980328,1732.52573964,"conditional"],
  ["D1",150.0,1.85,40.0,88.8,75.0,7.0,"9856.8","7392.6","1056","d","6.7466","deficit","1.04",-1297.80321757632,795.51964573632,"conditional"],
  ["D2",160.0,1.85,40.0,88.8,75.0,7.0,"10513.9","7885.4","1126","d","7.1964","covered","1.03",-852.314892081408,1339.654828785408,"conditional"]
]
const pointStates=[], rangeStates=[], conditional=[]
for(const [id,h,r,w,a,e,j,m,u,t,unit,f,state,factor,g0,g1,s] of cases){
  const row=[h,r,w,a,e,j,1095.75], p=point(row)
  for(const [v,str] of [[p.M,m],[p.U,u],[p.durationDays*(unit==='h'?24:1),t],
    [p.maxJ,f],[Math.max(p.ratio,1/p.ratio),factor]]){
    near(v,Number(str),0.5*10**(-(str.split('.')[1]||'').length)+1e-10)
  }
  assert.equal(p.state,state)
  assert.equal(bounds(row,row).state,state)
  const [l,q]=stress2(row), result=bounds(l,q)
  const corners=Array.from({length:128},(_,n)=>{
    const [H,R,W,P,E,J,T]=l.map((x,i)=>Number((n>>i)&1?q[i]:x))
    return (H/10000)*R*1e6*(W/100)*(P/100)*(E/100)-J*T
  })
  near(result.minG,Math.min(...corners)); near(result.maxG,Math.max(...corners))
  near(result.minG,g0); near(result.maxG,g1); assert.equal(result.state,s)
  if (s==='conditional') conditional.push(id)
  pointStates.push(state); rangeStates.push(s)
}
const counts=arr=>['deficit','conditional','covered'].map(k=>arr.filter(v=>v===k).length)
assert.deepEqual(counts(pointStates),[19,0,7])
assert.deepEqual(counts(rangeStates),[17,5,4])
assert.deepEqual(conditional,['B1','B2','B3','D1','D2'])
// Honma et al. (2010), Tables 3–4. Paint, day, rho, h0, ht, Cu0_pct, Cut_pct,
// published cumulative loss, computed Jh, computed Jp.
const panels = [
  ["A",14.0,2.948,137.4,136.3,54.3,54.0,297.0,12.577431428571428,21.187697142857143],
  ["A",30.0,2.948,135.8,133.3,54.3,53.7,636.0,13.3397,21.199068],
  ["A",65.0,2.948,133.5,128.8,54.3,53.7,980.0,11.574755076923077,15.079700307692308],
  ["A",125.0,2.948,135.4,123.9,54.3,53.7,2060.0,14.7270288,16.48026336],
  ["A",184.0,2.948,134.3,121.9,54.3,53.3,2344.0,10.787757391304348,12.740807391304347],
  ["A",307.0,2.948,137.7,114.3,54.3,52.6,4319.0,12.20126306188925,14.067145407166123],
  ["B",14.0,2.688,156.0,152.2,37.4,36.5,750.0,27.28704,53.5872],
  ["B",30.0,2.688,155.5,147.1,37.4,35.5,1596.0,28.148736,53.19104],
  ["B",65.0,2.688,153.7,143.0,37.4,33.9,2421.0,16.548982153846154,37.246582153846155],
  ["B",125.0,2.688,155.4,145.6,37.4,31.0,3490.0,7.88164608,27.91993344],
  ["B",184.0,2.688,158.9,146.8,37.4,28.7,4649.0,6.611019130434783,25.268660869565217],
  ["B",307.0,2.688,150.5,136.1,37.4,23.8,6423.0,4.71546996742671,20.92192104234528]
]
const refs=[5,7,10,15,20], changes=refs.map(()=>[])
for(const [id,t,r,h,b,c,d,L,jh,jp] of panels){
  refs.forEach((j,i)=>{
    const x=paired([h,b,r,r,c,d,t,j])
    near(x.loss,L,0.5); near(x.Jh,jh); near(x.Jp,jp)
    assert.equal(x.pairedMeets,x.cutoffMeets)
    if (x.different) changes[i].push(id+t)
  })
}
assert.equal(panels.length,12)
assert.deepEqual(changes.map(x=>x.length),[1,2,3,7,6])
assert.deepEqual(changes[1],['B184','B307'])
for (const [h,b,r,rt,c,d,pct] of [
  [137.7,114.3,2.948,2.841872,54.3,52.6,24.429414782415808],
  [137.7,114.3,2.948,2.948,54.3,52.6,13.264115008908275],
  [137.7,114.3,2.948,3.054128,54.3,52.6,-1.7724173248689747],
  [150.5,136.1,2.688,2.5536,37.4,23.8,78.89224249935037],
  [150.5,136.1,2.688,2.688,37.4,23.8,77.46158224245873],
  [150.5,136.1,2.688,2.8224,37.4,23.8,75.82288431158563]
]) {
  const x=paired([h,b,r,rt,c,d,307,7])
  near(x.signedPct,pct); assert.equal(x.pairedMeets,x.cutoffMeets)
}
// 3C attribution: recomputed from normalised inputs, never from stored labels.
const B307 = pairedExamples.B, A307 = pairedExamples.A
const modB = B307.map((v,i)=>i===5?'22.5':v)
near(paired(B307).Jp,20.92192104234528)
near(paired(modB).Jp,22.471067,1e-6)
assert.deepEqual(pairedAttribution(B307,'B'),
  {case:'Honma2010-B-307',parentCase:'Honma2010-B-307',paint:'B',modified:false,
   analysisCustomized:false,changedFields:[],customizedFields:[]})
assert.deepEqual(pairedAttribution(modB,'B'),
  {case:'custom',parentCase:'Honma2010-B-307',paint:'B',modified:true,
   analysisCustomized:false,changedFields:['ct'],customizedFields:[]})
// 23.80 is the same observation as 23.8; 7.0 the same Jref as 7.
assert.equal(pairedAttribution(B307.map((v,i)=>i===5?'23.80':i===7?'7.0':v),'B').modified,false)
assert.equal(pairedAttribution(B307.map((v,i)=>i===5?'23.80':v),'B').analysisCustomized,false)
// Only Jref changed: provenance kept, analysis flagged customised.
const jrefOnly = pairedAttribution(B307.map((v,i)=>i===7?'10':v),'B')
assert.equal(jrefOnly.case,'Honma2010-B-307'); assert.equal(jrefOnly.modified,false)
assert.equal(jrefOnly.analysisCustomized,true); assert.deepEqual(jrefOnly.customizedFields,['Jref'])
// Density assumption dropped: analysis customised, observations untouched.
const rhoOnly = pairedAttribution(B307,'B',false)
assert.equal(rhoOnly.modified,false); assert.deepEqual(rhoOnly.customizedFields,['density_assumption'])
// Unknown / unrecognised source: user input, no literature attribution,
// even when the numbers happen to equal a built-in example.
for (const cand of [null,undefined,'C','Honma2010-B-307 '])
  assert.deepEqual(pairedAttribution(B307,cand),
    {case:'custom',parentCase:null,paint:null,modified:false,
     analysisCustomized:false,changedFields:[],customizedFields:[]})
assert.equal(pairedCandidate('Honma2010-B-307','custom',modB),'B')
assert.equal(pairedCandidate(null,'Honma2010-B-307',B307),'B')
assert.equal(pairedCandidate('custom','custom',B307),null)
assert.equal(pairedCandidate('xHonma2010-B-307','Honma et al. 2010',B307),null)
assert.equal(pairedCandidate('Honma2010-A-307','Honma2010-B-307',B307),'B')
assert.equal(pairedCandidate('Honma2010-A-307','Honma2010-B-307',modB),'B')
// Exact other-paint observations win over a stale candidate hint.
assert.equal(pairedAttribution(A307,'B').case,'Honma2010-A-307')
assert.equal(pairedAttribution(A307,'B').modified,false)
// Every observation field, changed alone, marks the case modified.
for (let i=0;i<7;i++) {
  const row = B307.map((v,k)=>k===i ? String(Number(v)+1) : v)
  const a = pairedAttribution(row,'B')
  assert.equal(a.modified,true); assert.equal(a.case,'custom')
  assert.equal(a.parentCase,'Honma2010-B-307'); assert.equal(a.changedFields.length,1)
}

// Review acceptance: nominal vs density-scenario decisions (Honma day 307)
for (const [paint,jref,jh,jpLo,jpHi,thin,pairedM,cls] of [
  ['B',7,4.7155,19.5039,22.3400,false,true,'always-different'],
  ['B',20,4.7155,19.5039,22.3400,false,true,'crosses-reference'],
  ['A',15,12.2013,11.9888,16.1455,false,false,'crosses-reference'],
  ['A',7,12.2013,11.9888,16.1455,true,true,'always-agree']]) {
  const row=[...pairedExamples[paint].slice(0,7),String(jref)]
  const r=paired(row), scan=densityScan(row,paint)
  near(r.Jh,jh,5e-5); near(scan.Jp[0],jpLo,5e-5); near(scan.Jp[1],jpHi,5e-5)
  assert.equal(r.thinMeets,thin); assert.equal(r.pairedMeets,pairedM)
  const got=scan.endpoints[0].pairedMeets!==scan.endpoints[1].pairedMeets?'crosses-reference'
    :scan.endpoints[0].different?'always-different':'always-agree'
  assert.equal(got,cls)
}
near(paired([...pairedExamples.B.slice(0,7),'20']).Jp,20.9219,5e-5)
// D2 example: nominal margin and the three named scenarios (v0.8.7)
const d2=[160,1.85,40,88.8,75,7,1095.75]
near(point(d2).G,215.19,5e-3)
assert.equal(bounds(d2,d2).minG,point(d2).G)
assert.equal(bounds(d2,d2).maxG,point(d2).G)
// default: eta only, 70-80%, everything else fixed
const etaOnly=bounds([160,1.85,40,88.8,70,7,1095.75],[160,1.85,40,88.8,80,7,1095.75])
near(etaOnly.minG,-310.51,5e-3); near(etaOnly.maxG,740.89,5e-3)
// h and rho only, each +-2% (156.8-163.2 um, 1.813-1.887 g/cm3)
const hr=bounds([156.8,1.813,40,88.8,75,7,1095.75],[163.2,1.887,40,88.8,75,7,1095.75])
near(hr.minG,-97.07,5e-3); near(hr.maxG,533.76,5e-3)
const [dl,dh]=stress2(d2), dall=bounds(dl,dh)
near(dall.minG,-852.31,5e-3); near(dall.maxG,1339.65,5e-3)
// h/rho preset bounds are exactly the first two stress2 endpoints
near(Number(dl[0]),156.8); near(Number(dh[0]),163.2)
near(Number(dl[1]),1.813); near(Number(dh[1]),1.887)
// CA regression (interface test only, a=20% assumed): deficit 1612.04 ug CA/cm2
const ca=point([60,1.35,3.0,20.0,65,1.5,1095.75])
near(ca.G,-1612.04,5e-3); near(ca.demand,1643.625); near(ca.U,31.59)
console.log('PASS | 26 point cases | 3328 corners | 60 comparisons | 6 density cases | boundary checks | 3C attribution + nominal/scenario cases + D2 three scenarios + CA gap')
