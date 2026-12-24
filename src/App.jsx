import { useMemo, useState } from 'react'
import { MapPin, CalendarDays, Route, Clock3, CheckCircle2, Circle, ExternalLink, Compass, CarFront, Waves, Mountain, Menu } from 'lucide-react'
import { days, checklistGroups } from './data'

const mapsUrl = 'https://www.google.com/maps/dir/Uppal,+Hyderabad/Hubballi/Yana+Caves/Vibhuthi+Falls/Mirjan+Fort/Gokarna/Honnavar/Apsarakonda/Murudeshwar/Jog+Falls/Uppal,+Hyderabad/'

function App() {
  const [activeDay, setActiveDay] = useState(0)
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gokarna-checklist-2026') || '{}') } catch { return {} }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const total = checklistGroups.reduce((n, g) => n + g.items.length, 0)
  const done = Object.values(checked).filter(Boolean).length
  const progress = Math.round(done / total * 100)
  const current = days[activeDay]

  function toggleItem(key) {
    setChecked(prev => {
      const next = { ...prev, [key]: !prev[key] }
      localStorage.setItem('gokarna-checklist-2026', JSON.stringify(next))
      return next
    })
  }

  const mapEmbed = useMemo(() => 'https://www.openstreetmap.org/export/embed.html?bbox=73.0%2C13.8%2C78.8%2C17.8&layer=mapnik', [])

  return (
    <div className="min-h-screen bg-[#101b18] text-[#f3f0e7]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#101b18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#d9b879] text-[#14201b]"><Compass size={21}/></span>
            <span><b className="block text-sm tracking-[.18em]">THE COASTAL RUN</b><small className="text-xs text-[#b5b9ad]">GOKARNA · 2026</small></span>
          </a>
          <nav className="hidden gap-7 text-sm text-[#c8c9bf] md:flex">
            <a href="#itinerary" className="hover:text-[#e6c98f]">Itinerary</a><a href="#route" className="hover:text-[#e6c98f]">Route</a><a href="#checklist" className="hover:text-[#e6c98f]">Checklist</a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu/></button>
        </div>
        {menuOpen && <nav className="flex gap-6 px-5 pb-4 text-sm md:hidden"><a href="#itinerary">Itinerary</a><a href="#route">Route</a><a href="#checklist">Checklist</a></nav>}
      </header>

      <main id="home">
        <section className="hero relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,20,17,.94),rgba(10,20,17,.58),rgba(10,20,17,.25)),url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=85')] bg-cover bg-center"/>
          <div className="mx-auto max-w-7xl px-5 py-24 md:py-36">
            <p className="mb-5 text-xs font-semibold tracking-[.35em] text-[#e4c68b]">DECEMBER 24 — 28, 2026 · ROAD TRIP</p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[1.04] md:text-7xl">Chasing the coast.<br/><i className="font-normal text-[#e4c68b]">Finding the wild.</i></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/75">From Hyderabad to the Western Ghats and the Arabian Sea — one road, a crew, and memories waiting to happen.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#itinerary" className="rounded-full bg-[#e4c68b] px-6 py-3 text-sm font-semibold text-[#17211c]">Explore the plan</a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold hover:bg-white/10">Open route in Maps <ExternalLink className="ml-2 inline" size={14}/></a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-8 md:grid-cols-4">
          {[['01,689 km','Approx. road distance'],['04 days','On the road'],['18+ stops','Coast, temples & nature'],['05:00 AM','Return deadline · Dec 28']].map(([v,l])=><div key={v} className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><b className="font-serif text-2xl text-[#e4c68b] md:text-3xl">{v}</b><p className="mt-2 text-xs text-[#aeb6aa]">{l}</p></div>)}
        </section>

        <section id="itinerary" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">THE PLAN</p><h2 className="section-title">Four days, one big journey.</h2></div><p className="max-w-md text-sm leading-6 text-[#aeb6aa]">Times and distances are planning estimates. Confirm road conditions, access and local timings before departure.</p></div>
          <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div className="space-y-2">{days.map((day,i)=><button key={day.date} onClick={()=>setActiveDay(i)} className={`w-full rounded-2xl border p-5 text-left transition ${activeDay===i?'border-[#d9b879] bg-[#d9b879]/10':'border-white/10 bg-white/[.025] hover:bg-white/[.06]'}`}><div className="flex items-center justify-between"><span className="text-xs tracking-[.2em] text-[#d9b879]">{day.date}</span><span className="text-xs text-[#aeb6aa]">DAY 0{i+1}</span></div><h3 className="mt-3 font-serif text-2xl">{day.title}</h3><p className="mt-2 text-sm text-[#aeb6aa]">{day.route}</p></button>)}</div>
            <article className="rounded-3xl border border-white/10 bg-[#192722] p-6 md:p-8">
              <div className="flex flex-wrap gap-3 text-xs text-[#d9b879]"><span className="flex items-center gap-2"><CalendarDays size={14}/>{current.date}</span><span className="flex items-center gap-2"><Route size={14}/>{current.distance}</span><span className="flex items-center gap-2"><Clock3 size={14}/>{current.duration}</span></div>
              <h3 className="mt-5 font-serif text-3xl">{current.route}</h3><p className="mt-2 text-sm text-[#aeb6aa]">Overnight: {current.stay}</p>
              <div className="mt-8 space-y-0">{current.stops.map(([name,tag,desc],i)=><div className="relative flex gap-4 border-l border-[#d9b879]/40 pb-7 pl-6 last:border-transparent last:pb-0" key={name}><span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-[#d9b879]"/><div><p className="text-xs uppercase tracking-wider text-[#d9b879]">{tag}</p><h4 className="mt-1 text-lg font-semibold">{name}</h4><p className="mt-1 max-w-xl text-sm leading-6 text-[#aeb6aa]">{desc}</p><a className="mt-2 inline-flex items-center gap-1 text-xs text-[#e4c68b] hover:underline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`} target="_blank" rel="noreferrer">Open in Maps <ExternalLink size={12}/></a></div></div>)}</div>
            </article>
          </div>
        </section>

        <section id="route" className="border-y border-white/10 bg-[#14211c] py-16">
          <div className="mx-auto max-w-7xl px-5"><p className="eyebrow">THE DRIVE</p><div className="mb-7 flex flex-wrap items-end justify-between gap-4"><h2 className="section-title">Our route, coast to coast.</h2><a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full border border-[#d9b879]/50 px-5 py-3 text-sm text-[#e4c68b]">Open full route in Google Maps <ExternalLink className="ml-2 inline" size={14}/></a></div><div className="overflow-hidden rounded-3xl border border-white/10 bg-[#1a2b25]"><iframe title="Regional map of the road trip" src={mapEmbed} className="h-[360px] w-full border-0 grayscale-[.25] invert-[.88] hue-rotate-180 md:h-[470px]" loading="lazy"/><p className="px-5 py-3 text-xs text-[#aeb6aa]">Regional map preview only. Use the Google Maps route link for turn-by-turn navigation.</p></div></div>
        </section>

        <section id="checklist" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">DON'T FORGET</p><h2 className="section-title">The trip checklist.</h2></div><div className="min-w-44"><div className="mb-2 flex justify-between text-xs text-[#aeb6aa]"><span>{done} of {total} packed</span><b className="text-[#e4c68b]">{progress}%</b></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#d9b879] transition-all" style={{width:`${progress}%`}}/></div></div></div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{checklistGroups.map((group,gi)=><div key={group.title} className="rounded-3xl border border-white/10 bg-white/[.035] p-6"><h3 className="mb-5 flex items-center gap-2 font-serif text-2xl">{gi===0?<CarFront/>:gi===1?<Mountain/>:<Waves/>}{group.title}</h3><div className="space-y-4">{group.items.map((item,ii)=>{const key=`${gi}-${ii}`;return <button key={key} onClick={()=>toggleItem(key)} className="flex w-full items-start gap-3 text-left text-sm leading-5 text-[#cbd0c5]"><span className={`mt-0.5 ${checked[key]?'text-[#d9b879]':'text-[#77847a]'}`}>{checked[key]?<CheckCircle2 size={18}/>:<Circle size={18}/>}</span><span className={checked[key]?'text-[#7f8b81] line-through':''}>{item}</span></button>})}</div></div>)}</div>
          <p className="mt-4 text-xs text-[#7f8b81]">Checklist progress is saved in this browser only; it does not sync across your friends' devices.</p>
        </section>

        <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-[#7f8b81]">MADE FOR THE CREW · GOKARNA ROAD TRIP 2026 <span className="mx-2">✦</span> DRIVE SAFE, MAKE MEMORIES.</footer>
      </main>
    </div>
  )
}
export default App
