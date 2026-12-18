import { useState, useEffect, useRef } from 'react'
import {
  Search, Heart, X, ArrowUpRight,
  Flower2, Trees, Leaf, Flame, Sprout,
  Droplets, Scale, Check, ExternalLink
} from 'lucide-react'

import { ingredients } from '../data/ingredients'
import '../styles/treasury.css'

const families = [
  'All','Woody','Floral','Spicy',
  'Earthy','Resinous','Fresh','Favourites'
]

const icons = {
  Woody: Trees,
  Floral: Flower2,
  Spicy: Flame,
  Earthy: Sprout,
  Resinous: Droplets,
  Fresh: Leaf
}

function loadFavorites() {
  try {
    const saved = JSON.parse(
      localStorage.getItem('gandha-favourites') || '[]'
    )

    return Array.isArray(saved)
      ? saved.filter(id => ingredients.some(item => item.id===id))
      : []
  } catch {
    return []
  }
}

function IngredientArt({item}) {
  const Icon = icons[item.family] || Leaf

  return (
    <div
      className="ingredient-art"
      style={{'--ingredient-color':item.color}}
    >
      <div className="ingredient-halo"/>

      <svg
        viewBox="0 0 180 180"
        className="ingredient-mandala"
        aria-hidden="true"
      >
        <circle cx="90" cy="90" r="79"
          fill="none" stroke={item.color}
          opacity=".5" strokeWidth=".7"/>

        <circle cx="90" cy="90" r="69"
          fill="none" stroke={item.color}
          strokeDasharray="2 6" opacity=".65"/>

        {Array.from({length:18},(_,i) => (
          <path
            key={i}
            transform={`rotate(${i*20} 90 90)`}
            d="M90 12 Q78 28 90 40 Q102 28 90 12Z"
            fill="none"
            stroke={item.color}
            opacity=".5"
            strokeWidth=".7"
          />
        ))}
      </svg>

      <Icon size={49} strokeWidth={1}/>
    </div>
  )
}

function Profile({item}) {
  return (
    <div className="ingredient-profile">
      <IngredientArt item={item}/>

      <div className="treasury-family">
        {item.family} · {item.note} note
      </div>

      <h3>{item.name}</h3>

      <p className="treasury-native">{item.native}</p>

      <em>{item.botanical}</em>

      <div className="profile-aroma">
        {item.aroma}
      </div>

      <div className="profile-row">
        <small>PLANT MATERIAL</small>
        <p>{item.part}</p>
      </div>

      <div className="profile-row">
        <small>EXTRACTION METHOD</small>
        <p>{item.extraction}</p>
      </div>

      <div className="profile-row">
        <small>AROMATIC COMPOUNDS</small>
        <p>{item.compounds}</p>
      </div>

      <div className="profile-row">
        <small>HERITAGE & PERFUMERY</small>
        <p>{item.heritage}</p>
      </div>
    </div>
  )
}

