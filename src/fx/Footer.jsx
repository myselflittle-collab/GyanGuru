import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa6'
import Constellation from './Constellation.jsx'
import { scrollToEl } from '../motion.js'

const SOCIAL = [[FaFacebookF, 'Facebook', 'https://www.facebook.com/'], [FaInstagram, 'Instagram', 'https://www.instagram.com/'], [FaXTwitter, 'X', 'https://x.com/'], [FaYoutube, 'YouTube', 'https://www.youtube.com/'], [FaLinkedinIn, 'LinkedIn', 'https://www.linkedin.com/']]
const QUICK = [['Home', '#'], ['Explore courses', '#courses'], ['Our mentors', '#mentors'], ['Learning planner', '#planner'], ['Free demo', '#demo'], ['FAQs', '#faq']]
const CATS = [['JEE preparation', 'jee'], ['NEET preparation', 'neet'], ['Board examinations', 'school'], ['Programming', 'coding'], ['Spoken English', 'english'], ['Web development', 'coding']]

export default function Footer({ Logo, art, onCategory }) {
  const [email, setEmail] = useState('')
  const [st, setSt] = useState('idle')
  const submit = (e) => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setSt('bad'); return } setSt('sending'); setTimeout(() => setSt('done'), 800) }
  return (
    <footer className="foot">
      <Constellation />
      <div className="wrap fnews" data-fcol>
        <div><h3>Good things grow from curiosity.</h3><p>{st === 'done' ? 'You’re on the list! (Demo — no emails are sent.)' : 'Study tips, new courses and a little inspiration in your inbox.'}</p></div>
        <form onSubmit={submit} noValidate>
          <label className="sr" htmlFor="ggnl">Email address</label>
          <input id="ggnl" type="email" placeholder="you@email.com" value={email} onChange={(e) => { setEmail(e.target.value); if (st !== 'done') setSt('idle') }} aria-invalid={st === 'bad'} disabled={st === 'done'} />
          <button className={'nbtn ' + st} disabled={st === 'sending' || st === 'done'}>{st === 'done' ? <><Check size={18} strokeWidth={3} /> Subscribed</> : st === 'sending' ? <span className="spin" aria-label="Subscribing" /> : 'Subscribe'}</button>
          <span className="nerr" role="alert">{st === 'bad' ? 'Please enter a valid email.' : ''}</span>
        </form>
      </div>
      <div className="wrap fgrid">
        <div className="fbrand" data-fcol>
          <a href="#" className="brand light"><Logo /><span>GyanGuru</span></a>
          <p>Live classes, expert mentors and personalised learning paths for school, competitive exams and real-world skills.</p>
          <div className="social">{SOCIAL.map(([I, l, h]) => <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={`${l} (opens in a new tab)`}><I size={17} /></a>)}</div>
        </div>
        <nav className="fcol" data-fcol aria-label="Quick links"><h4>Quick links</h4><ul>{QUICK.map(([l, h]) => <li key={l}><a className="flink" href={h}>{l}</a></li>)}</ul></nav>
        <nav className="fcol" data-fcol aria-label="Course categories"><h4>Course categories</h4><ul>{CATS.map(([l, k]) => <li key={l}><a className="flink" href="#courses" onClick={() => onCategory(k)}>{l}</a></li>)}</ul></nav>
        <div className="fcol" data-fcol>
          <h4>Visit the campus</h4>
          <address>
            <span>GyanGuru Learning Studio, 3rd floor</span><span>Janpath, Unit 3, Bhubaneswar 751001</span>
            <a className="flink" href="tel:+919437000042">+91 94370 00042</a>
            <a className="flink" href="mailto:hello@gyanguru.example">hello@gyanguru.example</a>
            <span>Mon – Sat · 9 AM – 8 PM</span>
          </address>
          <small className="fake">Fictional institute · sample contact details</small>
        </div>
      </div>
      <div className="wrap foot-mark"><span className="outline" aria-label="GyanGuru">GyanGuru</span><img className="mascot" src={art('mascot-pencil')} alt="" loading="lazy" /></div>
      <div className="wrap legal"><span>© 2026 GyanGuru · Fictional institute · Concept & art direction: Purnananda Mishra</span><div><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a><a href="#">Refund policy</a><button className="totop" aria-label="Back to top" onClick={() => scrollToEl(document.body, 0)}><ArrowUp size={17} /></button></div></div>
    </footer>
  )
}
