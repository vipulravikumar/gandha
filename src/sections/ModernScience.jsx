import { useState } from 'react'

import {
  Landmark,Microscope,Leaf,FlaskConical,
  Cpu,BookOpen,TreePine,Recycle,
  ExternalLink,ArrowRight,Atom,
  Droplets,Factory,CheckCircle2
} from 'lucide-react'

import {
  BarChart,Bar,XAxis,YAxis,
  CartesianGrid,Tooltip,
  ResponsiveContainer,Cell
} from 'recharts'

import results from '../data/experimentalResults.json'
import '../styles/modernScience.css'

const comparisons=[
  {
    title:'Ingredients',
    icon:Leaf,
    traditional:{
      title:'Nature as the perfumer',
      description:'Traditional Indian fragrance preparation draws on aromatic plants, flowers, roots, resins, woods and spices.',
      examples:['Sandalwood','Rose','Vetiver','Agarwood'],
      principle:'Natural aromatic mixtures'
    },
    modern:{
      title:'Molecular diversity',
      description:'Contemporary perfumery combines natural extracts with isolated and synthetic aroma molecules to create a wider range of fragrance effects.',
      examples:['Natural extracts','Synthetic musks','Aroma isolates','Aldehydes'],
      principle:'Organic and analytical chemistry'
    }
  },
  {
    title:'Extraction',
    icon:Droplets,
    traditional:{
      title:'The Deg-Bhapka system',
      description:'Aromatic materials are heated with water. Vapour travels into a cooled receiving vessel, where it condenses and fragrance transfers into carrier oil.',
      examples:['Copper vessel','Water','Heat','Cooling bath'],
      principle:'Hydrodistillation'
    },
    modern:{
      title:'Controlled extraction',
      description:'Modern production can employ steam distillation, solvent extraction, mechanical expression and supercritical carbon dioxide extraction.',
      examples:['Steam extraction','Solvent extraction','CO₂ extraction','Cold expression'],
      principle:'Separation and mass transfer'
    }
  },
  {
    title:'Carrier',
    icon:FlaskConical,
    traditional:{
      title:'Oil-based attars',
      description:'Many traditional Indian attars use sandalwood oil as a fragrance carrier. The oil absorbs aromatic compounds during production.',
      examples:['Sandalwood oil','Oil-based blends','Direct application traditions'],
      principle:'Solubility and partitioning'
    },
    modern:{
      title:'Multiple delivery systems',
      description:'Contemporary perfume formats include alcohol-based sprays, oils, solids and emulsions. The carrier influences fragrance release and evaporation.',
      examples:['Ethanol','Perfume oils','Solid perfumes','Emulsions'],
      principle:'Volatility and formulation chemistry'
    }
  },
  {
    title:'Analysis',
    icon:Microscope,
    traditional:{
      title:'Sensory expertise',
      description:'Experienced artisans evaluate fragrance character, material condition and distillation progress through observation and trained sensory judgement.',
      examples:['Smell','Observation','Experience','Material selection'],
      principle:'Empirical knowledge'
    },
    modern:{
      title:'Instrumental analysis',
      description:'Gas chromatography separates volatile compounds. Mass spectrometry assists in identifying them through characteristic ion patterns. Perfumers also continue to use sensory evaluation.',
      examples:['GC-MS','Chromatography','Reference spectra','Sensory panels'],
      principle:'Analytical chemistry'
    }
  },
  {
    title:'Production',
    icon:Factory,
    traditional:{
      title:'Artisan craftsmanship',
      description:'Traditional production relies on close supervision, seasonal raw materials and knowledge transferred through apprenticeship.',
      examples:['Small batches','Manual control','Seasonal flowers','Inherited skills'],
      principle:'Practice-based knowledge'
    },
    modern:{
      title:'Industrial precision',
      description:'Industrial production can use automated dosing, controlled temperatures, standardised materials and quality control systems.',
      examples:['Automation','Digital measurement','Batch records','Quality control'],
      principle:'Process engineering'
    }
  },
  {
    title:'Formulation',
    icon:Cpu,
    traditional:{
      title:'Gandhayukti',
      description:'The Brihat Samhita records systematic methods of choosing aromatic materials and changing their proportions to generate different perfumes.',
      examples:['16 substances','4 selections','Measured proportions','1,820 sets'],
      principle:'Combinatorial mathematics'
    },
    modern:{
      title:'Computational formulation',
      description:'Digital systems can use ingredient databases, mathematical models and recommendation algorithms to explore possible fragrance compositions.',
      examples:['Algorithms','Normalisation','Data analysis','Recommendation systems'],
      principle:'Computational thinking'
    }
  }
]

