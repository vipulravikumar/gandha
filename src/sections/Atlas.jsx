import { useEffect, useMemo, useState } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import {
  ArrowLeft, ArrowRight, ExternalLink,
  Compass, MapPin, Microscope,
  Sparkles, Landmark, RotateCcw
} from 'lucide-react'
import { destinations } from '../data/atlas'
import '../styles/atlas.css'

function signedArea(ring) {
  let area = 0

  for(let i=0;i<ring.length-1;i++) {
    area += ring[i][0]*ring[i+1][1]
      - ring[i+1][0]*ring[i][1]
  }

  return area/2
}

function normalizePolygon(rings) {
  return rings.map((ring,index) => {
    const isCCW = signedArea(ring)>0
    const shouldBeCCW = index>0

    return isCCW===shouldBeCCW
      ? ring
      : [...ring].reverse()
  })
}

function normalizeGeometry(geometry) {
  if(!geometry) return geometry

  if(geometry.type==='FeatureCollection') {
    return {
      ...geometry,
      features: geometry.features.map(normalizeGeometry)
    }
  }

  if(geometry.type==='Feature') {
    return {
      ...geometry,
      geometry: normalizeGeometry(geometry.geometry)
    }
  }

  if(geometry.type==='Polygon') {
    return {
      ...geometry,
      coordinates: normalizePolygon(geometry.coordinates)
    }
  }

  if(geometry.type==='MultiPolygon') {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map(normalizePolygon)
    }
  }

  return geometry
}

