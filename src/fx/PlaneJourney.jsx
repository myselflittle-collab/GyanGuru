import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reduced } from '../motion.js'

// The Paper Plane of Possibility.
// Act I: a notebook sheet in the hero folds into a plane and takes off.
// Act II: the plane flies a hand-authored dotted route through the page gutters, landing on waypoints.
// Act III: over the footer it leaves the route, unfolds into a star and wakes the constellation.
const ICONS = ['📘', '🎓', 'π', '💡', '🧭', '⭐', '✏️', '🪐', '✨', '❓']

export default function PlaneJourney() {
  const host = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const page = host.current.parentElement
    const svg = host.current.querySelector('svg'), done = svg.querySelector('.pr-done'), todo = svg.querySelector('.pr-todo')
    const trail = svg.querySelector('.pr-trail'), plane = host.current.querySelector('.plane'), wps = host.current.querySelector('.wps'), maskRect = svg.querySelector('.prm')
    let L = 0, samples = [], marks = [], launched = false, finale = null
    const build = () => {
      const W = document.documentElement.clientWidth, H = page.scrollHeight, top = page.getBoundingClientRect().top + scrollY
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px'; host.current.style.height = H + 'px'; maskRect.setAttribute('width', W)
      const g = W > 1360 ? (W - 1200) / 2 - 34 : 30
      const pts = []; marks = []
      let side = 1
      document.querySelectorAll('[data-plane]').forEach((el, i) => {
        const r = el.getBoundingClientRect(), y = r.top + scrollY - top + (parseFloat(el.dataset.planeOffset) || 40)
        const want = el.dataset.plane === 'left' ? -1 : 1
        const x = want < 0 ? g : W - g
        if (pts.length && want !== side) pts.push([want < 0 ? W - g : g, y - 50], [x, y + 10])   // swoop across in the section's top padding
        else pts.push([gsap.utils.clamp(28, W - 28, x + Math.sin(i * 2.1) * 14), y])
        marks.push({ x, y: pts[pts.length - 1][1], i })
        side = want
      })
      // vertical-tangent cubics: smooth, and the curve can never swing outside its two end points' x range
      let d = `M${pts[0][0]} ${pts[0][1]}`
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], h = (y2 - y1) * 0.5
        d += ` C${x1} ${y1 + h}, ${x2} ${y2 - h}, ${x2} ${y2}`
      }
      done.setAttribute('d', d); todo.setAttribute('d', d)
      L = done.getTotalLength()
      samples = []; for (let s = 0; s <= L; s += 18) { const p = done.getPointAtLength(s); samples.push([s, p.x, p.y]) }
      marks.forEach((m) => { let best = 0, bd = 1e9; for (const [s, x, y] of samples) { const dd = (x - m.x) ** 2 + (y - m.y) ** 2; if (dd < bd) { bd = dd; best = s } } m.s = best })
      wps.innerHTML = marks.map((m, k) => `<span class="wp" style="left:${m.x}px;top:${m.y}px"><i>${ICONS[k % ICONS.length]}</i></span>`).join('')
      // footer target: the centre of the giant wordmark
      const wm = document.querySelector('.foot-mark .outline')
      const ft = document.querySelector('.foot')
      if (wm && ft) { const r = wm.getBoundingClientRect(); finale = { x: r.left + r.width * 0.62, y: r.top + scrollY - top + r.height * 0.35, yStart: ft.getBoundingClientRect().top + scrollY - top + 120 } }
      update(true)
    }
    const lenAtY = (y) => { let best = 0; for (const [s, , py] of samples) { if (py <= y) best = s; else if (py > y + 300) break } return best }
    const state = { s: 0 }
    let lastAng = 0
    const place = (s) => {
      const p = done.getPointAtLength(Math.max(1, s)), q = done.getPointAtLength(Math.max(0, s - 8))
      let ang = Math.atan2(p.y - q.y, p.x - q.x) * 180 / Math.PI
      const bank = gsap.utils.clamp(-12, 12, (ang - lastAng) * 3); lastAng = ang
      gsap.set(plane, { x: p.x - 26, y: p.y - 22, rotation: ang + bank })
      // fading 44px trail behind the plane
      const tr = []; for (let k = 0; k <= 44; k += 4) { const t = done.getPointAtLength(Math.max(0, s - k)); tr.push(`${k ? 'L' : 'M'}${t.x.toFixed(1)} ${t.y.toFixed(1)}`) }
      trail.setAttribute('d', tr.join(' ')); trail.style.opacity = host.current.classList.contains('in-finale') ? 0 : 1
      // visited route + waypoints
      maskRect.setAttribute('height', Math.max(0, p.y + 4))
      wps.querySelectorAll('.wp').forEach((w, k) => {
        const on = marks[k] && s >= marks[k].s - 6
        if (on && !w.classList.contains('on') && launched) {   // landing: 36px saffron ripple and a 4px settle
          w.classList.remove('rip'); void w.offsetWidth; w.classList.add('rip')
          gsap.fromTo(plane.querySelector('.shape'), { y: 4 }, { y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
        }
        w.classList.toggle('on', on)
      })
    }
    const update = (instant) => {
      if (!L || !launched) return
      const y = scrollY - (page.getBoundingClientRect().top + scrollY) + innerHeight * 0.62
      const target = lenAtY(y)
      const inFinale = finale && y > finale.yStart
      if (!inFinale) gsap.to(state, { s: target, duration: instant ? 0 : 0.6, ease: 'power2.out', overwrite: true, onUpdate: () => place(state.s) })
      else { gsap.killTweensOf(state); state.s = L; wps.querySelectorAll('.wp').forEach((w) => w.classList.add('on')); maskRect.setAttribute('height', svg.viewBox.baseVal.height) }
      // Act III: past the route's end the plane heads for the wordmark and becomes a star
      if (finale) {
        const k = gsap.utils.clamp(0, 1, (y - finale.yStart) / 280)
        host.current.classList.toggle('in-finale', k > 0)
        document.querySelector('.foot')?.classList.toggle('lit', k > 0.95)
        if (k > 0) {
          const end = done.getPointAtLength(L)
          gsap.to(plane, { x: gsap.utils.interpolate(end.x, finale.x, Math.min(1, k * 1.6)) - 26, y: gsap.utils.interpolate(end.y, finale.y, Math.min(1, k * 1.6)) - 22, rotation: gsap.utils.interpolate(lastAng, 0, k), duration: 0.5, overwrite: true })
          gsap.to(plane.querySelector('.shape'), { scaleY: k < 0.5 ? 1 : 1 - (k - 0.5) * 2, opacity: k < 0.65 ? 1 : 0, duration: 0.3, overwrite: true })
          gsap.to(plane.querySelector('.star'), { scale: k < 0.6 ? 0 : (k - 0.6) / 0.4, rotation: k * 90, opacity: k < 0.6 ? 0 : 1, duration: 0.3, overwrite: true })
          gsap.to(plane.querySelector('.pulse'), { scale: k > 0.8 ? 0.3 + (k - 0.8) * 3.5 : 0, opacity: k > 0.8 ? 1 - (k - 0.8) * 3 : 0, duration: 0.3, overwrite: true })
          document.querySelector('.foot')?.dispatchEvent(new CustomEvent('awaken', { detail: { k, x: finale.x, y: finale.y - (document.querySelector('.foot').getBoundingClientRect().top + scrollY - (page.getBoundingClientRect().top + scrollY)) } }))
        } else {
          gsap.set(plane.querySelector('.shape'), { scaleY: 1, opacity: 1 }); gsap.set(plane.querySelector('.star'), { scale: 0, opacity: 0 })
        }
      }
    }
    build()
    // Act I: the sheet folds into a plane above the open book, then takes off to the route
    const art = document.querySelector('.hero-art'), pg = page.getBoundingClientRect()
    const a = art.getBoundingClientRect(), sx = a.left - pg.left + a.width * 0.5 - 22, sy = a.top - pg.top + a.height * 0.38 - 20
    const shape = plane.querySelector('.shape')
    gsap.set(plane, { x: sx, y: sy, rotation: -8 })
    gsap.set(shape, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%)', background: '#FFFDF6' })
    const start = done.getPointAtLength(0)
    const t1 = gsap.timeline({ delay: 1.1 })
    t1.to(shape, { clipPath: 'polygon(100% 50%, 0% 0%, 34% 50%, 0% 100%, 34% 50%)', background: '#FFFFFF', duration: 0.65, ease: 'power3.inOut' })
      .to(plane, { rotation: -24, duration: 0.25 }, '-=0.15')
      .to(plane, { x: (sx + start.x) / 2 + 80, y: sy - 160, rotation: 10, duration: 0.7, ease: 'power2.out' })
      .to(plane, { x: start.x - 22, y: start.y - 20, rotation: 90, duration: 0.6, ease: 'power2.inOut', onComplete: () => { launched = true; update() } })
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => update() })
    const rebuild = () => requestAnimationFrame(build)            // measure after pin spacers settle
    ScrollTrigger.addEventListener('refresh', rebuild)
    const ro = new ResizeObserver(() => ScrollTrigger.refresh()); ro.observe(page)
    return () => { st.kill(); ro.disconnect(); t1.kill(); ScrollTrigger.removeEventListener('refresh', rebuild) }
  }, [])
  return (
    <div ref={host} className="plane-journey" aria-hidden="true">
      <svg preserveAspectRatio="none"><defs><mask id="prm" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect className="prm" x="0" y="0" width="0" height="0" fill="#fff" /></mask></defs><path className="pr-todo" /><path className="pr-done" mask="url(#prm)" /><path className="pr-trail" /></svg>
      <div className="wps" />
      <div className="plane"><span className="pulse" /><span className="shape" /><svg className="star" viewBox="-20 -20 40 40"><path d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" /></svg></div>
    </div>
  )
}
