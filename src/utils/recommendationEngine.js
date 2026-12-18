import { ingredients } from '../data/ingredients'
import { normalizeBlend, analyzeBlend } from './perfumeEngine'

export const questions = [
  {
    title:'Which fragrance attracts you?',
    subtitle:'Choose the scent that immediately draws you in.',
    options:[
      {
        title:'Sacred Incense',
        description:'Smoky oud, sandalwood and burning resins',
        icon:'Flame',
        scores:{1:8,2:10,7:10,19:6,6:3}
      },
      {
        title:'Flower Garden',
        description:'Fresh roses, jasmine and delicate petals',
        icon:'Flower2',
        scores:{3:10,4:10,14:7,1:4}
      },
      {
        title:'Monsoon Rain',
        description:'Wet soil, green roots and forest air',
        icon:'CloudRain',
        scores:{5:10,8:9,13:5,1:4}
      },
      {
        title:'Fresh Citrus',
        description:'Bright lemon, orange and cool mint',
        icon:'Sun',
        scores:{15:10,16:10,17:6,13:7,9:4}
      },
      {
        title:'Royal Spices',
        description:'Saffron, cinnamon and warm cardamom',
        icon:'Sparkles',
        scores:{6:10,9:9,11:7,18:6,1:5,10:3}
      }
    ]
  },
  {
    title:'Where would you rather be?',
    subtitle:'Imagine yourself surrounded by one of these landscapes.',
    options:[
      {
        title:'Royal Palace',
        description:'Golden halls and carved sandalwood doors',
        icon:'Crown',
        scores:{1:9,2:8,6:7,3:5}
      },
      {
        title:'Ancient Temple',
        description:'Sacred incense and glowing oil lamps',
        icon:'Landmark',
        scores:{7:10,1:9,19:7,2:5}
      },
      {
        title:'Mughal Garden',
        description:'Rosewater fountains and blooming flowers',
        icon:'Flower2',
        scores:{3:10,4:8,14:6,1:3}
      },
      {
        title:'Rainforest',
        description:'Deep greenery and damp woodland',
        icon:'Trees',
        scores:{5:9,8:8,13:5,1:4}
      },
      {
        title:'Coastal Retreat',
        description:'Sunlight, breezes and refreshing greenery',
        icon:'Waves',
        scores:{16:9,15:8,17:5,5:5,13:6}
      }
    ]
  },
  {
    title:'How would you describe yourself?',
    subtitle:'Choose the personality that feels closest to you.',
    options:[
      {
        title:'Royal & Confident',
        description:'Commanding, ambitious and distinguished',
        icon:'Crown',
        scores:{2:8,1:7,6:6,9:4}
      },
      {
        title:'Calm & Spiritual',
        description:'Peaceful, thoughtful and grounded',
        icon:'Leaf',
        scores:{1:9,7:7,5:7,19:3}
      },
      {
        title:'Romantic & Elegant',
        description:'Graceful, expressive and refined',
        icon:'Heart',
        scores:{3:9,4:8,14:5,1:4}
      },
      {
        title:'Adventurous & Energetic',
        description:'Curious, spontaneous and lively',
        icon:'Compass',
        scores:{15:8,16:8,12:5,9:6,17:5}
      },
      {
        title:'Mysterious & Sophisticated',
        description:'Deep, intriguing and unconventional',
        icon:'Moon',
        scores:{2:9,19:7,7:7,8:5,6:6}
      }
    ]
  },
  {
    title:'When will you wear your fragrance?',
    subtitle:'Select the occasion you have in mind.',
    options:[
      {
        title:'Everyday Wear',
        description:'An understated everyday signature',
        icon:'Sun',
        scores:{1:6,15:7,16:6,9:5,5:4}
      },
      {
        title:'Traditional Ceremony',
        description:'Festivals, celebrations and family occasions',
        icon:'Landmark',
        scores:{1:9,3:7,7:8,4:6,6:5}
      },
      {
        title:'Evening Celebration',
        description:'An expressive fragrance after sunset',
        icon:'Moon',
        scores:{2:8,6:8,11:5,19:4,1:6}
      },
      {
        title:'Summer Afternoon',
        description:'Bright, green and refreshing',
        icon:'Wind',
        scores:{5:8,16:9,13:7,17:5,15:7}
      },
      {
        title:'Special Occasion',
        description:'A distinctive and memorable composition',
        icon:'Sparkles',
        scores:{2:8,3:7,6:8,1:8,4:5}
      }
    ]
  },
  {
    title:'How intense should it feel?',
    subtitle:'Choose your preferred fragrance character.',
    options:[
      {
        title:'Subtle',
        description:'Light, understated and close to the skin',
        icon:'Feather',
        scores:{15:6,16:7,14:5,5:3,17:3}
      },
      {
        title:'Balanced',
        description:'A harmonious balance of freshness and depth',
        icon:'Scale',
        scores:{1:6,3:5,9:5,5:5,4:3}
      },
      {
        title:'Powerful',
        description:'Rich, expressive and full of character',
        icon:'Flame',
        scores:{2:9,7:8,19:7,8:6,6:5}
      }
    ]
  }
]

