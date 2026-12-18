import {tick} from '../utils/still'
import { useState, useEffect } from 'react'
import {
  Flame, Snowflake, Play, Pause,
  RotateCcw, Check, FlaskConical,
  Thermometer, Droplets, Sparkles,
  ExternalLink, GraduationCap
} from 'lucide-react'

import DistillationApparatus from '../components/DistillationApparatus'
import '../styles/distillation.css'

const materials = [
  {
    name:'Rose',
    native:'Gulab',
    color:'#d87589',
    result:'Gulab Attar',
    aroma:'Velvety rose petals with a warm sandalwood foundation.',
    chemistry:'Citronellol and geraniol'
  },
  {
    name:'Jasmine',
    native:'Mogra',
    color:'#eee5ca',
    result:'Mogra Attar',
    aroma:'Rich white flowers with a soft, creamy woody base.',
    chemistry:'Benzyl acetate and indole'
  },
  {
    name:'Vetiver',
    native:'Khus',
    color:'#92a366',
    result:'Khus Attar',
    aroma:'Earthy roots, green freshness and persistent woods.',
    chemistry:'Khusimol and vetivones'
  },
  {
    name:'Kewda',
    native:'Kewra',
    color:'#bdd17a',
    result:'Kewda Attar',
    aroma:'Green floral sweetness with a delicate fruity character.',
    chemistry:'2-phenylethyl methyl ether'
  }
]

const stages = [
  {
    title:'Preparation',
    description:'Aromatic material and water are placed inside the copper Deg. The Bhapka contains sandalwood oil and sits inside a cooling bath.',
    concept:'Preparation of the aromatic charge'
  },
  {
    title:'Heating',
    description:'Heat supplied by the furnace increases the temperature of the water and aromatic material inside the Deg.',
    concept:'Heat transfer and thermal energy'
  },
  {
    title:'Vapour formation',
    description:'As the water approaches boiling, water vapour carries volatile aromatic compounds through the connecting pipe.',
    concept:'Vaporisation and co-distillation'
  },
  {
    title:'Condensation',
    description:'The receiving vessel loses heat to its surrounding water bath. Vapour changes into liquid, allowing aromatic compounds to transfer into the receiving oil.',
    concept:'Condensation and heat exchange'
  },
  {
    title:'Attar collection',
    description:'After distillation, water is separated from the fragrant carrier oil. Traditional production may involve repeated cycles and maturation.',
    concept:'Liquid separation and aroma retention'
  }
]

const initial = {
  temperature:28,
  progress:0,
  elapsed:0
}

