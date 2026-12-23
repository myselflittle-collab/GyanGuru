import { useState } from 'react'

const COURSES = [
  { id: 1, group: 'Exams', tag: 'Exams · Live', title: 'JEE Main + Advanced Complete Course', meta: '11 months · 3 live classes a week · Physics, Chemistry, Maths', price: 24999, tint: '#DCD7FB', big: true, icon: 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
  { id: 2, group: 'Exams', tag: 'Exams', title: 'NEET Biology Crash Course', meta: '12 weeks · Recorded + weekly tests', price: 6499, tint: '#C8F0DC', icon: 'M7 3c5 4 5 14 10 18M17 3C12 7 12 17 7 21M8 7h8M8 17h8M7 12h10' },
  { id: 3, group: 'Skills', tag: 'Skills', title: 'Python for Beginners', meta: '8 weeks · Projects included', price: 3999, tint: '#FFE2BD', icon: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16' },
  { id: 4, group: 'School', tag: 'School', title: 'Class 10 Maths Board Prep', meta: '6 months · Live + doubt chat', price: 4999, tint: '#FFD6D6', icon: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5' },
  { id: 5, group: 'Skills', tag: 'Skills', title: 'Spoken English Confidence', meta: '6 weeks · Small groups', price: 2499, tint: '#D6ECFF', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5' },
  { id: 6, group: 'Skills', tag: 'Skills · Live', title: 'Full-Stack Web Development Bootcamp', meta: '16 weeks · HTML, CSS, React, Node · Portfolio projects', price: 19999, tint: '#E6E2FB', wide: true, icon: 'M3 4h18v12H3zM8 20h8M12 16v4M7 9l2 2-2 2M12 13h4' },
]
const TABS = ['All', 'School', 'Exams', 'Skills']
const GURUS = [
  { init: 'AM', name: 'Prof. Arjun Mehta', sub: 'Physics · JEE', tint: '#E6E2FB' },
  { init: 'SP', name: 'Dr. Sneha Patnaik', sub: 'Biology · NEET', tint: '#C8F0DC' },
  { init: 'RN', name: 'Rahul Nanda', sub: 'Coding · Web development', tint: '#FFE2BD' },
]
const rupee = (n) => '₹' + n.toLocaleString('en-IN')

function Icon({ d, size = 24, w = 1.8 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
}

export default function App() {
  const [tab, setTab] = useState('All')
  const [streak, setStreak] = useState(5)
  const [sent, setSent] = useState(false)
  const shown = tab === 'All' ? COURSES : COURSES.filter((c) => c.group === tab)

  return (
    <div className="page">
      <header className="wrap top">
        <a href="#" className="brand"><span className="mark"><Icon d="M12 4l8 16H4z" size={16} w={2.4} /></span>GyanGuru</a>
        <nav className="nav"><a href="#courses">Courses</a><a href="#hero">Live batches</a><a href="#gurus">Mentors</a><a href="#demo">Results</a></nav>
        <a href="#courses" className="pill violet">Start learning</a>
      </header>

      <section id="hero" className="wrap bento">
        <div className="card dark hero">
          <span className="badge">New batches every Monday</span>
          <h1>Learn from gurus who <em>get results.</em></h1>
          <p>Live coaching and self-paced courses for school, competitive exams and job skills, with doubt-solving every day.</p>
          <div className="row"><a href="#courses" className="pill saffron">Explore courses</a><a href="#demo" className="pill ghost">Free demo class</a></div>
        </div>
        <div className="card violet-card live">
          <div>
            <span className="kicker">Live now</span>
            <h3>JEE Physics: Rotational Motion</h3>
            <small>with Prof. Arjun Mehta · Batch A</small>
          </div>
          <button className="play" aria-label="Join live class"><svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="31" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="5" /><circle cx="35" cy="35" r="31" fill="none" stroke="#FF9F1C" strokeWidth="5" strokeDasharray="140 200" strokeLinecap="round" transform="rotate(-90 35 35)" /><path d="M29 24l15 11-15 11z" fill="#fff" /></svg></button>
        </div>
        <div className="card mint">
          <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <h4>Daily doubt-solving</h4>
          <p>Ask in chat, get answers from mentors.</p>
        </div>
        <button className="card peach streak" onClick={() => setStreak((s) => (s >= 7 ? 1 : s + 1))} aria-label="Add a day to your streak">
          <div className="dots">{Array.from({ length: 7 }, (_, i) => <span key={i} className={i < streak ? 'on' : ''} />)}</div>
          <h4>Keep your streak · {streak} days</h4>
          <p>Practice tests that adapt to you. Tap to log today.</p>
        </button>
      </section>

      <section id="courses" className="wrap">
        <div className="head"><h2>Popular courses</h2>
          <div className="tabs">{TABS.map((t) => <button key={t} className={'tab' + (t === tab ? ' on' : '')} onClick={() => setTab(t)}>{t}</button>)}</div>
        </div>
        <div className="courses">
          {shown.map((c) => (
            <article key={c.id} className={'course' + (tab === 'All' && c.big ? ' big' : '') + (tab === 'All' && c.wide ? ' wide' : '')}>
              <div className="thumb" style={{ background: c.tint }}><span>{c.tag}</span><Icon d={c.icon} size={52} w={1.5} /></div>
              <h3>{c.title}</h3>
              <p>{c.meta}</p>
              <div className="course-foot"><b>{rupee(c.price)}</b><a href="#demo">View curriculum →</a></div>
            </article>
          ))}
        </div>
      </section>

      <section id="gurus" className="wrap">
        <h2>Meet your gurus</h2>
        <div className="gurus">{GURUS.map((g) => (
          <div key={g.name} className="guru"><span className="ava" style={{ background: g.tint }}>{g.init}</span><div><b>{g.name}</b><small>{g.sub}</small></div></div>
        ))}</div>
      </section>

      <section id="demo" className="wrap">
        <div className="demo">
          <div><h2>Book a free demo class</h2><p>{sent ? 'Thanks! A mentor will call you within a day. (demo)' : "Tell us what you're preparing for. A mentor will call you within a day."}</p></div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <label>Your name<input required placeholder="Name" /></label>
            <label>Preparing for<input placeholder="e.g. NEET 2027" /></label>
            <button type="submit">{sent ? 'Request sent ✓' : 'Request demo'}</button>
          </form>
        </div>
      </section>

      <footer className="foot"><div className="wrap foot-in"><b>GyanGuru</b><span>Classes 6–12 · JEE · NEET · Coding · Spoken English</span><span>A concept by Purnananda Mishra · fictional institute</span></div></footer>
    </div>
  )
}