const importance=[4,3,2,2,2]

const fragranceNames={
  Woody:{
    name:'Maharaja’s Reserve',
    title:'The Sovereign',
    description:'A regal composition centred on precious woods, warmth and depth.'
  },
  Floral:{
    name:'Gulistan',
    title:'The Romantic',
    description:'An elegant interpretation of a fragrant Indian flower garden.'
  },
  Earthy:{
    name:'Varsha',
    title:'The Explorer',
    description:'A grounded composition inspired by rain, roots and forest landscapes.'
  },
  Resinous:{
    name:'Sacred Embers',
    title:'The Mystic',
    description:'A contemplative fragrance inspired by incense, resins and sacred spaces.'
  },
  Spicy:{
    name:'Kesar Mahal',
    title:'The Connoisseur',
    description:'An aromatic composition built around warm spices and richness.'
  },
  Fresh:{
    name:'Prabhat',
    title:'The Free Spirit',
    description:'A refreshing interpretation of morning light and green landscapes.'
  }
}

export function recommendPerfume(answers) {
  if(answers.length!==questions.length) {
    throw new Error('Complete all questions first.')
  }

  const scores={}

  ingredients.forEach(item => {
    scores[item.id]=0
  })

  answers.forEach((answer,index) => {
    const option=questions[index].options[answer]

    if(!option) throw new Error('Invalid answer.')

    Object.entries(option.scores).forEach(([id,value]) => {
      scores[id]+=value*importance[index]
    })
  })

  const ranked=ingredients
    .map(item => ({
      ...item,
      score:scores[item.id]
    }))
    .filter(item => item.score>0)
    .sort((a,b) => b.score-a.score)

  const selected=ranked.slice(0,6)

  const highest=selected[0].score

  const weights={}

  selected.forEach(item => {
    weights[item.id]=Math.max(
      1,Math.round(item.score/highest*100)
    )
  })

  const blend=normalizeBlend(weights)
  const analysis=analyzeBlend(blend)

  const dominant=[...analysis.profile]
    .sort((a,b) => b.value-a.value)[0].family

  const identity=fragranceNames[dominant]

  const chosen=answers.map(
    (answer,index) => questions[index].options[answer].title
  )

  const reasons=blend.slice(0,3).map(item => {
    const influences=answers
      .map((answer,index) => ({
        title:questions[index].options[answer].title,
        value:(questions[index].options[answer].scores[item.id] || 0)
          * importance[index]
      }))
      .filter(entry => entry.value>0)
      .sort((a,b) => b.value-a.value)

    return {
      name:item.name,
      explanation:`${item.name} contributes a ${item.aroma.toLowerCase()} character. It was selected primarily because you chose ${influences[0]?.title || 'a complementary fragrance profile'}.`
    }
  })

  return {
    ...identity,
    blend,
    weights,
    analysis,
    reasons,
    chosen,
    intensity:chosen[4]
  }
}
