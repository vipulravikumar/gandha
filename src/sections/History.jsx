import { useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen,
  Landmark, Flower2, ExternalLink
} from 'lucide-react'

const periods = [
  {
    date: '6th Century CE',
    title: 'The Science of Perfume',
    subtitle: 'Classical India',
    icon: BookOpen,
    symbol: 'गन्धयुक्ति',
    description: 'Varahamihira included an entire chapter on perfume preparation in his encyclopaedic work, the Brihat Samhita. It describes aromatic ingredients, fragrant oils, incense and systematic methods of combining materials.',
    discovery: 'The text demonstrates mathematical thinking through the selection and combination of aromatic substances.',
    ingredients: ['Sandalwood','Agarwood','Camphor','Vetiver'],
    source: 'Brihat Samhita — Chapter 77, Gandhayukti',
    url: 'https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229339.html'
  },
  {
    date: '18th Century',
    title: 'The Rosewater Tradition',
    subtitle: 'Northern India',
    icon: Landmark,
    symbol: 'गुलाब',
    description: 'Decorative perfume sprinklers were used to distribute rosewater during celebrations and festive gatherings. Their elaborate construction reveals how fragrance, hospitality and decorative craftsmanship came together.',
    discovery: 'Surviving perfume sprinklers provide physical evidence of the role of fragrance in social and ceremonial life.',
    ingredients: ['Rosewater','Rose petals','Floral distillates'],
    source: 'The Metropolitan Museum of Art — Perfume Sprinkler',
    url: 'https://www.metmuseum.org/art/collection/search/452776'
  },
  {
    date: 'Living Heritage',
    title: 'The Perfume City of India',
    subtitle: 'Kannauj, Uttar Pradesh',
    icon: Flower2,
    symbol: 'इत्र',
    description: 'Kannauj continues to preserve traditional methods of attar production. Artisans use hydrodistillation to extract fragrant compounds from aromatic materials, bringing together generations of practical knowledge and craftsmanship.',
    discovery: 'Traditional distillation illustrates evaporation, condensation and the transfer of volatile aromatic compounds.',
    ingredients: ['Rose','Khus','Sandalwood','Mitti Attar'],
    source: 'National Portal of India — Kannauj Perfume',
    url: 'https://www.india.gov.in/explore-india/odop/details/kannauj-perfume'
  }
]

export default function History() {
  const [active,setActive] = useState(0)
  const era = periods[active]
  const Icon = era.icon

  return (
    <section className="history-section" id="history">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 01 · THE ORIGINS
        </div>

        <h2>Through the <em>ages</em></h2>

        <p>Select a period to explore India's fragrance heritage.</p>
      </div>

      <div className="timeline-track">
        {periods.map((period,index) => (
          <button
            key={period.date}
            className={`timeline-point ${active===index?'chosen':''}`}
            onClick={() => setActive(index)}
            aria-pressed={active===index}
          >
            <span className="timeline-dot"/>
            <strong>{period.date}</strong>
            <small>{period.subtitle}</small>
          </button>
        ))}
      </div>

      <div className="era-panel" key={active}>
        <div className="era-art">
          <div className="era-ring ring-one"/>
          <div className="era-ring ring-two"/>
          <div className="era-ring ring-three"/>

          <Icon size={66} strokeWidth={0.8}/>

          <div className="era-symbol">{era.symbol}</div>
          <div className="era-date">{era.date}</div>
        </div>

        <div className="era-content">
          <div className="eyebrow">{era.subtitle}</div>

          <h3>{era.title}</h3>
          <p>{era.description}</p>

          <div className="discovery">
            <span>KNOWLEDGE & SCIENCE</span>
            <p>{era.discovery}</p>
          </div>

          <div className="ingredient-tags">
            {era.ingredients.map(item => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <a
            href={era.url}
            target="_blank"
            rel="noreferrer"
            className="academic-link"
          >
            <ExternalLink size={14}/>
            {era.source}
          </a>

          <div className="era-controls">
            <button
              disabled={active===0}
              onClick={() => setActive(active-1)}
            >
              <ArrowLeft size={17}/> Previous
            </button>

            <span>0{active+1} / 03</span>

            {active < periods.length-1 ? (
              <button onClick={() => setActive(active+1)}>
                Next <ArrowRight size={17}/>
              </button>
            ) : (
              <a href="#manuscripts">
                Manuscripts <ArrowRight size={17}/>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
