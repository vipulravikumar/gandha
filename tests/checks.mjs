import assert from 'node:assert/strict'
import fs from 'node:fs'
import {build} from 'esbuild'
import {tick} from '../src/utils/still.js'
import {ingredients} from '../src/data/ingredients.js'
import {destinations} from '../src/data/atlas.js'
import {geoMercator,geoPath} from 'd3-geo'
const {outputFiles}=await build({entryPoints:['src/utils/perfumeEngine.js'],bundle:true,write:false,format:'esm'})
const {presets,normalizeBlend,analyzeBlend}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
assert.equal(new Set(ingredients.map(i=>i.id)).size,20)
assert.equal(destinations.length,8)
assert.equal(presets.length,5)
for(const p of presets) assert.equal(normalizeBlend(p.blend).reduce((n,i)=>n+i.percentage,0),100)
assert.deepEqual(normalizeBlend({1:0}),[])
for(let i=1;i<=500;i++){
  const w=Object.fromEntries(ingredients.map(x=>[x.id,((x.id+3)*i+5)%101]))
  const b=normalizeBlend(w),a=analyzeBlend(b)
  assert.equal(b.reduce((n,x)=>n+x.percentage,0),100)
  for(const list of [a.notes,a.profile])assert.equal(list.reduce((n,x)=>n+x.value,0),100)
}
const run=(h,c,n=600)=>Array.from({length:n}).reduce(s=>tick(s,h,c),{temperature:28,progress:0,elapsed:0})
assert.equal(run(30,95).progress,0)
assert.equal(run(90,0).progress,0)
assert.equal(run(90,95).progress,100)
assert.equal(run(75,80).progress,100)
assert.equal(run(90,95,70).progress,0)
assert.ok(run(90,95,130).progress>run(90,30,130).progress)
const geo=JSON.parse(fs.readFileSync('public/maps/atlas.json'))
const src=fs.readFileSync('src/sections/Atlas.jsx','utf8')
const normalize=(await import('data:text/javascript;base64,'+Buffer.from(src.slice(src.indexOf('function signedArea'),src.indexOf('export default function Atlas'))+'export {normalizeGeometry}').toString('base64'))).normalizeGeometry
const projection=geoMercator().fitExtent([[30,25],[570,610]],normalize(geo))
const path=geoPath(projection)(normalize(geo))
assert.ok(path.length>1000&&!path.includes('NaN'))
const pts=destinations.map(d=>projection(d.coordinates))
assert.ok(Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1]))>320)
console.log('Projected markers',pts.map(p=>p.map(Math.round)))
for(const [x,y] of pts)assert.ok(x>0&&x<600&&y>0&&y<640)
console.log('PASS • map, 20 ingredients, five presets, 500 blend variants, still controls and completion')