export default function Distillation() {
  const [material,setMaterial] = useState(0)
  const [heat,setHeat] = useState(75)
  const [cooling,setCooling] = useState(80)
  const [running,setRunning] = useState(false)
  const [simulation,setSimulation] = useState(initial)
  const [guide,setGuide] = useState(null)

  const {temperature,progress,elapsed} = simulation

  const complete = progress>=100
  const ingredient = materials[material]

  const stage =
    complete ? 4 :
    temperature>=95 && cooling>0 && progress>0 ? 3 :
    temperature>=95 ? 2 :
    elapsed>0 || running ? 1 : 0

  useEffect(() => {
    if(!running || complete) return

    const timer = setInterval(() => {
      setSimulation(previous => tick(previous,heat,cooling))
    },100)

    return () => clearInterval(timer)
  },[running,heat,cooling,complete])

  useEffect(() => {
    if(complete) setRunning(false)
  },[complete])

  function reset() {
    setRunning(false)
    setSimulation(initial)
    setGuide(null)
  }

  function automaticDemo() {
    setSimulation(initial)
    setHeat(90)
    setCooling(95)
    setGuide(null)
    setRunning(true)
  }

  function selectMaterial(index) {
    reset()
    setMaterial(index)
  }

  const warning =
    running && heat<63 && !complete
      ? 'Increase the heat to reach the demonstration boiling range.'
      : running && cooling===0 && temperature>=95
      ? 'Increase cooling to resume condensate collection.'
      : running && cooling<35
      ? 'Cooling is low. Condensate collection will be slower.'
      : null

  return (
    <section className="distill-section" id="distillation">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 05 · THE SCIENCE OF SCENT
        </div>

        <h2>The art of <em>distillation</em></h2>

        <p>
          Operate a traditional Deg-Bhapka apparatus
          and discover the science behind Indian attar.
        </p>
      </div>

      <div className="distill-container">
        <div className="distill-intro">
          <div>
            <span className="ds-label">
              TRADITIONAL HYDRODISTILLATION
            </span>

            <h3>Deg-Bhapka</h3>

            <p>
              A traditional system of extracting fragrance
              using water, heat, copper vessels and cooling.
            </p>
          </div>

          <button
            className="ds-demo"
            onClick={automaticDemo}
          >
            <GraduationCap size={20}/>
            Run Guided Demo
          </button>
        </div>

        <div className="ds-materials">
          {materials.map((item,index) => (
            <button
              key={item.name}
              className={material===index?'ds-selected':''}
              onClick={() => selectMaterial(index)}
              disabled={running}
              aria-pressed={material===index}
            >
              <span
                className="ds-material-color"
                style={{background:item.color}}
              />

              <div>
                <strong>{item.name}</strong>
                <small>{item.native}</small>
              </div>

              {index===material && <Check size={17}/>}
            </button>
          ))}
        </div>

        <div className="ds-workspace">
          <div className="ds-visual">
            <div className="ds-visual-top">
              <span>
                <FlaskConical size={17}/>
                LIVE APPARATUS
              </span>

              <div className={`ds-status ${running?'ds-running':''}`}>
                <i/>
                {complete?'Complete':running?'Running':
                  elapsed>0?'Paused':'Ready'}
              </div>
            </div>

            <DistillationApparatus
              temperature={temperature}
              heat={heat}
              cooling={cooling}
              progress={progress}
              running={running && !complete} collectingNow={simulation.hotTicks>18}
              ingredient={ingredient}
            />

            <div className="ds-legend">
              <span>
                <i style={{background:'#e59a5c'}}/>
                Copper
              </span>

              <span>
                <i style={{background:'#82c3cf'}}/>
                Cooling water
              </span>

              <span>
                <i style={{background:'#f5e0ae'}}/>
                Vapour
              </span>

              <span>
                <i style={{background:ingredient.color}}/>
                Aromatic material / oil
              </span>
            </div>
          </div>

          <aside className="ds-console">
            <div className="ds-label">
              CONTROL PANEL
            </div>

            <div className="ds-temperature">
              <Thermometer size={27}/>
              <strong>{Math.round(temperature)}</strong>
              <span>°C</span>
            </div>

            <div className="ds-temp-track">
              <div style={{width:`${temperature}%`}}/>
            </div>

            <div className="ds-temp-label">
              <span>28°C</span>
              <span>100°C</span>
            </div>

            <div className="ds-control">
              <label htmlFor="ds-heat">
                <span><Flame size={18}/> Furnace heat</span>
                <strong>{heat}%</strong>
              </label>

              <input
                id="ds-heat"
                type="range"
                min="0"
                max="100"
                value={heat}
                disabled={complete}
                onChange={e => setHeat(Number(e.target.value))}
              />
            </div>

            <div className="ds-control">
              <label htmlFor="ds-cooling">
                <span><Snowflake size={18}/> Cooling intensity</span>
                <strong>{cooling}%</strong>
              </label>

              <input
                id="ds-cooling"
                className="ds-blue-slider"
                type="range"
                min="0"
                max="100"
                value={cooling}
                disabled={complete}
                onChange={e => setCooling(Number(e.target.value))}
              />
            </div>

            <div className="ds-readings">
              <div>
                <small>ELAPSED TIME</small>
                <strong>{Math.floor(elapsed)}s</strong>
              </div>

              <div>
                <small>PROGRESS</small>
                <strong>{Math.floor(progress)}%</strong>
              </div>
            </div>

            <div className="ds-full-progress">
              <div style={{width:`${progress}%`}}/>
            </div>

            {warning && <div className="ds-warning">{warning}</div>}

            <button
              className="ds-start"
              disabled={complete}
              onClick={() => {
                setGuide(null)
                setRunning(!running)
              }}
            >
              {complete ? (
                <><Check size={18}/> Distillation Complete</>
              ) : running ? (
                <><Pause size={18}/> Pause</>
              ) : (
                <><Play size={18}/>
                {elapsed>0?'Resume':'Start Distillation'}</>
              )}
            </button>

            <button className="ds-reset" onClick={reset}>
              <RotateCcw size={16}/> Reset apparatus
            </button>

            <p className="ds-sim-note">
              Accelerated educational model. Readings are illustrative.
            </p>
          </aside>
        </div>

        <div className="ds-stages">
          {stages.map((item,index) => (
            <button
              key={item.title}
              onClick={() => setGuide(index)}
              className={
                (guide??stage)===index
                  ? 'ds-stage-current'
                  : index<stage?'ds-stage-done':''
              }
              aria-pressed={(guide??stage)===index}
            >
              <span>
                {index<stage
                  ? <Check size={16}/>
                  : String(index+1).padStart(2,'0')}
              </span>

              <strong>{item.title}</strong>
            </button>
          ))}
        </div>

        <div className="ds-explanation">
          <div className="ds-explanation-icon">
            <Droplets size={36} strokeWidth={1}/>
          </div>

          <div>
            <div className="ds-label">
              {guide===null?'CURRENT STAGE':'EXPLORE THE SCIENCE'}
            </div>

            <h3>{stages[guide??stage].title}</h3>

            <p>{stages[guide??stage].description}</p>

            <div className="ds-principle">
              {stages[guide??stage].concept}
            </div>

            {guide!==null && (
              <button
                className="ds-back-live"
                onClick={() => setGuide(null)}
              >
                Return to live explanation
              </button>
            )}
          </div>
        </div>

        {complete && (
          <div className="ds-result" role="status">
            <div className="ds-result-art">
              <svg viewBox="0 0 200 240" width="165">
                <defs>
                  <linearGradient id="resultOil">
                    <stop offset="0%" stopColor={ingredient.color}/>
                    <stop offset="100%" stopColor="#795126"/>
                  </linearGradient>
                </defs>

                <ellipse cx="100" cy="218"
                  rx="60" ry="10" fill="#000" opacity=".35"/>

                <path d="M80 63V87
                  Q30 100 34 152
                  L42 199Q45 211 60 211
                  H140Q155 211 158 199
                  L166 152Q170 100 120 87V63Z"
                  fill="url(#resultOil)"
                  stroke="#e9c78c" strokeWidth="3"/>

                <rect x="74" y="48"
                  width="52" height="29" rx="4"
                  fill="#c9a460"/>

                <path d="M80 48
                  Q64 20 100 5
                  Q136 20 120 48Z"
                  fill="#e2c387"/>

                <rect x="49" y="120"
                  width="102" height="59" rx="4"
                  fill="#0b2a21"
                  stroke="#e9c78c"/>

                <text x="100" y="144"
                  textAnchor="middle"
                  fill="#e7c589"
                  fontSize="17">गन्ध</text>

                <text x="100" y="164"
                  textAnchor="middle"
                  fill="#e7c589"
                  fontSize="12"
                  letterSpacing="2">GANDHA</text>
              </svg>
            </div>

            <div>
              <div className="eyebrow">
                <Sparkles size={17}/> SIMULATION COMPLETE
              </div>

              <h3>{ingredient.result}</h3>

              <p>{ingredient.aroma}</p>

              <div className="ds-result-info">
                <span>Carrier oil</span>
                <strong>Indian Sandalwood</strong>
              </div>

              <div className="ds-result-info">
                <span>Representative aroma compounds</span>
                <strong>{ingredient.chemistry}</strong>
              </div>

              <div className="ds-result-info">
                <span>Simulated duration</span>
                <strong>{Math.floor(elapsed)} seconds</strong>
              </div>

              <button className="ds-demo" onClick={reset}>
                <RotateCcw size={16}/> Create another attar
              </button>
            </div>
          </div>
        )}

        <div className="ds-academic">
          <p>
            This educational model simplifies traditional
            hydrodistillation. Real extraction depends on plant
            material, apparatus design, pressure, heat transfer,
            distillation duration and repeated processing.
            The displayed progress is not a measured oil yield.
          </p>

          <a
            className="academic-link"
            href="https://www.dcmsme.gov.in/tcsp/Program%20Overview/Kannauj_V1.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={15}/>
            Ministry of MSME — Kannauj Cluster Diagnostic Report
          </a>
        </div>
      </div>
    </section>
  )
}
