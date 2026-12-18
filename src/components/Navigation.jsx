import { useState, useRef, useEffect } from 'react'
import {Flower2,ArrowRight,ChevronDown,ArrowUp} from 'lucide-react'

export default function Navigation({chapters,targets}) {
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('')
  const panel=useRef(null), toggle=useRef(null), bar=useRef(null)
  useEffect(()=>{
    const sections=[...document.querySelectorAll('main > section[id]')]
    function update(){
      const current=sections.filter(s=>s.getBoundingClientRect().top <= innerHeight*.32).pop()
      setActive('#'+(current?.id || 'home'))
      bar.current.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
    }
    function dismiss(e){
      if(e.key==='Escape' && toggle.current.getAttribute('aria-expanded')==='true'){
        setOpen(false)
        toggle.current.focus()
      } else if(e.type!=='keydown' && !panel.current.contains(e.target)) setOpen(false)
    }
    update()
    const events={scroll:update,resize:update,keydown:dismiss,pointerdown:dismiss,focusin:dismiss}
    for(const [key,fn] of Object.entries(events)) window.addEventListener(key,fn)
    return ()=>{for(const [key,fn] of Object.entries(events)) window.removeEventListener(key,fn)}
  },[])
  const index=targets.indexOf(active)
  return <>
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Gandha home">
        <Flower2 size={31} strokeWidth={1.1}/><div><strong>GANDHA</strong><small>गन्ध</small></div>
      </a>
      <nav aria-label="Exhibition">
        <a href="#chapters" className="wide-link">Exhibition</a>
        <div className="chapter-picker" ref={panel}>
          <button ref={toggle} aria-expanded={open} aria-controls="directory" onClick={()=>setOpen(!open)}>
            Chapters {index>=0 && <span>{chapters[index].number}</span>} <ChevronDown size={15}/>
          </button>
          <div id="directory" hidden={!open} onClick={()=>setOpen(false)}>
            <a href="#chapters">Exhibition overview</a>
            {chapters.map((c,i)=><a key={c.number} href={targets[i]} aria-current={i===index?'location':undefined}>
              <span>{c.number}</span>{c.title}
            </a>)}
            <a href="#about">About GANDHA</a>
          </div>
        </div>
        <a className="wide-link" href="#perfumer">Find your fragrance</a>
      </nav>
      <a href="#attar-lab" className="nav-cta">Create Attar <ArrowRight size={15}/></a>
      <div className="reading-line" ref={bar}/>
    </header>
    {active!=='#home' && <a className="to-top" href="#home" aria-label="Back to top"><ArrowUp size={18}/></a>}
  </>
}
