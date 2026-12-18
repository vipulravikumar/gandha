import { useState } from 'react'
import {
  BookOpen, RotateCcw, Shuffle,
  Check, ExternalLink, Sparkles
} from 'lucide-react'

const materials = [
  'Ghana','Vālaka','Śaileyaka','Karpūra',
  'Uśīra','Nāgapuṣpa','Vyāghranakha','Spṛkka',
  'Agaru','Madanaka','Nakha','Tagara',
  'Dhānya','Karcūra','Cola','Sandalwood'
]

const pages = [
  {
    title: 'The Art of Perfumery',
    sanskrit: 'गन्धयुक्ति',
    reference: 'Chapter 77 · Verses 4–7',
    text: 'The text describes the preparation and application of fragrant oils, aromatic pastes and perfumes. Materials were combined in measured quantities to produce different aromatic effects.',
    insight: 'Measurement and proportion were important elements of traditional fragrance preparation.'
  },
  {
    title: 'The Ocean of Perfumes',
    sanskrit: 'गन्धार्णव',
    reference: 'Chapter 77 · Verses 13–16',
    text: 'Sixteen aromatic materials are listed as the foundation of a system for creating perfumes. Selecting groups of four and varying their proportions creates a wide range of possible compositions.',
    insight: 'The system connects fragrance formulation with systematic experimentation.'
  },
  {
    title: 'Mathematics of Fragrance',
    sanskrit: 'गणित',
    reference: 'Chapter 77 · Verses 17–21',
    text: 'Choosing four different substances from a collection of sixteen produces 1,820 distinct ingredient selections. Changing the relative quantities introduces a further dimension of variation.',
    insight: 'This is an example of the mathematical principle we now call combinations.'
  }
]

export default function Manuscripts() {
  const [page,setPage] = useState(0)
  const [selected,setSelected] = useState([])

  const current = pages[page]

  function toggle(item) {
    setSelected(prev => {
      if (prev.includes(item)) {
        return prev.filter(x => x !== item)
      }

      if (prev.length === 4) return prev

      return [...prev,item]
    })
  }

  function randomize() {
    const items = [...materials]

    for (let i=items.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1))
      ;[items[i],items[j]] = [items[j],items[i]]
    }

    setSelected(items.slice(0,4))
  }

  function combinations(n,r) {
    let result = 1
    for(let i=1;i<=r;i++){
      result = result*(n-r+i)/i
    }
    return Math.round(result)
  }

  const remaining = combinations(
    16-selected.length,
    4-selected.length
  )

  return (
    <section className="manuscript-section" id="manuscripts">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 02 · SACRED MANUSCRIPTS
        </div>

        <h2>Wisdom preserved in <em>ink</em></h2>
        <p>Explore the science recorded in ancient Indian literature.</p>
      </div>

      <div className="book-layout">
        <aside className="book-index">
          <BookOpen size={38} strokeWidth={1}/>

          <h3>Brihat Samhita</h3>
          <p>Varahamihira · 6th century CE</p>

          <div className="book-pages">
            {pages.map((item,index) => (
              <button
                key={item.title}
                onClick={() => setPage(index)}
                className={page===index?'current-page':''}
                aria-pressed={page===index}
              >
                <span>0{index+1}</span>
                {item.title}
              </button>
            ))}
          </div>

          <a
            className="academic-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229339.html"
          >
            <ExternalLink size={14}/>
            Read the historical translation
          </a>
        </aside>

        <article className="parchment" key={page}>
          <div className="paper-border">
            <div className="paper-ornament">❖</div>

            <div className="paper-sanskrit" lang="sa">
              {current.sanskrit}
            </div>

            <h3>{current.title}</h3>

            <div className="paper-reference">
              {current.reference}
            </div>

            <div className="paper-line"/>

            <p>{current.text}</p>

            <blockquote>{current.insight}</blockquote>

            <small>
              Interpretive summary · N. Chidambaram Iyer translation
            </small>

            <div className="paper-ornament">❖</div>
          </div>
        </article>
      </div>

      <div className="experiment">
        <div className="experiment-heading">
          <div className="eyebrow">
            <Sparkles size={17}/> INTERACTIVE EXPERIMENT
          </div>

          <h3>The mathematics of <em>perfume</em></h3>

          <p>
            Can you recreate an ancient combinatorial principle?
            Choose any four of the sixteen materials below.
          </p>
        </div>

        <div className="experiment-layout">
          <div>
            <div className="material-grid">
              {materials.map((item,index) => (
                <button
                  key={item}
                  onClick={() => toggle(item)}
                  className={
                    selected.includes(item)
                      ? 'material selected-material'
                      : 'material'
                  }
                  disabled={
                    selected.length===4 &&
                    !selected.includes(item)
                  }
                  aria-pressed={selected.includes(item)}
                >
                  <span>{String(index+1).padStart(2,'0')}</span>

                  {selected.includes(item) &&
                    <Check size={15}/>
                  }

                  <strong>{item}</strong>
                </button>
              ))}
            </div>

            <div className="experiment-actions">
              <button onClick={randomize}>
                <Shuffle size={16}/> Random selection
              </button>

              <button onClick={() => setSelected([])}>
                <RotateCcw size={16}/> Reset
              </button>
            </div>
          </div>

          <div className="math-panel">
            <div className="math-label">
              YOUR SELECTION
            </div>

            <div className="selection-count">
              {selected.length}
              <span> / 4</span>
            </div>

            <div className="selection-progress">
              {[0,1,2,3].map(index => (
                <span
                  key={index}
                  className={index<selected.length?'filled':''}
                />
              ))}
            </div>

            <div className="chosen-list">
              {selected.length===0
                ? 'Select your first aromatic material.'
                : selected.join(' · ')}
            </div>

            <div className="formula-box">
              <div>¹⁶C₄ = 16! ÷ (4! × 12!)</div>
              <strong>1,820</strong>
              <small>POSSIBLE INGREDIENT SETS</small>
            </div>

            <div className="remaining" aria-live="polite">
              {selected.length===4 ? (
                <>
                  <Check size={20}/>
                  One complete combination selected!
                </>
              ) : (
                <>
                  {remaining.toLocaleString('en-IN')} possible sets
                  remain with your current selection.
                </>
              )}
            </div>
          </div>
        </div>

        <p className="experiment-note">
          Historical ingredient names follow the cited translation.
          This activity demonstrates selection without regard to order.
          It does not prescribe a usable perfume formulation.
        </p>
      </div>
    </section>
  )
}
