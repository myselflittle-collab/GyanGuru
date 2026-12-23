import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, PlayCircle, Sparkles, UserRound, X } from 'lucide-react'
import { art, COURSES, FAQ, FILTERS, GOALS, MENTORS, QUOTES, rupee, STAGES, WINS } from './data.js'
import { gsap, scrollToEl } from './motion.js'
import { Flip } from 'gsap/Flip'
import { initScenes } from './fx/scenes.js'
import PlaneJourney from './fx/PlaneJourney.jsx'
import Footer from './fx/Footer.jsx'
gsap.registerPlugin(Flip)

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function Logo() {
  return (
    <svg width="38" height="34" viewBox="0 0 44 38" aria-hidden="true">
      <path d="M3 8c7-3 13-2 19 3v24c-6-5-12-6-19-3z" fill="#5B4BDB" />
      <path d="M41 8c-7-3-13-2-19 3v24c6-5 12-6 19-3z" fill="#16161D" />
      <path d="M26 21l5-6 4 4 4-7" fill="none" stroke="#FF9F1C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// hand-drawn saffron "breakthrough" underline
const Underline = ({ className }) => (
  <svg className={'uline ' + (className || '')} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
    <path d="M4 16 C 60 6, 120 20, 180 11 S 270 6, 296 13" />
  </svg>
)

// SVG route through four milestone points (viewBox 1000 x 420)
const ROUTE = 'M60 360 C 160 360, 170 250, 270 250 S 400 330, 470 220 S 560 90, 680 150 S 840 200, 900 70'
const PTS = [[270, 250], [470, 220], [680, 150], [900, 70]]

export default function App() {
  const [filter, setFilter] = useState('all')
  const [shown, setShown] = useState('all')
  const [fading, setFading] = useState(false)
  const [goal, setGoal] = useState('jee')
  const [hours, setHours] = useState(2)
  const [stage, setStage] = useState(0)
  const [q, setQ] = useState(0)
  const [faq, setFaq] = useState(0)
  const [demo, setDemo] = useState({ name: '', goal: 'JEE', slot: 'Saturday · 10:00 AM' })
  const [sent, setSent] = useState(false)
  const [card, setCard] = useState(false)
  const [detail, setDetail] = useState(null)   // course detail drawer
  const [openMod, setOpenMod] = useState(0)
  const [sending, setSending] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mbar, setMbar] = useState(false)
  const pathRef = useRef(null)
  const avRef = useRef(null)
  const lenAt = useRef([])
  const avPos = useRef(0)
  const rootRef = useRef(null)
  const flipState = useRef(null)
  useEffect(() => initScenes(rootRef.current), [])
  useLayoutEffect(() => {
    const st = flipState.current; flipState.current = null
    if (!st || reduced()) return
    Flip.from(st, { duration: 0.4, ease: 'power3.inOut', absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.06, delay: 0.1 }) })
  }, [shown])

  useEffect(() => {
    const f = () => { setScrolled(window.scrollY > 10); setMbar(window.scrollY > 700) }
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  // course filter: fade out 100ms, swap, fade in 180ms
  const pickFilter = (f) => {
    if (f === filter) return
    flipState.current = reduced() ? null : Flip.getState('.course-in')   // cards glide to their new places
    setFilter(f); setShown(f)
  }
  const list = shown === 'all' ? COURSES : COURSES.filter((c) => c.cat === shown)

  // learning route: find where each milestone sits along the path
  useLayoutEffect(() => {
    const p = pathRef.current
    if (!p) return
    const L = p.getTotalLength()
    lenAt.current = PTS.map(([x, y]) => {
      let best = 0, bd = 1e9
      for (let s = 0; s <= L; s += 4) { const pt = p.getPointAtLength(s); const d = (pt.x - x) ** 2 + (pt.y - y) ** 2; if (d < bd) { bd = d; best = s } }
      return best
    })
    place(lenAt.current[0]); avPos.current = lenAt.current[0]
  }, [])
  const place = (s) => {
    const p = pathRef.current, a = avRef.current
    if (!p || !a) return
    const pt = p.getPointAtLength(s)
    a.setAttribute('transform', `translate(${pt.x - 108} ${pt.y - 112})`)
  }
  useEffect(() => {
    const target = lenAt.current[stage]
    if (target == null) return
    const from = avPos.current
    if (reduced()) { place(target); avPos.current = target; return }
    let raf, t0
    const step = (t) => {
      if (!t0) t0 = t
      const k = Math.min(1, (t - t0) / 700)
      const e = 1 - Math.pow(1 - k, 3)
      const s = from + (target - from) * e
      place(s); avPos.current = s
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [stage])

  const G = GOALS[goal]
  const weekly = Math.round(hours * 5 * 10) / 10
  const weeksFor = (i) => Math.max(1, Math.round(G.weeks[i] * (2 / hours)))
  const totalWeeks = G.weeks.reduce((a, _, i) => a + weeksFor(i), 0)
  const goCourses = () => { pickFilter(G.cat); scrollToEl(document.getElementById('courses'), -92) }

  const submit = (e) => {
    e.preventDefault()
    if (!demo.name.trim()) return
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 700)
  }

  return (
    <div className="page" ref={rootRef}>
      <PlaneJourney />
      <a className="skip" href="#courses">Skip to courses</a>
      <header className={'top' + (scrolled ? ' scrolled' : '')}>
        <div className="wrap top-in">
          <a href="#" className="brand"><Logo /><span>GyanGuru</span></a>
          <nav className="nav" aria-label="Main"><a href="#courses">Courses</a><a href="#live">Live classes</a><a href="#mentors">Mentors</a><a href="#stories">Student stories</a></nav>
          <div className="top-r"><a href="#" className="login">Log in</a><a href="#demo" className="btn sm">Free demo <ArrowUpRight size={16} /></a></div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="kicker l1">Live learning. Real understanding.</p>
            <h1><span className="ln"><span className="l2">Big dreams.</span></span><span className="ln v"><span className="l3">Small breakthroughs.</span></span></h1>
            <Underline className="hero-ul" />
            <p className="lead l4">Every great achievement starts with that one moment when it all makes sense. Expert mentors, live classes and personalised learning paths for school, competitive exams and real-world skills.</p>
            <div className="row l5"><a href="#courses" className="btn">Find my course <ArrowUpRight size={17} /></a><a href="#demo" className="btn ghost">Try a free class</a></div>
            <p className="note l5">No payment required for your first demo.</p>
          </div>
          <div className="hero-art"><img src={art('hero')} alt="Two students and a mentor around a giant open notebook, with physics and maths drawings around them" /></div>
        </div>
      </section>

      {/* LIVE STRIP */}
      <div id="live" className="live">
        <div className="wrap live-in">
          <span className="dot-live"><i /> Live now</span>
          <b>Physics: Laws of Motion</b><span className="dim">JEE Foundation · Arjun Mehta</span>
          <a href="#demo" className="btn light sm">Join class <ArrowUpRight size={15} /></a>
          <span className="next"><Clock size={15} /> Next: NEET Biology · 6:30 PM</span>
          <span className="sample">Sample schedule</span>
        </div>
      </div>

      {/* COURSES */}
      <section id="courses" className="wrap courses-sec" data-plane="right" data-plane-offset="30">
        <div className="head">
          <div><h2>Find your next <span className="ul-wrap">breakthrough.<Underline /></span></h2><p>Prepare for an exam, strengthen your foundations or discover a skill that takes you further.</p></div>
        </div>
        <div className="filters" role="tablist" aria-label="Course categories">
          {FILTERS.map(([k, l]) => <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? 'on' : ''} onClick={() => pickFilter(k)}>{l}</button>)}
          <span className="count" aria-live="polite">{list.length} {list.length === 1 ? 'course' : 'courses'}</span>
        </div>
        <div className={'grid' + (fading ? ' fading' : '')}>
          {list.map((c, i) => (
            <div key={c.id} className="course-in" data-flip-id={c.id}><article className="course" data-tilt>
              <span className="spot" aria-hidden="true" />
              <div className="cover"><img src={c.img} alt="" loading="lazy" /><span className={'fmt ' + (c.fmt === 'Live batch' ? 'live-f' : '')}>{c.fmt}</span></div>
              <div className="c-body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <ul className="c-attr">
                  <li><CalendarDays size={14} />{c.weekly}</li>
                  <li><PlayCircle size={14} />{c.rec}</li>
                  <li><UserRound size={14} />{c.mentor}</li>
                </ul>
                <div className="c-foot"><span className="dur">{c.dur}</span><b>{rupee(c.price)}<small>{c.fee}</small></b></div>
                <button type="button" className="link" onClick={() => { setOpenMod(0); setDetail(c) }}>View curriculum <ArrowRight size={16} className="arr" /></button>
              </div>
            </article></div>
          ))}
        </div>
      </section>

      {/* LEARNING ROUTE */}
      <section id="planner" className="route-sec" data-plane="left" data-plane-offset="50">
        <div className="wrap route-in">
          <div className="route-ctl">
            <h2>Big goals need a <span className="ul-wrap">clear route.<Underline /></span></h2>
            <p>Tell us where you want to go. We’ll suggest a starting point and a learning routine.</p>
            <fieldset><legend>What are you preparing for?</legend>
              <div className="goal-chips">{Object.entries(GOALS).map(([k, g]) => <button key={k} className={goal === k ? 'on' : ''} aria-pressed={goal === k} onClick={() => { setGoal(k); setStage(0) }}>{g.label}</button>)}</div>
            </fieldset>
            <label className="slider"><span>Study time per day <b>{hours < 1 ? `${hours * 60} min` : `${hours} hr`}</b></span>
              <input type="range" min="0.5" max="4" step="0.5" value={hours} onChange={(e) => setHours(+e.target.value)} />
              <span className="ticks"><i>30 min</i><i>2 hr</i><i>4 hr</i></span>
            </label>
            <div className="route-sum" aria-live="polite"><b>Your {G.label} route</b><span>{weekly} hours across five study days a week · about {totalWeeks} weeks</span></div>
            <div className="route-btns">
              <button className="btn saffron" onClick={goCourses}>Find courses for my goal <ArrowRight size={17} className="arr" /></button>
              <button className="btn ghost" onClick={() => setCard(true)}>Get my study card</button>
            </div>
            {card && (() => { const rc = COURSES.find((x) => x.cat === G.cat) || COURSES[0]; return (
              <div className="study-card" key={goal + hours} role="status">
                <button className="sc-x" onClick={() => setCard(false)} aria-label="Close study card"><X size={16} /></button>
                <small>My study card · illustrative</small>
                <b>{G.label} in about {totalWeeks} weeks</b>
                <ul><li><Clock size={15} />{weekly} hours a week, five study days</li><li><CalendarDays size={15} />Starts with: {STAGES[0][0]}</li><li><BookOpen size={15} />Suggested course: {rc.title}</li></ul>
                <button className="link" onClick={() => { setDemo((d) => ({ ...d, goal: rc.demo })); setSent(false); scrollToEl(document.getElementById('demo'), -80) }}>Book a free demo with this plan <ArrowRight size={15} className="arr" /></button>
              </div>) })()}
            <small className="disc">Example route, not a personalised academic assessment or a guarantee of exam performance.</small>
          </div>
          <div className="route-map">
            <svg viewBox="0 0 1000 420" className="map" role="group" aria-label="Learning route with four milestones">
              <path d={ROUTE} className="road-bg" />
              <path ref={pathRef} d={ROUTE} className="road" />
              {PTS.map(([x, y], i) => (
                <g key={i} className={'ms' + (stage === i ? ' on' : '') + (stage > i ? ' done' : '')} transform={`translate(${x} ${y})`} style={{ '--d': 300 + i * 80 + 'ms' }}>
                  <image href={STAGES[i][1]} x="-52" y="-160" width="124" height="124" />
                  <circle r="18" />
                  <text y="6" textAnchor="middle">{stage > i ? '✓' : i + 1}</text>
                </g>
              ))}
              <g ref={avRef} className="avatar"><image href={art("route-avatar")} width="115" height="115" /></g>
            </svg>
            <ol className="ms-list">
              {STAGES.map(([name], i) => (
                <li key={name}>
                  <button className={stage === i ? 'on' : ''} aria-pressed={stage === i} onClick={() => setStage(i)}>
                    <span className="n">{i + 1}</span>
                    <span><b>{name}</b><small key={goal + i}>{G.steps[i]}</small><em>{weeksFor(i)} {weeksFor(i) === 1 ? 'week' : 'weeks'}</em></span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* MENTORS */}
      <section id="mentors" className="wrap mentors" data-plane="right" data-plane-offset="40">
        <div className="head"><h2>Meet the minds behind your breakthroughs.</h2><p>Great teachers don’t just know the answer. They know how to help you find it. <span className="tag">Fictional sample profiles</span></p></div>
        <div className="m-grid">
          {MENTORS.map((m, i) => (
            <article key={m.name} className="mentor">
              <div className="arch" style={{ background: m.bg }}><img src={m.img} alt={`Illustrated portrait of ${m.name}`} loading="lazy" /></div>
              <h3>{m.name}</h3><p className="m-sub">{m.sub}</p><p>{m.line}</p>
              <a href="#demo" className="link">Meet your mentor <ArrowRight size={16} className="arr" /></a>
            </article>
          ))}
        </div>
      </section>

      {/* WINS */}
      <section id="stories" className="wins" data-plane="left" data-plane-offset="40">
        <div className="wrap">
          <div className="head"><h2>Progress worth celebrating.</h2><p>Every learner has a different starting point. Every breakthrough matters. <span className="tag">Illustrative student journeys</span></p></div>
          <div className="w-grid">
            {WINS.map((w, i) => (
              <article key={w.big} className="win">
                <span className="pin" aria-hidden="true" />
                <div className="big">{/^\d+ → \d+$/.test(w.big) ? (() => { const [a, b] = w.big.split(' → '); return <>{a} <span className="arrw">→</span> <span data-count={b} data-from={a}>{a}</span></> })() : w.big}</div><small>{w.label}</small>
                <h3>{w.title}</h3><p>{w.text}</p>
                <Sparkles size={22} className="spark" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="wrap how" data-plane="right" data-plane-offset="30">
        <h2>Your next chapter starts here.</h2>
        <div className="how-row">
          <svg className="how-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M60 70 C 220 10, 330 120, 470 60 S 760 10, 870 70 S 1080 110, 1150 40" /></svg>
          {[['how-fit', 'Find your fit.', 'Choose a course that matches your goals and current level.'], ['how-mentor', 'Meet your mentor.', 'Attend a free demo and experience the teaching style.'], ['how-learn', 'Learn actively.', 'Watch, practise, ask questions and go deeper.'], ['how-improve', 'See yourself improve.', 'Review progress and celebrate your milestones.']].map(([img, t, s], i) => (
            <div key={t} className="how-step" style={{ '--d': 200 + i * 160 + 'ms' }}><div className="how-art"><img src={art(img)} alt="" loading="lazy" /><HowProp i={i} /></div><h3>{t}</h3><p>{s}</p></div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="wrap pricing" data-plane="left" data-plane-offset="20">
        <div className="price-card">
          <h2>Great education.<br />Clear pricing.</h2>
          <p className="from"><b>Self-paced courses</b> · learn any time, lifetime access</p>
          <div className="amt"><small>From</small> ₹3,999<Underline /></div>
          <p className="live-note"><b>Live batches</b> from ₹2,499 · fixed weekly classes with a mentor. Every fee is one-time; EMI on courses over ₹15,000.</p>
          <ul>{['Learn at your own pace', 'Guided lessons and exercises', 'Course-specific resources', 'Doubt support'].map((t) => <li key={t}><Check size={17} />{t}</li>)}</ul>
          <a href="#courses" className="link">View course fees <ArrowRight size={16} className="arr" /></a>
        </div>
        <div className="scholar">
          <div><h3>Potential shouldn’t have a price barrier.</h3><p>Explore scholarship opportunities and find out whether you qualify for reduced course fees.</p><a href="#faq" className="btn">Explore scholarships <ArrowUpRight size={16} /></a></div>
          <img src={art('scholar-door')} alt="" loading="lazy" />
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="wrap quote-sec" data-plane="right" data-plane-offset="30">
        <div className="head"><h2>In their own words.</h2><span className="tag">Fictional testimonial examples</span></div>
        <div className="quote">
          <img key={'p' + q} className="q-img" src={QUOTES[q].img} alt="" />
          <div className="q-body">
            <blockquote key={'q' + q}>“{QUOTES[q].q}”</blockquote>
            <p className="who">{QUOTES[q].who} · {QUOTES[q].sub}</p>
            <div className="q-nav">
              <button aria-label="Previous story" onClick={() => setQ((q + QUOTES.length - 1) % QUOTES.length)}><ChevronLeft size={20} /></button>
              {QUOTES.map((x, i) => <button key={x.who} className={'thumb' + (q === i ? ' on' : '')} aria-label={`Story from ${x.who}`} aria-pressed={q === i} onClick={() => setQ(i)}><img src={x.img} alt="" /></button>)}
              <button aria-label="Next story" onClick={() => setQ((q + 1) % QUOTES.length)}><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="demo" data-plane="left" data-plane-offset="40">
        <div className="wrap demo-in">
          <div className="demo-copy">
            <span className="doodle d1" aria-hidden="true">π</span><span className="doodle d2" aria-hidden="true">∑</span><span className="doodle d3" aria-hidden="true">E=mc²</span>
            <img src={art('demo-scene')} alt="A mentor helping a student understand a problem" loading="lazy" />
            <h2>One class could change <span className="ul-wrap">how you learn.<Underline /></span></h2>
            <p>Meet a GyanGuru mentor. Experience a real lesson. Decide if it feels right for you.</p>
            <ul>{['No payment required.', 'Choose your learning goal.', 'No obligation to enrol.'].map((t) => <li key={t}><Check size={17} />{t}</li>)}</ul>
          </div>
          <form className="demo-form" onSubmit={submit}>
            {sent ? (
              <div className="ok">
                <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" /><path d="M24 41l11 11 22-24" /></svg>
                <h3>Your free demo is reserved, {demo.name.split(' ')[0]}!</h3>
                <p>{demo.goal} · {demo.slot}. A mentor will message you the class link. (Portfolio demo — nothing is booked.)</p>
                <button type="button" className="btn ghost" onClick={() => setSent(false)}>Book another</button>
              </div>
            ) : (
              <>
                <h3>Book your free demo</h3>
                <label>Student’s first name<input required value={demo.name} onChange={(e) => setDemo({ ...demo, name: e.target.value })} placeholder="e.g. Aarav" /></label>
                <label>I’m interested in<div className="sel"><select value={demo.goal} onChange={(e) => setDemo({ ...demo, goal: e.target.value })}>{['JEE', 'NEET', 'Classes 6–12', 'Coding', 'Spoken English'].map((g) => <option key={g}>{g}</option>)}</select><ChevronDown size={16} /></div></label>
                <fieldset><legend>Preferred demo slot</legend>
                  <div className="slots">{['Saturday · 10:00 AM', 'Saturday · 4:00 PM', 'Sunday · 11:00 AM'].map((s) => <button type="button" key={s} className={demo.slot === s ? 'on' : ''} aria-pressed={demo.slot === s} onClick={() => setDemo({ ...demo, slot: s })}>{s}</button>)}</div>
                </fieldset>
                <button className="btn saffron wide" type="submit" disabled={sending}>{sending ? 'Reserving your demo…' : <>Reserve my free demo <ArrowUpRight size={17} /></>}</button>
                <small>Interactive portfolio preview. Sample slots shown.</small>
              </>
            )}
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap faq" data-plane="right" data-plane-offset="40">
        <div><h2>A few things you might be wondering.</h2><p>Can’t find your answer? Ask us during your free demo.</p></div>
        <div className="acc">
          {FAQ.map(([qq, a], i) => (
            <div key={qq} className={'acc-i' + (faq === i ? ' open' : '')}>
              <h3><button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{qq}<span className="plus" aria-hidden="true" /></button></h3>
              <div className="acc-p"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <CourseDrawer c={detail} openMod={openMod} setOpenMod={setOpenMod} onClose={() => setDetail(null)} onDemo={(c) => { setDemo((d) => ({ ...d, goal: c.demo })); setSent(false); setDetail(null); setTimeout(() => scrollToEl(document.getElementById('demo'), -80), 380) }} />
      <Footer Logo={Logo} art={art} onCategory={(k) => pickFilter(k)} />

      <div className={'mbar' + (mbar ? ' show' : '')}><a href="#courses" className="btn sm">Start learning</a><a href="#demo" className="btn ghost sm">Free demo</a></div>
    </div>
  )
}

// Course detail drawer: overview, syllabus, mentor, schedule, resources and a demo CTA wired to the form
function CourseDrawer({ c, openMod, setOpenMod, onClose, onDemo }) {
  const [shown, setShown] = useState(null)
  const panel = useRef(null), back = useRef(null)
  useEffect(() => {
    if (c) {
      setShown(c)
      requestAnimationFrame(() => {
        if (!panel.current) return
        window.__lenis?.stop()
        gsap.fromTo(back.current, { opacity: 0 }, { opacity: 1, duration: 0.18 })
        gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: reduced() ? 0 : 0.42, ease: 'power3.out' })
        gsap.from(panel.current.querySelectorAll('.syl li'), { x: 18, opacity: 0, duration: 0.3, stagger: 0.05, delay: 0.2 })
        panel.current.querySelector('.cd-x')?.focus()
      })
    } else if (shown && panel.current) {
      window.__lenis?.start()
      gsap.to(back.current, { opacity: 0, duration: 0.18 })
      gsap.to(panel.current, { xPercent: 100, duration: 0.3, ease: 'power2.in', onComplete: () => setShown(null) })
    }
  }, [c])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && c && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [c])
  if (!shown) return null
  const s = shown
  return (
    <div className="cd" role="dialog" aria-modal="true" aria-label={s.title + ' curriculum'}>
      <div className="cd-back" ref={back} onClick={onClose} />
      <aside className="cd-panel" ref={panel} data-lenis-prevent>
        <button className="cd-x" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="cd-cover"><img src={s.img} alt="" /><span className={'fmt ' + (s.fmt === 'Live batch' ? 'live-f' : '')}>{s.fmt}</span></div>
        <h3>{s.title}</h3>
        <p className="cd-lead">{s.desc}</p>
        <div className="cd-facts">
          <div><Clock size={16} /><b>{s.dur}</b><small>Duration</small></div>
          <div><CalendarDays size={16} /><b>{s.weekly}</b><small>Schedule</small></div>
          <div><PlayCircle size={16} /><b>{s.rec}</b><small>Format</small></div>
        </div>
        <h4><BookOpen size={17} /> Syllabus</h4>
        <ol className="syl">{s.syl.map((m, i) => (
          <li key={m} className={openMod === i ? 'on' : ''}><button onClick={() => setOpenMod(openMod === i ? -1 : i)} aria-expanded={openMod === i}><span>{String(i + 1).padStart(2, '0')}</span>{m}<ChevronDown size={16} /></button>
            <p>Module {i + 1} · guided lessons, worked examples and a short checkpoint quiz before you move on.</p></li>
        ))}</ol>
        <h4><UserRound size={17} /> Your mentor</h4>
        <p className="cd-mentor">{s.mentor}</p>
        <h4><Sparkles size={17} /> Included</h4>
        <ul className="cd-inc">{s.res.map((r) => <li key={r}><Check size={16} />{r}</li>)}</ul>
        <div className="cd-buy">
          <div><b>{rupee(s.price)}</b><small>{s.fee} · sample fee</small></div>
          <button className="btn" onClick={() => onDemo(s)}>Book a free demo for this course <ArrowRight size={17} /></button>
        </div>
        <p className="cd-note">Fictional course for a portfolio concept — nothing is sold or booked.</p>
      </aside>
    </div>
  )
}

// one small hand-drawn prop per comic frame: a star found, a book opening, a pencil mark, a bulb lighting up
function HowProp({ i }) {
  const P = [
    <g key="s"><path className="draw" d="M30 8 L34 22 L48 26 L34 30 L30 44 L26 30 L12 26 L26 22 Z" fill="#FFE6A6" stroke="#FFB52E" strokeWidth="2" strokeLinejoin="round" /></g>,
    <g key="b"><path className="pg l" d="M30 40 L8 34 L8 12 L30 18 Z" fill="#fff" stroke="#5B4BDB" strokeWidth="2" strokeLinejoin="round" /><path className="pg r" d="M30 40 L52 34 L52 12 L30 18 Z" fill="#fff" stroke="#5B4BDB" strokeWidth="2" strokeLinejoin="round" /></g>,
    <g key="p"><path className="draw" d="M6 38 C 12 26, 18 44, 24 32 S 36 26, 40 34 S 50 30, 54 24" fill="none" stroke="#FF9F1C" strokeWidth="3" strokeLinecap="round" /></g>,
    <g key="r"><path className="draw" d="M30 4 L30 14 M10 12 L17 19 M50 12 L43 19" fill="none" stroke="#FFB52E" strokeWidth="3" strokeLinecap="round" /><circle cx="30" cy="34" r="11" fill="#FFE6A6" stroke="#FFB52E" strokeWidth="2" /></g>,
  ]
  return <svg className={'prop prop-' + i} viewBox="0 0 60 50" aria-hidden="true">{P[i % 4]}</svg>
}
