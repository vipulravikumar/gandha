import { useState, useEffect } from 'react'
import {
  RadarChart, Radar, PolarGrid,
  PolarAngleAxis, ResponsiveContainer,
  Tooltip, PolarRadiusAxis
} from 'recharts'

import {
  Plus, X, Sparkles, Save,
  Download, RotateCcw, Trash2,
  FlaskConical, WandSparkles, Check
} from 'lucide-react'

import { ingredients } from '../data/ingredients'

import {
  presets,normalizeBlend,
  analyzeBlend,generateName
} from '../utils/perfumeEngine'

import { downloadCertificate } from '../utils/certificate'
import LabBottle from '../components/LabBottle'
import '../styles/attarLab.css'

function loadCreations() {
  try {
    const value=JSON.parse(
      localStorage.getItem('gandha-creations') || '[]'
    )

    return Array.isArray(value)
      ? value.filter(item =>
          item && item.weights &&
          typeof item.name==='string')
      : []
  } catch {
    return []
  }
}

export default function AttarLab({recommendedBlend}) {
  const [weights,setWeights]=useState({...presets[0].blend})
  const [name,setName]=useState(presets[0].name)
  const [creator,setCreator]=useState('')
  const [design,setDesign]=useState('Maharaja')
  const [saved,setSaved]=useState(loadCreations)
  const [created,setCreated]=useState(false)
  const [message,setMessage]=useState('')
  const [search,setSearch]=useState('')

  useEffect(() => {
    if(!recommendedBlend) return

    setWeights({...recommendedBlend.weights})
    setName(recommendedBlend.name)
    setCreator(recommendedBlend.creator || '')
    setDesign(recommendedBlend.design || 'Maharaja')
    setCreated(false)
    setSearch('')
    setMessage('Your personalised recommendation has been loaded.')
  },[recommendedBlend])

  const blend=normalizeBlend(weights)
  const analysis=analyzeBlend(blend)

  const selected=ingredients.filter(item =>
    Object.prototype.hasOwnProperty.call(weights,item.id)
  )

  const available=ingredients.filter(item =>
    !Object.prototype.hasOwnProperty.call(weights,item.id) &&
    `${item.name} ${item.family} ${item.native}`
      .toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    if(!message) return
    const timer=setTimeout(() => setMessage(''),3500)
    return () => clearTimeout(timer)
  },[message])

  function updateWeights(next) {
    setWeights(next)
    setCreated(false)
  }

  function addIngredient(id) {
    updateWeights({...weights,[id]:10})
    setSearch('')
  }

  function removeIngredient(id) {
    const next={...weights}
    delete next[id]
    updateWeights(next)
  }

  function loadPreset(preset) {
    updateWeights({...preset.blend})
    setName(preset.name)
    setSearch('')
  }

  function reset() {
    updateWeights({})
    setName('')
    setSearch('')
    setMessage('')
  }

  function createPerfume() {
    if(!blend.length) return

    if(!name.trim()) setName(generateName(blend))

    setCreated(true)
    setMessage('Your virtual attar is ready.')
  }

  function storeSaved(next) {
    try {
      localStorage.setItem(
        'gandha-creations',JSON.stringify(next)
      )
      setSaved(next)
      return true
    } catch {
      setMessage('Browser storage is unavailable.')
      return false
    }
  }

  function savePerfume() {
    const entry={
      id:Date.now(),
      weights:{...weights},
      name:name.trim() || 'Royal Attar',
      creator,
      design,
      color:analysis.color,
      family:analysis.family
    }

    if(storeSaved([entry,...saved])) {
      setMessage('Saved to your personal collection.')
    }
  }

  function restore(item) {
    setWeights({...item.weights})
    setName(item.name)
    setCreator(item.creator || '')
    setDesign(item.design || 'Maharaja')
    setCreated(true)
    setSearch('')

    document.getElementById('lab-workbench')
      ?.scrollIntoView({behavior:'smooth'})
  }

  function download() {
    downloadCertificate({
      name:name.trim() || 'Royal Attar',
      creator:creator.trim(),
      blend,
      analysis,
      design
    })
  }

  return (
    <section className="attar-lab" id="attar-lab">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 06 · THE ROYAL ATTAR LABORATORY
        </div>

        <h2>Become the <em>perfumer</em></h2>

        <p>
          Compose your own fragrance using twenty
          aromatic materials and discover the art of blending.
        </p>
      </div>

      <div className="lab-container">
        <div className="lab-intro">
          <div>
            <div className="lab-label">THE ROYAL COLLECTION</div>
            <h3>Begin with inspiration</h3>
          </div>

          <button className="lab-outline" onClick={reset}>
            <RotateCcw size={16}/> Start from scratch
          </button>
        </div>

        <div className="lab-presets">
          {presets.map((preset,index) => (
            <button
              key={preset.name}
              onClick={() => loadPreset(preset)}
              className={name===preset.name && JSON.stringify(weights)===JSON.stringify(preset.blend)?'preset-active':''}
            >
              <span>0{index+1}</span>

              <h4>{preset.name}</h4>

              <p>{preset.description}</p>

              <div className="preset-colors">
                {Object.keys(preset.blend).map(id => (
                  <i
                    key={id}
                    style={{
                      background:ingredients.find(
                        item => item.id===Number(id)
                      )?.color
                    }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="lab-workbench" id="lab-workbench">
          <div className="lab-mixer">
            <div className="lab-label">
              STEP 01 · COMPOSE
            </div>

            <h3>Blend your ingredients</h3>

            <p className="lab-help">
              Adjust the relative parts. Percentages
              automatically balance to 100%.
            </p>

            <div className="lab-selected">
              {selected.map(item => {
                const proportion=blend.find(
                  entry => entry.id===item.id
                )?.percentage || 0

                return (
                  <div key={item.id} className="mix-row">
                    <div className="mix-top">
                      <span className="mix-name">
                        <i style={{background:item.color}}/>
                        {item.name}
                      </span>

                      <strong>{proportion}%</strong>

                      <button
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeIngredient(item.id)}
                      >
                        <X size={16}/>
                      </button>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={weights[item.id]}
                      aria-label={`${item.name} relative parts`}
                      onChange={event => updateWeights({
                        ...weights,
                        [item.id]:Number(event.target.value)
                      })}
                      style={{accentColor:item.color}}
                    />

                    <div className="mix-info">
                      <span>{item.family} · {item.note} note</span>
                      <span>{weights[item.id]} parts</span>
                    </div>
                  </div>
                )
              })}

              {!selected.length && (
                <div className="lab-empty">
                  <FlaskConical size={35}/>
                  <p>Select ingredients below to begin.</p>
                </div>
              )}
            </div>

            <div className="lab-total">
              <span>Total composition</span>
              <strong>{blend.length?'100%':'0%'}</strong>
            </div>

            <div className="lab-composition-bar">
              {blend.map(item => (
                <span
                  key={item.id}
                  title={`${item.name} ${item.percentage}%`}
                  style={{
                    width:`${item.percentage}%`,
                    background:item.color
                  }}
                />
              ))}
            </div>

            <div className="add-ingredients">
              <div className="lab-label">ADD INGREDIENTS</div>

              <input
                className="lab-input"
                placeholder="Search ingredients…"
                value={search}
                onChange={event => setSearch(event.target.value)}
                aria-label="Search ingredients to add"
              />

              <div className="lab-options">
                {available.map(item => (
                  <button
                    key={item.id}
                    onClick={() => addIngredient(item.id)}
                  >
                    <i style={{background:item.color}}/>
                    {item.name}
                    <Plus size={13}/>
                  </button>
                ))}

                {!available.length && (
                  <p className="lab-help">
                    No additional matching ingredients.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className={created?"lab-preview finished":"lab-preview"}>
            <div className="lab-label">
              STEP 02 · PERSONALISE
            </div>

            <LabBottle
              name={name}
              color={analysis.color}
              design={design}
              filled={blend.length>0}
              key={created?'created':'preview'}
            />

            <div className="lab-designs">
              {['Maharaja','Imperial','Classic'].map(style => (
                <button
                  key={style}
                  className={design===style?'design-active':''}
                  onClick={() => setDesign(style)}
                >
                  {style}
                </button>
              ))}
            </div>

            <label className="lab-field">
              <span>PERFUME NAME</span>

              <div className="lab-name-field">
                <input
                  value={name}
                  maxLength={32}
                  placeholder="Name your creation"
                  onChange={event => setName(event.target.value)}
                />

                <button
                  disabled={!blend.length}
                  title="Generate perfume name"
                  aria-label="Generate perfume name"
                  onClick={() => setName(generateName(blend))}
                >
                  <WandSparkles size={19}/>
                </button>
              </div>
            </label>

            <label className="lab-field">
              <span>CREATED BY</span>

              <input
                className="lab-input"
                value={creator}
                maxLength={45}
                placeholder="Your name"
                onChange={event => setCreator(event.target.value)}
              />
            </label>

            <button
              className="lab-create"
              onClick={createPerfume}
              disabled={!blend.length}
            >
              {created
                ? <><Check size={19}/> Attar Created</>
                : <><Sparkles size={19}/> Create My Attar</>
              }
            </button>

            {created && (
              <div className="lab-final-actions">
                <button onClick={savePerfume}>
                  <Save size={17}/> Save
                </button>

                <button onClick={download}>
                  <Download size={17}/> Certificate
                </button>
              </div>
            )}

            {message && (
              <p className="lab-message" role="status">
                {message}
              </p>
            )}
          </div>
        </div>

        <div className="lab-analysis">
          <div className="lab-radar">
            <div className="lab-label">
              STEP 03 · FRAGRANCE ANALYSIS
            </div>

            <h3>{analysis.family}</h3>

            <p className="lab-help">
              {analysis.signature || 'Choose aromatic ingredients'}
            </p>

            <div className="radar-container">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="68%"
                  data={analysis.profile}
                >
                  <PolarGrid stroke="#d6b47855"/>

                  <PolarAngleAxis
                    dataKey="family"
                    tick={{
                      fill:'#d9c598',
                      fontSize:12
                    }}
                  />

                  <PolarRadiusAxis
                    domain={[0,100]}
                    tick={false}
                    axisLine={false}
                  />

                  <Radar
                    name="Composition"
                    dataKey="value"
                    stroke="#e4bd76"
                    fill="#d6b478"
                    fillOpacity={0.35}
                    strokeWidth={2}
                    dot={{fill:'#f0d7a0',r:4}}
                  />

                  <Tooltip
                    formatter={value => [`${value}%`,'Composition']}
                    contentStyle={{
                      background:'#0b291f',
                      border:'1px solid #d6b478',
                      color:'#e7cf9e'
                    }}
                    itemStyle={{color:'#e7cf9e'}}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="lab-family-values">
              {analysis.profile.map(item => (
                <div key={item.family}>
                  <span>{item.family}</span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="lab-pyramid">
            <div className="lab-label">
              THE FRAGRANCE PYRAMID
            </div>

            <h3>How your scent unfolds</h3>

            <p className="lab-help">
              Explore the relative distribution of your notes.
            </p>

            {analysis.notes.map((level,index) => (
              <div key={level.note} className="pyramid-level">
                <div
                  className="pyramid-shape"
                  style={{
                    width:`${55+index*22}%`,
                    background:[
                      '#d8c391',
                      '#b18b50',
                      '#805329'
                    ][index]
                  }}
                >
                  {level.note} · {level.value}%
                </div>

                <p>
                  {level.ingredients.join(' · ') ||
                    'No ingredients selected'}
                </p>

                <small>
                  {[
                    'The opening impression',
                    'The central character',
                    'The lingering foundation'
                  ][index]}
                </small>
              </div>
            ))}
          </div>
        </div>

        {saved.length>0 && (
          <div className="lab-saved">
            <div className="lab-label">YOUR COLLECTION</div>
            <h3>Saved creations</h3>

            <div className="saved-grid">
              {saved.map(item => (
                <div className="saved-card" key={item.id}>
                  <i style={{background:item.color}}/>

                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.family}</p>
                    <small>{item.creator || 'Guest Perfumer'}</small>
                  </div>

                  <button onClick={() => restore(item)}>
                    Open
                  </button>

                  <button
                    aria-label={`Delete ${item.name}`}
                    onClick={() => window.confirm('Remove '+item.name+' from your saved creations?') && storeSaved(
                      saved.filter(entry => entry.id!==item.id)
                    )}
                  >
                    <Trash2 size={16}/>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="lab-disclaimer">
          Educational fragrance simulator. Percentages describe
          virtual ingredient proportions. The radar chart groups
          ingredients by their assigned fragrance families.
          Bottle colours are artistic visualisations. These
          compositions are not tested cosmetic formulations.
        </p>
      </div>
    </section>
  )
}