export default function Atlas() {
  const [map,setMap] = useState(null)
  const [selected,setSelected] = useState(0)
  const [error,setError] = useState(false)
  const [retry,setRetry] = useState(0)
  const [visited,setVisited] = useState([0])

  const current = destinations[selected]

  useEffect(() => {
    const controller = new AbortController()

    setError(false)

    fetch(`${import.meta.env.BASE_URL}maps/atlas.json`,{
      signal: controller.signal
    })
      .then(response => {
        if(!response.ok) throw new Error('Map missing')
        return response.json()
      })
      .then(data => setMap(normalizeGeometry(data)))
      .catch(err => {
        if(err.name!=='AbortError') setError(true)
      })

    return () => controller.abort()
  },[retry])

  const geography = useMemo(() => {
    if(!map) return null

    const projection = geoMercator()
      .fitExtent([[30,25],[570,610]],map)

    const path = geoPath(projection)

    return {
      outline: path(map),
      markers: destinations.map(place =>
        projection(place.coordinates)
      )
    }
  },[map])

  function choose(index) {
    setSelected(index)

    setVisited(previous =>
      previous.includes(index)
        ? previous
        : [...previous,index]
    )
  }

  const offsets = [
    [18,-9],
    [-19,-9],
    [17,-10],
    [18,-10],
    [24,16],
    [-18,-10],
    [18,15],
    [-25,18]
  ]

  return (
    <section id="atlas" className="atlas-section">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 03 · AROMATIC ATLAS
        </div>

        <h2>India through <em>fragrance</em></h2>

        <p>
          Eight destinations. Eight aromatic traditions.
          One extraordinary heritage.
        </p>
      </div>

      <div className="atlas-progress">
        <Compass size={18}/>
        <span>{visited.length} OF 8 DESTINATIONS EXPLORED</span>

        <div className="atlas-progress-track">
          <div style={{width:`${visited.length/8*100}%`}}/>
        </div>
      </div>

      <div className="atlas-layout">
        <div className="atlas-map-panel">
          <div className="atlas-map-header">
            <span>BHARAT</span>
            <span>भारत</span>
          </div>

          <div className="atlas-map-wrap">
            {!geography && !error && (
              <div className="map-loading">
                Preparing the atlas…
              </div>
            )}

            {error && (
              <div className="map-loading">
                <p>Map file unavailable.</p>

                <button onClick={() => setRetry(retry+1)}>
                  <RotateCcw size={16}/> Retry
                </button>
              </div>
            )}

            {geography && (
              <svg
                viewBox="0 0 600 640"
                className="india-map"
                aria-label="Interactive fragrance map of India"
              >
                <defs>
                  <linearGradient id="landFill"
                    x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#245846"/>
                    <stop offset="100%" stopColor="#11362b"/>
                  </linearGradient>

                  <pattern id="mapGrid"
                    width="35" height="35"
                    patternUnits="userSpaceOnUse">
                    <path
                      d="M35 0H0V35"
                      fill="none"
                      stroke="#d6b478"
                      strokeOpacity=".08"
                      strokeWidth="1"
                    />
                  </pattern>

                  <filter id="markerGlow"
                    x="-200%" y="-200%"
                    width="500%" height="500%">
                    <feGaussianBlur
                      stdDeviation="5"
                      result="glow"
                    />
                    <feMerge>
                      <feMergeNode in="glow"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <rect width="600" height="640"
                  fill="url(#mapGrid)"/>

                <path
                  d={geography.outline}
                  fill="url(#landFill)"
                  stroke="#c4a36b"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />

                <g transform="translate(513 80)">
                  <circle r="32" fill="none"
                    stroke="#cfaf72" opacity=".5"/>
                  <circle r="25" fill="none"
                    stroke="#cfaf72" opacity=".3"/>
                  <path d="M0 -24 L6 0 L0 24 L-6 0Z"
                    fill="#d9bc83"/>
                  <path d="M-22 0 L0 -5 L22 0 L0 5Z"
                    fill="#d9bc83" opacity=".7"/>
                  <text y="-42" textAnchor="middle"
                    fontSize="13" fill="#d9bc83">N</text>
                </g>

                {destinations.map((place,index) => {
                  const [x,y] = geography.markers[index]
                  const [dx,dy] = offsets[index]
                  const active = selected===index

                  return (
                    <g
                      key={place.id}
                      transform={`translate(${x} ${y})`}
                      className={`atlas-marker ${active?'active-marker':''}`}
                      onClick={() => choose(index)}
                      role="button"
                      aria-label={`Explore ${place.city}`}
                      aria-pressed={active}
                      tabIndex={0}
                      onKeyDown={event => {
                        if(event.key==='Enter'||event.key===' '){
                          event.preventDefault()
                          choose(index)
                        }
                      }}
                    >
                      <title>
                        {place.city} — {place.fragrance}
                      </title>

                      <circle r="8" fill="transparent"/>

                      {active && (
                        <circle r="11"
                          fill="none"
                          stroke="#f5d397"
                          pointerEvents="none" className="marker-pulse"/>
                      )}

                      <circle
                        r={active?8:5}
                        fill={active?'#f5d397':'#c6a564'}
                        stroke="#eacb91"
                        strokeWidth="1"
                        filter={active?'url(#markerGlow)':undefined}
                      />

                      <circle r="2" fill="#15382b"/>

                      <text
                        x={dx}
                        y={dy}
                        textAnchor={dx<0?'end':'start'}
                        fill={active?'#ffe1a3':'#e1d6bc'}
                        fontSize={active?15:13}
                        fontFamily="Georgia"
                        stroke="#09231d"
                        strokeWidth="3"
                        paintOrder="stroke"
                      >
                        {place.city}
                      </text>
                    </g>
                  )
                })}
              </svg>
            )}
          </div>

          <div className="map-footer">
            <span>
              <MapPin size={14}/>
              Select a golden marker
            </span>

            <a
              href="https://github.com/datameet/maps/tree/master/Country"
              target="_blank"
              rel="noreferrer"
            >
              DataMeet · CC0
            </a>
          </div>
        </div>

        <article className="atlas-details" key={selected}>
          <div className="atlas-detail-top">
            <div className="eyebrow">
              DESTINATION {String(selected+1).padStart(2,'0')}
            </div>

            <span
              className="atlas-color"
              style={{background:current.color}}
            />
          </div>

          <div className="atlas-native">{current.native}</div>

          <h3>{current.fragrance}</h3>

          <div className="atlas-location">
            <MapPin size={17}/>
            {current.city}, {current.state}
          </div>

          <div className="atlas-botanical">
            {current.botanical}
          </div>

          <div className="atlas-family">
            {current.family}
          </div>

          <div className="atlas-notes">
            {current.notes.map(note => (
              <span key={note}>{note}</span>
            ))}
          </div>

          <div className="atlas-topic">
            <h4><Landmark size={17}/> Cultural Heritage</h4>
            <p>{current.history}</p>
          </div>

          <div className="atlas-topic">
            <h4><Microscope size={17}/> The Science</h4>
            <p>{current.science}</p>
          </div>

          <div className="atlas-fact">
            <Sparkles size={18}/>
            <p>{current.fact}</p>
          </div>

          <a
            href={current.url}
            className="academic-link"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={14}/>
            Regional reference · {current.source}
          </a>

          <div className="atlas-controls">
            <button onClick={() =>
              choose((selected+destinations.length-1)%destinations.length)
            }>
              <ArrowLeft size={17}/> Previous
            </button>

            <span>{selected+1} / {destinations.length}</span>

            <button onClick={() =>
              choose((selected+1)%destinations.length)
            }>
              Next <ArrowRight size={17}/>
            </button>
          </div>
        </article>
      </div>

      <div className="destination-strip">
        {destinations.map((place,index) => (
          <button
            key={place.id}
            onClick={() => choose(index)}
            className={selected===index?'active-destination':''}
            aria-pressed={selected===index}
          >
            <span style={{background:place.color}}/>
            {place.city}
          </button>
        ))}
      </div>
    </section>
  )
}
