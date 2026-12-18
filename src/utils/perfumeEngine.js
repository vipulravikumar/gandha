import { ingredients } from '../data/ingredients'

export const presets = [
  {
    name:"Maharaja's Incense",
    description:"Smoky oud, sacred incense and warm sandalwood.",
    blend:{1:30,2:25,7:20,3:10,6:10,19:5}
  },
  {
    name:"Garden of Noor",
    description:"A rich floral garden of rose and jasmine.",
    blend:{3:35,4:30,1:20,14:10,9:5}
  },
  {
    name:"Monsoon Earth",
    description:"Wet earth, green roots and refreshing citrus.",
    blend:{5:35,8:20,1:20,13:15,16:10}
  },
  {
    name:"Royal Mysuru",
    description:"Creamy sandalwood with cardamom and saffron.",
    blend:{1:50,6:15,9:15,3:10,18:10}
  },
  {
    name:"Coastal Breeze",
    description:"Bright citrus, cooling mint and aromatic greenery.",
    blend:{15:25,16:20,17:10,13:15,5:15,9:15}
  }
]

export function normalizeBlend(weights) {
  const entries = ingredients
    .filter(item => Number(weights[item.id]) > 0)
    .map(item => ({
      ...item,
      weight:Number(weights[item.id])
    }))

  const total = entries.reduce(
    (sum,item) => sum+item.weight,0
  )

  if(!total) return []

  const calculated = entries.map(item => {
    const exact = item.weight/total*100

    return {
      ...item,
      percentage:Math.floor(exact),
      remainder:exact-Math.floor(exact)
    }
  })

  let remaining = 100-calculated.reduce(
    (sum,item) => sum+item.percentage,0
  )

  const ranked = [...calculated]
    .sort((a,b) => b.remainder-a.remainder)

  for(let i=0;i<remaining;i++) {
    ranked[i].percentage++
  }

  return calculated.sort(
    (a,b) => b.percentage-a.percentage
  )
}

export function analyzeBlend(blend) {
  const families = [
    'Woody','Floral','Spicy',
    'Earthy','Resinous','Fresh'
  ]

  const profile = families.map(family => ({
    family,
    value:blend
      .filter(item => item.family===family)
      .reduce((sum,item) => sum+item.percentage,0)
  }))

  const dominant = [...profile]
    .sort((a,b) => b.value-a.value)
    .filter(item => item.value>0)

  const notes = ['Top','Heart','Base'].map(note => ({
    note,
    value:blend
      .filter(item => item.note===note)
      .reduce((sum,item) => sum+item.percentage,0),
    ingredients:blend
      .filter(item => item.note===note && item.percentage>0)
      .map(item => item.name)
  }))

  const rgb = [0,0,0]

  blend.forEach(item => {
    const hex = item.color.substring(1)

    for(let i=0;i<3;i++) {
      const channel = parseInt(hex.slice(i*2,i*2+2),16)
      rgb[i]+=channel*item.percentage/100
    }
  })

  const color = blend.length
    ? `rgb(${rgb.map(Math.round).join(',')})`
    : '#8f764c'

  return {
    profile,
    notes,
    color,
    family:dominant.slice(0,2)
      .map(item => item.family).join(' · ') || 'Unclassified',
    signature:blend
      .filter(item => item.percentage>0)
      .slice(0,3)
      .map(item => item.name).join(' · ')
  }
}

export function generateName(blend) {
  const names = {
    Woody:['Royal Sandal','Mysuru Dusk','Amber Palace'],
    Floral:['Garden of Noor','Moonlit Jasmine','Rose Mahal'],
    Spicy:['Saffron Crown','Spice Caravan','Royal Ember'],
    Earthy:['Monsoon Earth','Forest Rain','Sacred Soil'],
    Resinous:['Temple Dusk','Incense Royale','Sacred Embers'],
    Fresh:['Morning Dew','Coastal Breeze','Citrus Garden']
  }

  const dominant = [...analyzeBlend(blend).profile]
    .sort((a,b) => b.value-a.value)[0]

  const list = names[dominant.family]

  return list[Math.floor(Math.random()*list.length)]
}
