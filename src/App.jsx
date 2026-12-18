import Navigation from './components/Navigation'
import ModernScience from './sections/ModernScience'
import { Microscope } from 'lucide-react'
import RoyalPerfumer from './sections/RoyalPerfumer'
import { Crown } from 'lucide-react'
import AttarLab from './sections/AttarLab'
import Distillation from './sections/Distillation'
import Treasury from './sections/Treasury'
import Atlas from './sections/Atlas'
import History from './sections/History'
import Manuscripts from './sections/Manuscripts'
import { Landmark, BookOpen, MapPin, Leaf, FlaskConical, Droplets } from 'lucide-react'
import './styles/heritage.css'
import { useState, useLayoutEffect, useRef } from 'react'
import { ArrowRight, ArrowDown } from 'lucide-react'
import gsap from 'gsap'
import Particles from './components/Particles'
import AttarBottle from './components/AttarBottle'

const fragrances = [
  {
    name: 'CHANDANA',
    title: 'Sandalwood',
    color: '#c18b35',
    description: 'Creamy woods · Warm amber · Soft sweetness'
  },
  {
    name: 'GULAB',
    title: 'Rose',
    color: '#a72e45',
    description: 'Velvet petals · Floral sweetness · Fresh dew'
  },
  {
    name: 'AGARU',
    title: 'Agarwood',
    color: '#77431d',
    description: 'Dark woods · Resin · Smouldering incense'
  },
  {
    name: 'KHUS',
    title: 'Vetiver',
    color: '#72813d',
    description: 'Earthy roots · Green freshness · Damp soil'
  }
]

const targets = ['#history','#manuscripts','#atlas','#treasury','#distillation','#attar-lab','#perfumer','#science']
const chapters = [
  {
    number: '01',
    title: 'The Origins',
    text: 'Discover how fragrance became part of Indian rituals, daily life and royal traditions.'
  },
  {
    number: '02',
    title: 'Sacred Manuscripts',
    text: 'Explore the written traditions of aromatic materials and perfume preparation.'
  },
  {
    number: '03',
    title: 'Aromatic Atlas',
    text: 'Travel across India through its regional fragrance traditions.'
  },
  {
    number: '04',
    title: "Nature’s Treasury",
    text: 'Meet the flowers, woods, roots, spices and resins behind traditional perfumes.'
  },
  {
    number: '05',
    title: 'The Science of Scent',
    text: 'Understand the principles of heat, vapour and condensation in traditional distillation.'
  },
  {
    number: '06',
    title: 'The Royal Attar Lab',
    text: 'Explore fragrance composition and design a personalised blend.'
  },
  {
    number:'07',
    title:'The Royal Perfumer',
    text:'Discover a personalised fragrance through an intelligent recommendation experience.'
  },
  {
    number:'08',
    title:'Ancient & Modern Science',
    text:'Compare traditional perfumery with modern chemistry, computing and sustainable innovation.'
  }
]

export default function App() {
  const [selected, setSelected] = useState(0)
  const root = useRef(null)
  const [recommendedBlend,setRecommendedBlend]=useState(null)

  const perfume = fragrances[selected]

  useLayoutEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        const frame = requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}))
        return () => cancelAnimationFrame(frame)
      }
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.from('.navbar', {
        y: -25,
        opacity: 0,
        duration: 1
      })
      .from('.reveal', {
        y: 35,
        opacity: 0,
        stagger: 0.13,
        duration: 1.1,
        ease: 'power3.out'
      }, 0.2)
      .from('.bottle-scene', {
        opacity: 0,
        scale: 0.85,
        duration: 1.8,
        ease: 'power3.out'
      }, 0.3)
      .from('.selection', {
        opacity: 0,
        y: 20,
        duration: 0.9
      }, 1.1)
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <Particles />

      <Navigation chapters={chapters} targets={targets} />

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow reveal">
              <span/> INDIAN KNOWLEDGE SYSTEMS
            </div>

            <div className="sanskrit reveal" lang="sa">गन्ध</div>

            <h1 className="reveal">GANDHA</h1>

            <h2 className="reveal">
              Fragrance of the <em>Past</em>
            </h2>

            <div className="divider reveal">
              <span/><i>✦</i><span/>
            </div>

            <p className="hero-description reveal">
              Exploring the science and heritage of ancient Indian perfumery.
              A journey through sacred manuscripts, aromatic landscapes
              and the timeless art of attar.
            </p>

            <div className="hero-actions reveal">
              <a href="#chapters" className="primary-button">
                Begin the Journey <ArrowRight size={19}/>
              </a>

              <a href="#scent-options" className="text-button">
                Choose a fragrance
              </a>
            </div>
          </div>

          <div className="hero-visual" id="collection">
            <AttarBottle
              color={perfume.color}
              name={perfume.name}
            />

            <div className="selection" id="scent-options">
              <div className="fragrance-name" aria-live="polite">
                {perfume.title}
              </div>

              <p>{perfume.description}</p>

              <div className="swatches">
                {fragrances.map((item, index) => (
                  <button
                    key={item.name}
                    className={selected === index ? 'swatch active' : 'swatch'}
                    onClick={() => setSelected(index)}
                    aria-label={item.title}
                    aria-pressed={selected === index}
                    title={item.title}
                  >
                    <span style={{background: item.color}}/>
                  </button>
                ))}
              </div>

              <small>SELECT A FRAGRANCE</small>
            </div>
          </div>

          <a href="#chapters" className="scroll-hint">
            <ArrowDown size={16}/> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="chapters" id="chapters">
          <div className="section-heading">
            <div className="eyebrow centered">THE EXHIBITION</div>
            <h2>A journey through <em>scent</em></h2>
            <p>Eight chapters of India's fragrance heritage</p>
          </div>

          <div className="chapter-grid">
            {chapters.map((chapter,index) => {
              const target = targets[index]
              const Icon = [Landmark,BookOpen,MapPin,Leaf,FlaskConical,Droplets,Crown,Microscope][index]

              return (
                <a
                  key={chapter.number}
                  href={target}
                  className="chapter chapter-link"
                >
                  <div className="chapter-top">
                    <span>{chapter.number}</span>
                    <Icon size={27} strokeWidth={1}/>
                  </div>

                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>

                  {target && (
                    <div className="chapter-open">
                      Explore chapter <ArrowRight size={15}/>
                    </div>
                  )}
                </a>
              )
            })}
          </div>
        </section>

        <History />
        <Manuscripts />
        <Atlas />
        <Treasury />
        <Distillation />
        <AttarLab recommendedBlend={recommendedBlend} />
        <RoyalPerfumer onLoadBlend={setRecommendedBlend} />
        <ModernScience />

        <section className="about" id="about">
          <div className="eyebrow centered">ABOUT THE PROJECT</div>
          <h2>Fragrance of the Past</h2>
          <p>
            An interactive exploration of the science and heritage
            of ancient Indian perfumery, created as an Indian
            Knowledge Systems project.
          </p>
          <div className="divider">
            <span/><i>✦</i><span/>
          </div>
          <p className="college">RV College of Engineering, Bengaluru</p>
        </section>
      </main>

      <footer>
        <span>गन्ध · GANDHA</span>
        <span>INDIAN KNOWLEDGE SYSTEMS</span>
      </footer>
    </div>
  )
}