export default function Treasury() {
  const [search,setSearch] = useState('')
  const [family,setFamily] = useState('All')
  const [note,setNote] = useState('All notes')
  const [favorites,setFavorites] = useState(loadFavorites)
  const [compare,setCompare] = useState([])
  const [profiles,setProfiles] = useState([])
  const [limit,setLimit] = useState(8)

  const dialog = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(
        'gandha-favourites',
        JSON.stringify(favorites)
      )
    } catch {}
  },[favorites])

  useEffect(() => {
    if(profiles.length && dialog.current) {
      dialog.current.showModal()
      dialog.current.scrollTop = 0

      const previous = document.body.style.overflow
      document.body.style.overflow='hidden'

      return () => {
        document.body.style.overflow=previous
      }
    }
  },[profiles])

  function toggleFavorite(id) {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(x => x!==id)
        : [...prev,id]
    )
  }

  function toggleCompare(id) {
    setCompare(prev => {
      if(prev.includes(id)) {
        return prev.filter(x => x!==id)
      }

      if(prev.length===2) return prev

      return [...prev,id]
    })
  }

  function reset() {
    setFamily('All')
    setNote('All notes')
    setSearch('')
    setLimit(8)
  }

  function closeModal() {
    dialog.current?.close()
    setProfiles([])
  }

  const filtered = ingredients.filter(item => {
    const matchesFamily =
      family==='All' ||
      item.family===family ||
      (family==='Favourites' && favorites.includes(item.id))

    const matchesNote =
      note==='All notes' || item.note===note

    const text = [
      item.name,item.native,item.botanical,item.name==='Agarwood'?'oud':'',
      item.aroma,item.family,item.compounds,
      item.extraction,item.part
    ].join(' ').toLowerCase()

    return matchesFamily &&
      matchesNote &&
      text.includes(search.trim().toLowerCase())
  })

  const comparison = compare.map(id =>
    ingredients.find(item => item.id===id)
  )

  return (
    <section className="treasury-section" id="treasury">
      <div className="section-heading">
        <div className="eyebrow centered">
          CHAPTER 04 · THE INGREDIENT LIBRARY
        </div>

        <h2>Nature's <em>Treasury</em></h2>

        <p>
          Twenty aromatic materials. Discover the chemistry
          behind the fragrance.
        </p>
      </div>

      <div className="treasury-container">
        <div className="treasury-stats">
          <div>
            <strong>20</strong>
            <span>INGREDIENTS</span>
          </div>

          <div>
            <strong>06</strong>
            <span>SCENT FAMILIES</span>
          </div>

          <div>
            <strong>03</strong>
            <span>NOTE LEVELS</span>
          </div>

          <div>
            <strong>{String(favorites.length).padStart(2,'0')}</strong>
            <span>FAVOURITES</span>
          </div>
        </div>

        <div className="treasury-toolbar">
          <div className="ingredient-search">
            <Search size={19}/>

            <input
              placeholder="Search sandalwood, oud, smoky, eugenol…"
              value={search}
              onChange={event => {
                setSearch(event.target.value)
                setLimit(8)
              }}
              aria-label="Search ingredients"
            />

            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={17}/>
              </button>
            )}
          </div>

          <select
            value={note}
            onChange={event => {
              setNote(event.target.value)
              setLimit(8)
            }}
            aria-label="Filter by perfume note"
          >
            <option>All notes</option>
            <option>Top</option>
            <option>Heart</option>
            <option>Base</option>
          </select>
        </div>

        <div className="treasury-filters">
          {families.map(option => (
            <button
              key={option}
              className={family===option?'filter-active':''}
              onClick={() => {
                setFamily(option)
                setLimit(8)
              }}
              aria-pressed={family===option}
            >
              {option==='Favourites' && <Heart size={14}/>}
              {option}
            </button>
          ))}
        </div>

        <div className="treasury-results">
          <span>
            {filtered.length} ingredients found
          </span>

          <button onClick={reset}>Reset filters</button>
        </div>

        {compare.length>0 && (
          <div className="comparison-bar">
            <Scale size={19}/>

            <div className="comparison-names">
              {comparison.map(item => (
                <button
                  key={item.id}
                  onClick={() => toggleCompare(item.id)}
                >
                  {item.name} <X size={13}/>
                </button>
              ))}

              {compare.length===1 &&
                <span>Select another ingredient</span>
              }
            </div>

            <button
              className="comparison-launch"
              disabled={compare.length!==2}
              onClick={() => setProfiles(comparison)}
            >
              Compare {compare.length}/2
            </button>
          </div>
        )}

        <div className="treasury-grid">
          {filtered.slice(0,limit).map(item => (
            <article
              className="ingredient-card"
              key={item.id}
              style={{'--ingredient-color':item.color}}
            >
              <div className="ingredient-top">
                <span>
                  {String(item.id).padStart(2,'0')}
                </span>

                <button
                  className="favorite-button"
                  onClick={() => toggleFavorite(item.id)}
                  aria-label={`Favourite ${item.name}`}
                  aria-pressed={favorites.includes(item.id)}
                >
                  <Heart
                    size={19}
                    fill={favorites.includes(item.id)
                      ? '#d6b478'
                      : 'none'}
                  />
                </button>
              </div>

              <button
                className="ingredient-main"
                onClick={() => setProfiles([item])}
              >
                <IngredientArt item={item}/>

                <div className="treasury-family">
                  {item.family} · {item.note}
                </div>

                <h3>{item.name}</h3>

                <em>{item.botanical}</em>

                <p>{item.aroma}</p>
              </button>

              <div className="ingredient-bottom">
                <button
                  onClick={() => toggleCompare(item.id)}
                  disabled={
                    compare.length===2 &&
                    !compare.includes(item.id)
                  }
                >
                  {compare.includes(item.id)
                    ? <Check size={15}/>
                    : <Scale size={15}/>
                  }

                  {compare.includes(item.id)
                    ? 'Selected'
                    : 'Compare'
                  }
                </button>

                <button onClick={() => setProfiles([item])}>
                  Discover <ArrowUpRight size={15}/>
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length===0 && (
          <div className="treasury-empty">
            <Leaf size={40} strokeWidth={1}/>
            <h3>No matching ingredients</h3>
            <button onClick={reset}>View all ingredients</button>
          </div>
        )}

        {limit<filtered.length && (
          <button
            className="show-ingredients"
            onClick={() => setLimit(ingredients.length)}
          >
            Show all {filtered.length} ingredients
          </button>
        )}

        {limit>8 && filtered.length>8 && (
          <button
            className="show-ingredients"
            onClick={() => setLimit(8)}
          >
            Show fewer ingredients
          </button>
        )}

        <div className="treasury-references">
          <p>
            This collection includes traditional Indian aromatics
            and comparative materials from wider perfumery.
            Note classifications are illustrative. Chemical
            composition varies with origin and extraction.
          </p>

          <a
            className="academic-link"
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7865210/"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={14}/>
            Essential Oils as Natural Sources of Fragrance Compounds
          </a>

          <a
            className="academic-link"
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8703820/"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={14}/>
            Aquilaria species and agarwood chemistry
          </a>
        </div>
      </div>

      <dialog
        ref={dialog}
        className={`treasury-dialog ${
          profiles.length===2?'double-dialog':''
        }`}
        onClose={() => setProfiles([])}
        onClick={event => {
          if(event.target===dialog.current) closeModal()
        }}
        aria-label="Ingredient details"
      >
        <div className="dialog-inner">
          <div className="dialog-header">
            <span>
              {profiles.length===2
                ? 'INGREDIENT COMPARISON'
                : 'INGREDIENT PROFILE'}
            </span>

            <button onClick={closeModal} aria-label="Close">
              <X size={23}/>
            </button>
          </div>

          <div className="profiles-layout">
            {profiles.map(item => (
              <Profile key={item.id} item={item}/>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  )
}
