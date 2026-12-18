import { build } from 'esbuild'
import assert from 'node:assert/strict'

const output=await build({
  entryPoints:['src/utils/recommendationEngine.js'],
  bundle:true,
  write:false,
  platform:'node',
  format:'esm'
})

const code=output.outputFiles[0].text

const module=await import(
  'data:text/javascript;base64,'+
  Buffer.from(code).toString('base64')
)

const {recommendPerfume}=module

let count=0
const results={}
const unique=new Set()

for(let a=0;a<5;a++){
  for(let b=0;b<5;b++){
    for(let c=0;c<5;c++){
      for(let d=0;d<5;d++){
        for(let e=0;e<3;e++){

          const answers=[a,b,c,d,e]

          const result=recommendPerfume(answers)

          const total=result.blend.reduce(
            (sum,item)=>sum+item.percentage,0
          )

          assert.equal(total,100)

          assert.ok(result.name)
          assert.ok(result.blend.length>0)
          assert.ok(result.blend.length<=6)

          assert.ok(result.blend.every(item =>
            Number.isFinite(item.percentage) &&
            item.percentage>=0 &&
            item.percentage<=100
          ))

          assert.equal(
            result.analysis.profile.reduce(
              (sum,item)=>sum+item.value,0
            ),100
          )

          assert.equal(
            result.analysis.notes.reduce(
              (sum,item)=>sum+item.value,0
            ),100
          )

          assert.deepEqual(
            recommendPerfume(answers),
            result
          )

          const signature=result.blend
            .map(item=>`${item.id}:${item.percentage}`)
            .sort().join('|')

          unique.add(signature)

          results[result.name]=(results[result.name]||0)+1

          count++
        }
      }
    }
  }
}

console.log('-----------------------------------')
console.log('GANDHA RECOMMENDATION ENGINE TEST')
console.log('-----------------------------------')
console.log('Combinations tested:',count)
console.log('Unique compositions:',unique.size)
console.log('All compositions total 100%.')
console.log('All percentages are valid.')
console.log('All fragrance profiles are valid.')
console.log('All note distributions are valid.')
console.log('Deterministic output verified.')
console.log('-----------------------------------')
console.table(results)
console.log('ALL RECOMMENDATION TESTS PASSED!')
