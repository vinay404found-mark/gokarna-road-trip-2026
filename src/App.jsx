import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, CarFront, Check,
  CheckCircle2, ChevronDown, ChevronRight, Clock3, Compass, Copy,
  ExternalLink, Footprints, MapPin, Menu, Navigation, Route, ShieldCheck,
  Sparkles, Trees, Waves, X
} from 'lucide-react'
import { days, trip, routeStops, checklistGroups } from './data'

const mapQuery = (place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`
const routeQuery = 'https://www.google.com/maps/dir/?api=1&origin=Uppal,+Hyderabad&destination=Uppal,+Hyderabad&waypoints=Hubballi|Yana+Caves|Vibhuthi+Falls|Mirjan+Fort|Gokarna|Honnavar|Apsarakonda+Waterfalls|Murudeshwar|Jog+Falls'

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Overview', '#overview'], ['Itinerary', '#itinerary'], ['Route map', '#route'], ['Checklist', '#checklist']]
  return <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#101a17]/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <a href="#overview" className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-full border border-[#c9a878]/50 text-[#d8bd91]"><Compass size={18}/></div>
        <div><div className="font-display text-lg leading-none tracking-wide">GOKARNA<span className="text-[#c9a878]">.</span></div><div className="mt-1 text-[9px] tracking-[.28em] text-white/45">ROAD TRIP 2026</div></div>
      </a>
      <nav className="hidden items-center gap-8 md:flex">{links.map(([label, href]) => <a key={label} href={href} className="text-sm text-white/65 transition hover:text-[#d8bd91]">{label}</a>)}</nav>
      <a href={routeQuery} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#c9a878] px-4 py-2.5 text-xs font-bold text-[#18211c] transition hover:bg-[#dfc69e] sm:flex">Open navigation <ArrowUpRight size={14}/></a>
      <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-white md:hidden" aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 md:hidden">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="text-sm text-white/75">{label}</a>)}</nav>}
  </header>
}

function Hero() {
  return <section id="overview" className="relative min-h-[690px] overflow-hidden pt-24">
    <img className="absolute inset-0 h-full w-full object-cover object-center opacity-70" src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2200&q=85" alt="Ocean waves along the coast"/>
    <div className="hero-overlay absolute inset-0"/>
    <div className="relative mx-auto flex min-h-[610px] max-w-7xl flex-col justify-center px-5 pb-24 pt-20 lg:px-8">
      <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[.28em] text-[#e0c69c]"><span className="h-px w-9 bg-[#c9a878]"/> A JOURNEY THROUGH KARNATAKA</div>
      <h1 className="font-display max-w-3xl text-5xl leading-[1.04] tracking-tight sm:text-7xl lg:text-[88px]">Chasing the<br/><span className="italic text-[#d8bd91]">coastline.</span></h1>
      <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">From Hyderabad's streets to the Western Ghats, Gokarna's beaches and the mighty Jog Falls. Four days, one unforgettable road trip.</p>
      <div className="mt-9 flex flex-wrap items-center gap-3 text-xs text-white/75">
        <span className="flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2.5"><CalendarDays size={14} className="text-[#d8bd91]"/> 24—28 December 2026</span>
        <span className="flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2.5"><MapPin size={14} className="text-[#d8bd91]"/> Uppal, Hyderabad · Round trip</span>
      </div>
      <div className="mt-14 grid max-w-2xl grid-cols-3 gap-3">
        {[['≈1,689','KM TOTAL'],['04','DAYS'],['18','STOPS']].map(([n,l]) => <div key={l} className="glass rounded-2xl px-4 py-4 sm:px-5"><div className="font-display text-3xl text-[#e4cda8] sm:text-4xl">{n}</div><div className="mt-1 text-[9px] tracking-[.22em] text-white/45">{l}</div></div>)}
      </div>
    </div>
    <a href="#itinerary" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[.24em] text-white/50">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
  </section>
}

function SectionHeading({ eyebrow, title, description }) {
  return <div className="mb-10 max-w-2xl"><div className="mb-3 text-[10px] font-bold tracking-[.28em] text-[#c9a878]">{eyebrow}</div><h2 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h2>{description && <p className="mt-4 text-sm leading-6 text-white/50">{description}</p>}</div>
}

function Itinerary() {
  const [active, setActive] = useState('thu')
  const current = days.find(d => d.id === active)
  return <section id="itinerary" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="THE PLAN" title="Four days, mapped out." description="A day-by-day plan with the order of stops, estimated distances and practical notes. Times are planning targets, not guarantees."/>
    <div className="mb-7 flex flex-wrap gap-2">{days.map((d, i) => <button onClick={() => setActive(d.id)} key={d.id} className={`rounded-full border px-5 py-3 text-left transition ${active === d.id ? 'border-[#c9a878] bg-[#c9a878] text-[#18211c]' : 'border-white/10 bg-white/[.03] text-white/60 hover:border-white/30'}`}><span className="block text-[9px] font-bold tracking-[.18em]">{d.date}</span><span className="mt-1 block text-xs font-semibold">{['Travel west','Ghats & Gokarna','Beach day','Coastal return'][i]}</span></button>)}</div>
    <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#17241f] p-7 sm:p-9">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#c9a878]/10"/><div className="relative text-[10px] tracking-[.25em] text-[#c9a878]">{current.date}</div>
        <h3 className="font-display mt-4 text-3xl">{current.title}</h3><p className="mt-2 text-sm leading-6 text-white/45">{current.subtitle}</p>
        <div className="mt-9 space-y-5">
          <div className="flex items-center gap-3"><Route className="text-[#c9a878]" size={18}/><div><div className="text-xl font-semibold">{current.distance}</div><div className="text-xs text-white/40">Route distance</div></div></div>
          <div className="flex items-center gap-3"><Clock3 className="text-[#c9a878]" size={18}/><div><div className="text-sm font-medium">{current.duration}</div><div className="text-xs text-white/40">Estimated travel time</div></div></div>
          <div className="flex items-center gap-3"><MapPin className="text-[#c9a878]" size={18}/><div><div className="text-sm font-medium">{current.stay}</div><div className="text-xs text-white/40">End-of-day plan</div></div></div>
        </div>
        <a href={routeQuery} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#c9a878] px-5 py-3 text-xs font-bold text-[#18211c]">Open route in Maps <ArrowUpRight size={14}/></a>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[.025] p-6 sm:p-8">
        <div className="mb-7 flex items-center justify-between"><div className="text-xs font-semibold tracking-wider text-white/65">STOP-BY-STOP</div><span className="rounded-full bg-white/[.07] px-3 py-1 text-[10px] text-white/45">{current.stops.length} stops</span></div>
        <div className="relative space-y-0 before:absolute before:bottom-7 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[#c9a878] before:to-white/10">
          {current.stops.map((s, i) => <div key={s.name} className="relative flex gap-5 pb-7 last:pb-0">
            <div className="relative z-10 mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-[3px] border-[#101a17] bg-[#c9a878] ring-1 ring-[#c9a878]/60"/>
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-[10px] font-bold tracking-wider text-[#c9a878]">{s.time}</span><span className="text-[10px] text-white/35">{s.km}</span></div><h4 className="mt-1 text-sm font-semibold text-white/90">{s.name}</h4><p className="mt-1 max-w-xl text-xs leading-5 text-white/45">{s.detail}</p></div>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}

function RouteMap() {
  const [copied, setCopied] = useState(false)
  const copyRoute = async () => {
    try { await navigator.clipboard.writeText(routeQuery); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.open(routeQuery, '_blank') }
  }
  return <section id="route" className="border-y border-white/5 bg-[#14201b] py-24">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeading eyebrow="THE JOURNEY" title="One route. Many stories." description="Follow the trip in order from Uppal to Hubballi, across the Western Ghats, down the coast and back to Hyderabad."/>
      <div className="grid gap-8 lg:grid-cols-[1fr_.9fr]">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d1713]">
          <div className="relative h-[430px]">
            <iframe title="Trip route map" className="h-full w-full grayscale-[.55] invert-[.88] hue-rotate-[115deg] saturate-[.65] contrast-[.9]" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=73.2%2C13.0%2C80.8%2C18.8&layer=mapnik" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-[#101a17]/90 p-3 text-xs text-white/65 backdrop-blur"><span className="font-semibold text-[#d8bd91]">Map preview</span> · Use the full Google Maps route for turn-by-turn navigation and current roads.</div>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-white/10 p-4">
            <a href={routeQuery} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#c9a878] px-5 py-3 text-xs font-bold text-[#18211c]">Open full route in Google Maps <ArrowUpRight size={14}/></a>
            <button onClick={copyRoute} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs text-white/70 hover:bg-white/5"><Copy size={14}/>{copied ? 'Copied' : 'Copy link'}</button>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[.025] p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between"><span className="text-xs font-semibold tracking-wider text-white/65">ROUTE SEQUENCE</span><span className="text-[10px] text-white/35">19 markers incl. start / finish</span></div>
          <div className="max-h-[475px] space-y-0 overflow-y-auto pr-2">
            {routeStops.map(([name, type], i) => <div key={`${name}-${i}`} className="flex items-center gap-4 border-b border-white/[.06] py-3 last:border-0">
              <div className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-bold ${i === 0 || i === routeStops.length - 1 ? 'bg-[#c9a878] text-[#17211b]' : 'bg-white/[.08] text-[#d8bd91]'}`}>{i === routeStops.length - 1 ? <Check size={13}/> : i + 1}</div>
              <div className="min-w-0 flex-1"><div className="truncate text-xs font-medium text-white/85">{name}</div><div className="mt-0.5 text-[10px] text-white/35">{type}</div></div>
              <a href={mapQuery(name)} target="_blank" rel="noreferrer" aria-label={`Open ${name} in maps`} className="rounded-lg p-2 text-white/35 hover:bg-white/10 hover:text-[#d8bd91]"><Navigation size={14}/></a>
            </div>)}
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#c9a878]/20 bg-[#c9a878]/[.06] p-4 text-xs leading-5 text-white/55"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#c9a878]"/><span>Distances and ETAs are planning estimates from the route plan. Live navigation may differ due to traffic, roadworks, access roads and parking. The Sunday return is especially demanding; keep Jog Falls optional if the schedule or driver alertness is slipping.</span></div>
    </div>
  </section>
}

