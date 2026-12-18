import fs from 'node:fs'
const geo=JSON.parse(fs.readFileSync('public/maps/india.geojson'))
// Douglas–Peucker at less than one fifth of a pixel at the atlas display scale.
function simplify(points) {
  const keep=new Set([0,points.length-1])
  const stack=[[0,points.length-1]]
  while(stack.length){
    const [i,j]=stack.pop(),[x,y]=points[i],dx=points[j][0]-x,dy=points[j][1]-y
    let best=.006**2,k
    for(let m=i+1;m<j;m++){
      const a=points[m][0]-x,b=points[m][1]-y
      const t=Math.min(1,Math.max(0,(a*dx+b*dy)/(dx*dx+dy*dy||1)))
      const dist=(a-t*dx)**2+(b-t*dy)**2
      if(dist>best){k=m;best=dist}
    }
    if(k!==undefined){keep.add(k);stack.push([i,k],[k,j])}
  }
  const reduced=keep.size<4?points:points.filter((p,i)=>keep.has(i))
  return reduced.map(p=>p.slice(0,2).map(v=>+v.toFixed(6)))
}
for(const {geometry:g} of geo.features){
  if(g.type==='Polygon') g.coordinates=g.coordinates.map(simplify)
  if(g.type==='MultiPolygon') g.coordinates=g.coordinates.map(poly=>poly.map(simplify))
}
fs.writeFileSync('public/maps/atlas.json',JSON.stringify(geo))
