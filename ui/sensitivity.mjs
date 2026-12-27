import assert from 'node:assert/strict'
import {paired,densityScan} from './core.mjs'
const a=['137.7','114.3','2.948','2.948','54.3','52.6','307','7']
const b=['150.5','136.1','2.688','2.688','37.4','23.8','307','7']
for(const [row,paint,j,p] of [[a,'A',[11.9888,16.1455],[-1.8,24.4]],
                               [b,'B',[19.5039,22.3400],[75.8,78.9]]]){
  const z=densityScan(row,paint)
  assert.deepEqual(z.Jp.map(v=>+v.toFixed(4)),j)
  assert.deepEqual(z.signedPct.map(v=>+v.toFixed(1)),p)
  for(const e of z.endpoints) assert.equal(e.cutoffMeets,e.pairedMeets)
}
const m=b.slice(); m[3]='2.8224'
assert.equal(paired(m).Jp,paired(b,50).Jp)
assert.equal(paired(b).Jp,20.92192104234528)
console.log('PASS: A/B range, q* threshold and manual terminal density')