function Checklist() {
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gokarna-checklist') || '{}') } catch { return {} }
  })
  useEffect(() => { localStorage.setItem('gokarna-checklist', JSON.stringify(checked)) }, [checked])
  const all = checklistGroups.flatMap(g => g.items.map(item => `${g.title}:${item}`))
  const count = all.filter(k => checked[k]).length
  const toggle = (key) => setChecked(prev => ({ ...prev, [key]: !prev[key] }))
  return <section id="checklist" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="GET READY" title="The little things matter." description="Tick items off as your group gets ready. Progress is saved in this browser on this device."/>
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5">
      <div><div className="text-sm font-semibold">Preparation progress</div><div className="mt-1 text-xs text-white/40">{count} of {all.length} items completed</div></div>
      <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#c9a878] transition-all" style={{ width: `${count / all.length * 100}%` }}/></div>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {checklistGroups.map(group => <div key={group.title} className="rounded-3xl border border-white/10 bg-white/[.025] p-6">
        <h3 className="mb-5 font-display text-2xl">{group.title}</h3>
        <div className="space-y-4">{group.items.map(item => { const key = `${group.title}:${item}`; return <label key={key} className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-white/65"><input type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)} className="mt-1 h-4 w-4 accent-[#c9a878]"/><span className={checked[key] ? 'text-white/30 line-through' : ''}>{item}</span></label> })}</div>
      </div>)}
    </div>
    <p className="mt-5 text-xs text-white/35">Note: this checklist is stored locally in the current browser. It does not sync between group members unless you add a shared backend.</p>
  </section>
}

function Footer() {
  return <footer className="border-t border-white/10 bg-[#0c1411] px-5 py-9"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><div className="font-display text-xl">GOKARNA<span className="text-[#c9a878]">.</span></div><div className="mt-1 text-[10px] tracking-[.2em] text-white/35">ROAD TRIP · DECEMBER 2026</div></div><div className="text-xs text-white/35">Made for the miles, memories and people along the way.</div><a href="#overview" className="text-xs text-[#d8bd91]">Back to top ↑</a></div></footer>
}

export default function App() {
  return <div className="min-h-screen bg-[#101a17] text-[#f5f3ed]">
    <Header/><main><Hero/><Itinerary/><RouteMap/><Checklist/></main><Footer/>
  </div>
}