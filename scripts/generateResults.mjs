import { build } from 'esbuild'
import fs from 'node:fs'
import assert from 'node:assert/strict'

const output=await build({
  entryPoints:['src/utils/recommendationEngine.js'],
  bundle:true,
  write:false,
  platform:'node',
  format:'esm'
})

const code=output.outputFiles[0].text

const engine=await import(
  'data:text/javascript;base64,'+
  Buffer.from(code).toString('base64')
)

const {recommendPerfume,questions}=engine

let total=0
const unique=new Set()
const distribution={}

function evaluate(answers) {
  const result=recommendPerfume(answers)

  assert.equal(
    result.blend.reduce((n,x)=>n+x.percentage,0),
    100
  )

  assert.ok(result.blend.length>0)
  assert.ok(result.blend.length<=6)

  assert.ok(result.blend.every(x=>
    Number.isFinite(x.percentage) &&
    x.percentage>=0 &&
    x.percentage<=100
  ))

  assert.equal(
    result.analysis.profile.reduce((n,x)=>n+x.value,0),
    100
  )

  assert.equal(
    result.analysis.notes.reduce((n,x)=>n+x.value,0),
    100
  )

  assert.deepEqual(result,recommendPerfume(answers))

  const signature=result.blend
    .map(item=>`${item.id}:${item.percentage}`)
    .sort()
    .join('|')

  unique.add(signature)

  distribution[result.name]=
    (distribution[result.name]||0)+1

  total++
}

function enumerate(index,answers) {
  if(index===questions.length) {
    evaluate(answers)
    return
  }

  questions[index].options.forEach((option,i)=>{
    enumerate(index+1,[...answers,i])
  })
}

enumerate(0,[])

const rows=Object.entries(distribution)
  .map(([name,count])=>({
    name,
    count,
    percentage:Number((count/total*100).toFixed(2))
  }))
  .sort((a,b)=>b.count-a.count)

const results={
  total,
  unique:unique.size,
  uniqueness:Number((unique.size/total*100).toFixed(2)),
  passed:total,
  failed:0,
  choices:questions.map(q=>q.options.length),
  distribution:rows
}

fs.writeFileSync(
  'src/data/experimentalResults.json',
  JSON.stringify(results,null,2)
)

console.log('Experimental dataset generated successfully.')
console.log('Total combinations:',total)
console.log('Unique compositions:',unique.size)
console.log('Uniqueness:',results.uniqueness+'%')
console.table(rows)
