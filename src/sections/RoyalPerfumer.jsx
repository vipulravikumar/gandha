import { useState, useEffect, useRef } from 'react'

import {
  Flame, Flower2, CloudRain, Sun,
  Sparkles, Crown, Landmark, Trees,
  Waves, Leaf, Heart, Compass,
  Moon, Wind, Feather, Scale,
  ArrowRight, ArrowLeft, RotateCcw,
  Check, FlaskConical, Brain
} from 'lucide-react'

import {
  questions,
  recommendPerfume
} from '../utils/recommendationEngine'

import LabBottle from '../components/LabBottle'
import '../styles/perfumer.css'

const icons={
  Flame,Flower2,CloudRain,Sun,Sparkles,
  Crown,Landmark,Trees,Waves,Leaf,
  Heart,Compass,Moon,Wind,Feather,Scale
}

export default function RoyalPerfumer({onLoadBlend}) {
  const [step,setStep]=useState(-1)
  const [answers,setAnswers]=useState([])
  const [result,setResult]=useState(null)
  const [person,setPerson]=useState('')
  const [showMethod,setShowMethod]=useState(false)

  function select(index) {
    const next=[...answers]
    next[step]=index
    setAnswers(next)
  }

  function nextQuestion() {
    if(answers[step]===undefined) return

    if(step===questions.length-1) {
      setResult(recommendPerfume(answers))
      setStep(questions.length)
    } else {
      setStep(step+1)
    }
  }

  function restart() {
    setAnswers([])
    setResult(null)
    setStep(0)
    setShowMethod(false)
  }

  function transfer() {
    if(!result) return

    onLoadBlend({
      name:result.name,
      creator:person,
      weights:result.weights,
      design:'Maharaja',
      token:Date.now()
    })

    requestAnimationFrame(() => {
      document.getElementById('lab-workbench')
        ?.scrollIntoView({
          behavior:'smooth',
          block:'start'
        })
    })
  }

  const panel=useRef(null)
  useEffect(()=>{
    if(step>=0 && panel.current.getBoundingClientRect().top<75)
      panel.current.scrollIntoView({block:'start'})
  },[step])
  const current=questions[step]

  return (
    <section className="perfumer-section" id="perfumer">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 07 · THE ROYAL PERFUMER
        </div>

        <h2>Discover your <em>signature</em></h2>

        <p>
          Five questions. Twenty aromatic ingredients.
          One personalised fragrance.
        </p>
      </div>

      <div ref={panel} className="perfumer-container">
        {step===-1 && (
          <div className="perfumer-welcome">
            <div className="perfumer-emblem">
              <div className="perfumer-ring"/>
              <div className="perfumer-ring inner"/>

              <Crown size={80} strokeWidth={.8}/>
            </div>

            <div className="perfumer-welcome-content">
              <div className="perfumer-small">
                A PERSONALISED FRAGRANCE EXPERIENCE
              </div>

              <h3>Meet your royal perfumer</h3>

              <p>
                Every fragrance tells a story. Discover a composition
                inspired by your personality, preferred aromas,
                favourite surroundings and chosen occasion.
              </p>

              <label>
                <span className="perfumer-small">
                  YOUR NAME · OPTIONAL
                </span>

                <input
                  value={person}
                  maxLength={45}
                  onChange={event => setPerson(event.target.value)}
                  placeholder="Enter your name"
                />
              </label>

              <button
                className="perfumer-primary"
                onClick={() => setStep(0)}
              >
                Begin Consultation <ArrowRight size={18}/>
              </button>

              <small>
                Approximately one minute · Works offline
              </small>
            </div>
          </div>
        )}

        {current && (
          <div className="perfumer-question" key={step}>
            <div className="perfumer-progress-heading">
              <span>
                QUESTION {step+1} OF {questions.length}
              </span>

              <span>
                {Math.round((step+1)/questions.length*100)}%
              </span>
            </div>

            <div className="perfumer-progress">
              {questions.map((question,index) => (
                <span
                  key={question.title}
                  className={index<=step?'progress-filled':''}
                />
              ))}
            </div>

            <h3>{current.title}</h3>
            <p>{current.subtitle}</p>

            <div className="perfumer-options">
              {current.options.map((option,index) => {
                const Icon=icons[option.icon]
                const selected=answers[step]===index

                return (
                  <button
                    key={option.title}
                    onClick={() => select(index)}
                    aria-pressed={selected}
                    className={
                      selected?'perfumer-option option-chosen':
                      'perfumer-option'
                    }
                  >
                    <div className="option-icon">
                      <Icon size={28} strokeWidth={1.1}/>
                    </div>

                    <div>
                      <strong>{option.title}</strong>
                      <p>{option.description}</p>
                    </div>

                    <span className="option-circle">
                      {selected && <Check size={15}/>}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="perfumer-navigation">
              <button
                className="perfumer-previous"
                onClick={() => setStep(step-1)}
              >
                <ArrowLeft size={17}/> Back
              </button>

              <button
                className="perfumer-primary"
                disabled={answers[step]===undefined}
                onClick={nextQuestion}
              >
                {step===questions.length-1
                  ? 'Reveal My Fragrance'
                  : 'Continue'}

                <ArrowRight size={18}/>
              </button>
            </div>
          </div>
        )}

        {result && step===questions.length && (
          <div className="perfumer-result">
            <div className="perfumer-result-main">
              <div className="perfumer-result-bottle">
                <LabBottle
                  name={result.name}
                  design="Maharaja"
                  filled={true}
                  color={result.analysis.color}
                />

                <span className="perfumer-small">
                  PERSONALISED CREATION
                </span>
              </div>

              <div className="perfumer-result-details">
                <div className="perfumer-small">
                  {person.trim()
                    ? `CREATED FOR ${person.toUpperCase()}`
                    : 'YOUR FRAGRANCE IDENTITY'}
                </div>

                <h3>{result.name}</h3>

                <h4>{result.title}</h4>

                <p>{result.description}</p>

                <div className="perfumer-result-tags">
                  <span>{result.analysis.family}</span>
                  <span>{result.intensity} preference</span>
                </div>

                <div className="perfumer-small">
                  RECOMMENDED COMPOSITION
                </div>

                <div className="perfumer-composition">
                  {result.blend.map(item => (
                    <div key={item.id} className="perfumer-ingredient">
                      <div>
                        <span>
                          <i style={{background:item.color}}/>
                          {item.name}
                        </span>

                        <strong>{item.percentage}%</strong>
                      </div>

                      <div className="perfumer-ingredient-track">
                        <div style={{
                          width:`${item.percentage}%`,
                          background:item.color
                        }}/>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  className="perfumer-primary"
                  onClick={transfer}
                >
                  <FlaskConical size={18}/>
                  Create in Attar Lab
                </button>
              </div>
            </div>

            <div className="perfumer-reasons">
              <div className="perfumer-small">
                THE REASONING BEHIND YOUR BLEND
              </div>

              <h3>Why these ingredients?</h3>

              <div className="reason-grid">
                {result.reasons.map((entry,index) => (
                  <article key={entry.name}>
                    <span>0{index+1}</span>
                    <h4>{entry.name}</h4>
                    <p>{entry.explanation}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="perfumer-answer-summary">
              <div className="perfumer-small">
                YOUR PREFERENCES
              </div>

              <div>
                {result.chosen.map((answer,index) => (
                  <span key={index}>{answer}</span>
                ))}
              </div>
            </div>

            <div className="perfumer-actions">
              <button
                className="perfumer-outline"
                onClick={restart}
              >
                <RotateCcw size={17}/> Try Again
              </button>

              <button
                className="perfumer-outline"
                onClick={() => setShowMethod(!showMethod)}
              >
                <Brain size={18}/>
                {showMethod?'Hide Algorithm':'How It Works'}
              </button>
            </div>

            {showMethod && (
              <div className="perfumer-method">
                <h3>Weighted recommendation algorithm</h3>

                <p>
                  Each response adds preference points to
                  individual aromatic ingredients.
                  Different questions carry different weights.
                </p>

                <div className="method-weights">
                  <span>Fragrance preference <strong>× 4</strong></span>
                  <span>Environment <strong>× 3</strong></span>
                  <span>Personality <strong>× 2</strong></span>
                  <span>Occasion <strong>× 2</strong></span>
                  <span>Intensity preference <strong>× 2</strong></span>
                </div>

                <div className="method-formula">
                  Ingredient score = Σ (Preference points × Question weight)
                </div>

                <p>
                  The six highest-scoring ingredients are retained.
                  Their scores are scaled into relative parts,
                  then normalised into a composition totalling 100%.
                </p>

                <p>
                  The fragrance identity is assigned using the
                  dominant scent family of the resulting composition.
                </p>

                <p>
                  These weights are educational design choices.
                  The system uses deterministic rules and does not
                  claim to predict biological fragrance preferences
                  or real perfume performance.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="perfumer-footer">
        <Sparkles size={15}/>
        Rule-based recommendation engine · Local processing
        · No external AI service
      </div>
    </section>
  )
}