const molecules=[
  {
    name:'Santalol',
    source:'Indian Sandalwood',
    formula:'C₁₅H₂₄O',
    family:'Sesquiterpene alcohol',
    aroma:'Creamy, warm and woody',
    detail:'Alpha-santalol and beta-santalol are major contributors to the characteristic smell of Indian sandalwood oil.',
    elements:{C:15,H:24,O:1},
    color:'#d5a664'
  },
  {
    name:'Geraniol',
    source:'Rose and Palmarosa',
    formula:'C₁₀H₁₈O',
    family:'Monoterpene alcohol',
    aroma:'Rosy, sweet and floral',
    detail:'Geraniol occurs in several aromatic plants. Its presence helps explain how different botanical materials can share a rosy fragrance.',
    elements:{C:10,H:18,O:1},
    color:'#d77f93'
  },
  {
    name:'Eugenol',
    source:'Clove',
    formula:'C₁₀H₁₂O₂',
    family:'Phenylpropanoid',
    aroma:'Warm, spicy and distinctive',
    detail:'Eugenol is a major constituent of clove bud oil and contributes its recognisable spicy fragrance.',
    elements:{C:10,H:12,O:2},
    color:'#bf794a'
  },
  {
    name:'Limonene',
    source:'Orange and Lemon',
    formula:'C₁₀H₁₆',
    family:'Monoterpene hydrocarbon',
    aroma:'Bright and citrus-like',
    detail:'Limonene is abundant in many citrus peel oils. Mechanical expression can release these oils without boiling the fruit.',
    elements:{C:10,H:16,O:0},
    color:'#e5b548'
  },
  {
    name:'Menthol',
    source:'Peppermint',
    formula:'C₁₀H₂₀O',
    family:'Monoterpene alcohol',
    aroma:'Minty and cooling',
    detail:'Menthol produces a cooling sensation through interaction with cold-sensitive receptors, illustrating the difference between odour and other sensory effects.',
    elements:{C:10,H:20,O:1},
    color:'#83cbb0'
  },
  {
    name:'Safranal',
    source:'Saffron',
    formula:'C₁₀H₁₄O',
    family:'Monoterpenoid aldehyde',
    aroma:'Warm, dry and hay-like',
    detail:'Safranal contributes strongly to dried saffron aroma and develops during processing of saffron stigmas.',
    elements:{C:10,H:14,O:1},
    color:'#eb8c42'
  }
]

const sustainability=[
  {
    icon:TreePine,
    title:'Protecting Agarwood',
    text:'Agarwood-producing Aquilaria species face pressure from demand for fragrant resinous wood. Cultivation, traceability and regulated trade support conservation.',
    action:'Responsible sourcing'
  },
  {
    icon:Leaf,
    title:'Preserving Sandalwood',
    text:'Sandalwood production requires patient cultivation and responsible harvesting. Sustainable plantations can help reduce pressure on natural populations.',
    action:'Long-term cultivation'
  },
  {
    icon:Recycle,
    title:'Reducing Environmental Impact',
    text:'Both traditional and industrial processes consume resources. Improvements in heat efficiency, water circulation and material recovery can reduce waste.',
    action:'Resource efficiency'
  },
  {
    icon:BookOpen,
    title:'Preserving Traditional Knowledge',
    text:'Documenting traditional methods, supporting apprenticeships and recognising artisan contributions help maintain living fragrance traditions.',
    action:'Knowledge preservation'
  }
]

const barColors=[
  '#d6b478','#8eb7a1','#ca8290',
  '#d28b54','#88a66d','#af8261'
]

function AtomComposition({molecule}) {
  const elements=[
    {symbol:'C',name:'Carbon',color:'#b6c7ba'},
    {symbol:'H',name:'Hydrogen',color:'#e8cd93'},
    {symbol:'O',name:'Oxygen',color:'#d87d70'}
  ]

  return (
    <div className="ms-atom-composition">
      {elements.map(element=>(
        <div className="ms-element" key={element.symbol}>
          <div className="ms-element-info">
            <strong style={{color:element.color}}>
              {element.symbol}
            </strong>
            <span>{element.name}</span>
            <b>{molecule.elements[element.symbol]}</b>
          </div>

          <div className="ms-atom-dots">
            {Array.from({
              length:molecule.elements[element.symbol]
            },(_,index)=>(
              <i
                key={index}
                style={{
                  background:element.color,
                  animationDelay:`${index*.025}s`
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ModernScience() {
  const [active,setActive]=useState(0)
  const [chemical,setChemical]=useState(0)

  const item=comparisons[active]
  const molecule=molecules[chemical]

  const molecularMass=(
    molecule.elements.C*12.011+
    molecule.elements.H*1.008+
    molecule.elements.O*15.999
  ).toFixed(2)

  return (
    <section className="ms-section" id="science">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 08 · KNOWLEDGE THROUGH TIME
        </div>

        <h2>Ancient wisdom meets <em>modern science</em></h2>

        <p>
          Explore the relationship between traditional Indian
          knowledge, chemistry and computational technology.
        </p>
      </div>

      <div className="ms-container">
        <div className="ms-tabs">
          {comparisons.map((entry,index)=>{
            const Icon=entry.icon

            return (
              <button
                key={entry.title}
                className={active===index?'ms-active':''}
                onClick={()=>setActive(index)}
                aria-pressed={active===index}
              >
                <Icon size={18}/>
                {entry.title}
              </button>
            )
          })}
        </div>

        <div className="ms-comparison" key={active}>
          {['traditional','modern'].map((type,index)=>{
            const info=item[type]
            const Icon=index===0?Landmark:Microscope

            return (
              <article key={type}>
                <div className="ms-comparison-top">
                  <Icon size={36} strokeWidth={1}/>
                  <span>
                    {index===0
                      ? 'TRADITIONAL INDIAN PERFUMERY'
                      : 'CONTEMPORARY PERFUMERY'}
                  </span>
                </div>

                <h3>{info.title}</h3>

                <p>{info.description}</p>

                <div className="ms-tags">
                  {info.examples.map(example=>(
                    <span key={example}>{example}</span>
                  ))}
                </div>

                <div className="ms-principle">
                  <small>UNDERLYING PRINCIPLE</small>
                  <strong>{info.principle}</strong>
                </div>
              </article>
            )
          })}

          <div className="ms-vs">VS</div>
        </div>

        <div className="ms-observation">
          <BookOpen size={25} strokeWidth={1.2}/>

          <p>
            Traditional and contemporary methods coexist.
            Both depend on material knowledge, careful
            observation and the science of aromatic compounds.
          </p>
        </div>

        <div className="ms-subheading">
          <div className="eyebrow centered">
            INTERACTIVE CHEMISTRY EXPLORER
          </div>

          <h3>The molecules behind <em>fragrance</em></h3>

          <p>Select an aromatic compound to explore its chemical composition.</p>
        </div>

        <div className="ms-chemistry">
          <aside className="ms-molecule-list">
            {molecules.map((entry,index)=>(
              <button
                key={entry.name}
                onClick={()=>setChemical(index)}
                className={chemical===index?'molecule-active':''}
                aria-pressed={chemical===index}
              >
                <i style={{background:entry.color}}/>

                <div>
                  <strong>{entry.name}</strong>
                  <small>{entry.source}</small>
                </div>

                <ArrowRight size={16}/>
              </button>
            ))}
          </aside>

          <article className="ms-molecule-panel" key={chemical}>
            <div className="ms-molecule-header">
              <Atom size={36} strokeWidth={1}/>

              <span>CHEMICAL PROFILE</span>
            </div>

            <h3>{molecule.name}</h3>

            <div
              className="ms-formula"
              style={{color:molecule.color}}
            >
              {molecule.formula}
            </div>

            <div className="ms-properties">
              <div>
                <small>MOLAR MASS</small>
                <strong>{molecularMass} g/mol</strong>
              </div>

              <div>
                <small>CHEMICAL CLASS</small>
                <strong>{molecule.family}</strong>
              </div>
            </div>

            <AtomComposition molecule={molecule}/>

            <div className="ms-chemical-aroma">
              {molecule.aroma}
            </div>

            <p>{molecule.detail}</p>

            <a
              href={`https://pubchem.ncbi.nlm.nih.gov/#query=${encodeURIComponent(
                molecule.name==='Santalol'
                  ? 'alpha-santalol'
                  : molecule.name
              )}`}
              target="_blank"
              rel="noreferrer"
              className="academic-link"
            >
              <ExternalLink size={14}/>
              Explore compound on PubChem
            </a>

            <small className="ms-caption">
              Dots represent atom counts, not molecular bonding geometry.
            </small>
          </article>
        </div>

        <div className="ms-subheading">
          <div className="eyebrow centered">
            MATHEMATICS & COMPUTER SCIENCE
          </div>

          <h3>From combinations to <em>computation</em></h3>

          <p>
            Two different applications of mathematical thinking
            in fragrance composition.
          </p>
        </div>

        <div className="ms-mathematics">
          <article>
            <Landmark size={34} strokeWidth={1}/>

            <div className="ms-label">
              VARAHAMIHIRA · 6TH CENTURY CE
            </div>

            <h4>Ancient combinatorics</h4>

            <p>
              Choose four distinct aromatic materials from sixteen,
              without considering their order.
            </p>

            <div className="ms-equation">
              ¹⁶C₄ = 16! ÷ (4! × 12!)
            </div>

            <strong className="ms-large-number">
              1,820
            </strong>

            <small>DISTINCT INGREDIENT SETS</small>

            <a href="#manuscripts">
              Try the ancient experiment <ArrowRight size={16}/>
            </a>
          </article>

          <article>
            <Cpu size={34} strokeWidth={1}/>

            <div className="ms-label">
              GANDHA · COMPUTATIONAL MODEL
            </div>

            <h4>Modern recommendation engine</h4>

            <p>
              Enumerate every possible response path
              through the five-question preference engine.
            </p>

            <div className="ms-equation">
              {results.choices.join(' × ')}
            </div>

            <strong className="ms-large-number">
              {results.total.toLocaleString('en-IN')}
            </strong>

            <small>QUESTIONNAIRE COMBINATIONS</small>

            <a href="#perfumer">
              Try the recommendation engine <ArrowRight size={16}/>
            </a>
          </article>
        </div>

        <div className="ms-observation">
          <Microscope size={25} strokeWidth={1.2}/>

          <p>
            The ancient calculation counts ingredient selections.
            GANDHA counts questionnaire response paths.
            These quantities measure different things and
            should not be interpreted as a performance comparison.
          </p>
        </div>

        <div className="ms-results">
          <div className="ms-label">
            EXPERIMENTAL RESULTS · GANDHA
          </div>

          <h3>Testing the recommendation engine</h3>

          <p>
            Every possible questionnaire response was evaluated
            using automated tests.
          </p>

          <div className="ms-stat-grid">
            <div>
              <strong>{results.total.toLocaleString('en-IN')}</strong>
              <span>Combinations tested</span>
            </div>

            <div>
              <strong>{results.unique.toLocaleString('en-IN')}</strong>
              <span>Unique compositions</span>
            </div>

            <div>
              <strong>{results.uniqueness}%</strong>
              <span>Composition uniqueness</span>
            </div>

            <div>
              <strong>
                {((results.passed/results.total)*100).toFixed(0)}%
              </strong>
              <span>Automated tests passed</span>
            </div>
          </div>

          <div className="ms-chart">
            <h4>Recommendation distribution</h4>

            <div className="ms-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={results.distribution}
                  layout="vertical"
                  margin={{top:10,right:25,left:8,bottom:5}}
                >
                  <CartesianGrid
                    stroke="#d6b47820"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    tick={{fill:'#acbeaf',fontSize:11}}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={135}
                    tick={{fill:'#e2c995',fontSize:12}}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    cursor={{fill:'#d6b47810'}}
                    contentStyle={{
                      background:'#0a281f',
                      border:'1px solid #d6b478',
                      color:'#ead7a9'
                    }}
                    itemStyle={{color:'#ead7a9'}}
                    formatter={(value,name,props)=>[
                      `${value} (${props.payload.percentage}%)`,
                      'Recommendations'
                    ]}
                  />

                  <Bar
                    dataKey="count"
                    radius={[0,5,5,0]}
                    barSize={28}
                  >
                    {results.distribution.map((entry,index)=>(
                      <Cell
                        key={entry.name}
                        fill={barColors[index%barColors.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="ms-test-list">
            {[
              'All ingredient percentages remain within valid bounds',
              'Every generated composition totals 100%',
              'Every fragrance family distribution totals 100%',
              'Every note distribution totals 100%',
              'Identical inputs produce identical recommendations'
            ].map(test=>(
              <div key={test}>
                <CheckCircle2 size={18}/>
                <span>{test}</span>
              </div>
            ))}
          </div>

          <p className="ms-limitations">
            These results measure implementation consistency
            and diversity of generated compositions. Human
            preference accuracy, physical fragrance performance
            and commercial suitability have not been evaluated.
          </p>
        </div>

        <div className="ms-subheading">
          <div className="eyebrow centered">
            SUSTAINABILITY & CONSERVATION
          </div>

          <h3>Preserving a <em>living heritage</em></h3>

          <p>
            Protecting aromatic resources and the knowledge
            required to transform them.
          </p>
        </div>

        <div className="ms-sustainability">
          {sustainability.map(entry=>{
            const Icon=entry.icon

            return (
              <article key={entry.title}>
                <Icon size={38} strokeWidth={1}/>

                <h4>{entry.title}</h4>

                <p>{entry.text}</p>

                <span>{entry.action}</span>
              </article>
            )
          })}
        </div>

        <div className="ms-references">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229339.html"
            className="academic-link"
          >
            <ExternalLink size={14}/>
            Brihat Samhita — Gandhayukti
          </a>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7865210/"
            className="academic-link"
          >
            <ExternalLink size={14}/>
            Essential oils and fragrance compounds
          </a>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8703820/"
            className="academic-link"
          >
            <ExternalLink size={14}/>
            Agarwood chemistry and conservation
          </a>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://pubchem.ncbi.nlm.nih.gov/"
            className="academic-link"
          >
            <ExternalLink size={14}/>
            PubChem — Chemical compound database
          </a>
        </div>
      </div>
    </section>
  )
}
