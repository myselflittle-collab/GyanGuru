import { useEffect, useRef } from 'react'
import { reduced, finePointer } from '../motion.js'

// The Knowledge Constellation: drifting nodes, academic line-art symbols and a cursor-driven graph
// that links the six nearest ideas. The paper plane's arrival (an 'awaken' event) lights it up.
const SYMBOLS = ['atom', 'bulb', 'book', 'pi', 'pencil', 'planet', 'cap']
export default function Constellation() {
  const ref = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const cv = ref.current, host = cv.parentElement, ctx = cv.getContext('2d')
    const mobile = innerWidth < 760, dpr = Math.min(mobile ? 1.25 : 1.5, devicePixelRatio || 1)
    const N = mobile ? 22 : 64, R = mobile ? 85 : 125, MAXC = mobile ? 25 : 90
    const COL = (r) => r < 0.55 ? '255,248,236' : r < 0.8 ? '200,186,255' : r < 0.95 ? '255,181,46' : '199,239,223'
    let W = 0, H = 0, raf = 0, on = false, awake = 0, wake = { x: 0, y: 0 }, last = 0
    const P = [], mouse = { x: -1e4, y: -1e4, in: false }
    const fit = () => { const r = host.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!P.length) for (let i = 0; i < N; i++) { const sp = (mobile ? 3 + Math.random() * 4 : 5 + Math.random() * 7), a = Math.random() * 6.28
        P.push({ x: Math.random() * W, y: Math.random() * H, hx: 0, hy: 0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 1 + Math.random() * (mobile ? 0.8 : 1.4), c: COL(Math.random()), o: 0.15 + Math.random() * 0.5, glow: 0, sym: i % 9 === 0 ? SYMBOLS[(i / 9) % SYMBOLS.length | 0] : null, dx: 0, dy: 0 }) } }
    fit(); const ro = new ResizeObserver(fit); ro.observe(host)
    const io = new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); raf = requestAnimationFrame(loop) } }); io.observe(host)
    const mm = (e) => { const r = host.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.in = true }
    const ml = () => { mouse.in = false; mouse.x = mouse.y = -1e4 }
    if (finePointer()) { host.addEventListener('pointermove', mm); host.addEventListener('pointerleave', ml) }
    let bookT = -1
    const aw = (e) => { if (e.detail.k > 0.92 && awake <= 0.92) bookT = performance.now(); if (e.detail.k < 0.5) bookT = -1; awake = e.detail.k; wake = { x: e.detail.x, y: e.detail.y } }
    // an open book drawn in stars, shown briefly when the plane becomes a star
    const BOOK = [[-150, 30], [-110, -40], [-50, -55], [0, -30], [50, -55], [110, -40], [150, 30], [60, 10], [0, 40], [-60, 10]]
    const BOOKL = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0], [3, 8]]
    host.addEventListener('awaken', aw)
    const drawSym = (p, a) => {
      ctx.save(); ctx.translate(p.x + p.dx, p.y + p.dy); ctx.strokeStyle = `rgba(${p.c},${a})`; ctx.lineWidth = 1.2; ctx.beginPath()
      const s = 8
      switch (p.sym) {
        case 'atom': ctx.ellipse(0, 0, s, s / 3, 0, 0, 6.28); ctx.moveTo(s, 0); ctx.ellipse(0, 0, s, s / 3, 1.05, 0, 6.28); ctx.ellipse(0, 0, s, s / 3, -1.05, 0, 6.28); break
        case 'bulb': ctx.arc(0, -2, s * 0.6, Math.PI * 0.8, Math.PI * 2.2); ctx.lineTo(2, 6); ctx.lineTo(-2, 6); ctx.closePath(); break
        case 'book': ctx.moveTo(0, -5); ctx.lineTo(-8, -7); ctx.lineTo(-8, 5); ctx.lineTo(0, 7); ctx.lineTo(8, 5); ctx.lineTo(8, -7); ctx.closePath(); ctx.moveTo(0, -5); ctx.lineTo(0, 7); break
        case 'pi': ctx.moveTo(-7, -5); ctx.lineTo(7, -5); ctx.moveTo(-3, -5); ctx.lineTo(-4, 7); ctx.moveTo(3, -5); ctx.quadraticCurveTo(2, 6, 6, 7); break
        case 'pencil': ctx.moveTo(-8, 8); ctx.lineTo(-5, 2); ctx.lineTo(5, -8); ctx.lineTo(8, -5); ctx.lineTo(-2, 5); ctx.closePath(); break
        case 'planet': ctx.arc(0, 0, 5, 0, 6.28); ctx.moveTo(10, 0); ctx.ellipse(0, 0, 10, 3, -0.4, 0, 6.28); break
        default: ctx.moveTo(-9, -2); ctx.lineTo(0, -7); ctx.lineTo(9, -2); ctx.lineTo(0, 3); ctx.closePath(); ctx.moveTo(-5, 0); ctx.lineTo(-5, 5); ctx.quadraticCurveTo(0, 8, 5, 5); ctx.lineTo(5, 0)
      }
      ctx.stroke(); ctx.restore()
    }
    const loop = (now) => {
      if (!on) return
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      ctx.clearRect(0, 0, W, H)
      for (const p of P) {
        p.x += p.vx * dt; p.y += p.vy * dt
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20
        p.d = Math.hypot(p.x - mouse.x, p.y - mouse.y)
      }
      // the six nearest ideas around the cursor are pulled ≤18px and linked
      const near = mouse.in ? P.filter((p) => p.d < 200).sort((a, b) => a.d - b.d).slice(0, 6) : []
      for (const p of P) {
        const tgt = near.includes(p)
        const k = tgt ? (1 - p.d / 200) * 18 / Math.max(1, p.d) : 0
        p.dx += ((tgt ? (mouse.x - p.x) * k : 0) - p.dx) * (tgt ? 0.12 : 0.06)
        p.dy += ((tgt ? (mouse.y - p.y) * k : 0) - p.dy) * (tgt ? 0.12 : 0.06)
        const wd = Math.hypot(p.x - wake.x, p.y - wake.y), woke = awake > 0.85 && wd < 260 + (awake - 0.85) * 1800 ? 1 : 0   // the wake spreads outward
        p.glow += ((tgt || woke ? 1 : 0) - p.glow) * 0.08
      }
      let n = 0
      ctx.lineWidth = 1
      for (let i = 0; i < P.length && n < MAXC; i++) for (let j = i + 1; j < P.length && n < MAXC; j++) {
        const a = P[i], b = P[j], d = Math.hypot(a.x + a.dx - b.x - b.dx, a.y + a.dy - b.y - b.dy)
        if (d < R) { const al = (1 - d / R) * (0.08 + Math.max(a.glow, b.glow) * 0.14); ctx.strokeStyle = `rgba(200,186,255,${Math.min(0.08 + Math.max(a.glow, b.glow) * 0.3, al * (1 + Math.max(a.glow, b.glow)))})`; ctx.beginPath(); ctx.moveTo(a.x + a.dx, a.y + a.dy); ctx.lineTo(b.x + b.dx, b.y + b.dy); ctx.stroke(); n++ }
      }
      for (const p of near) { ctx.strokeStyle = `rgba(255,181,46,${0.18 * p.glow})`; ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x + p.dx, p.y + p.dy); ctx.stroke() }
      for (const p of P) {
        const a = Math.min(1, p.o + p.glow * 0.5) * (p.y < 230 ? 0.6 : 1)   // 40% quieter behind the newsletter/nav text
        if (p.sym) { if (p.glow > 0.05) drawSym(p, 0.15 + p.glow * 0.7); else drawSym(p, 0.08) }
        ctx.fillStyle = `rgba(${p.c},${a})`; ctx.beginPath(); ctx.arc(p.x + p.dx, p.y + p.dy, p.r + p.glow * 2, 0, 6.283); ctx.fill()
      }
      if (bookT > 0) {
        const t = (now - bookT) / 3300
        if (t < 1) {
          const a = t < 0.25 ? t / 0.25 : t > 0.75 ? (1 - t) / 0.25 : 1, sc = 0.9 + t * 0.15, cy = wake.y - 150
          ctx.lineWidth = 1.2; ctx.strokeStyle = `rgba(255,214,140,${0.55 * a})`; ctx.beginPath()
          for (const [i, j] of BOOKL) { const [x1, y1] = BOOK[i], [x2, y2] = BOOK[j]; ctx.moveTo(wake.x + x1 * sc, cy + y1 * sc); ctx.lineTo(wake.x + x2 * sc, cy + y2 * sc) }
          ctx.stroke(); ctx.fillStyle = `rgba(255,236,190,${0.9 * a})`
          for (const [x, y] of BOOK) { ctx.beginPath(); ctx.arc(wake.x + x * sc, cy + y * sc, 2.6, 0, 6.283); ctx.fill() }
        }
      }
      if (awake > 0.8) { const g = ctx.createRadialGradient(wake.x, wake.y, 0, wake.x, wake.y, 160); g.addColorStop(0, `rgba(255,181,46,${0.12 * awake})`); g.addColorStop(1, 'rgba(255,181,46,0)'); ctx.fillStyle = g; ctx.fillRect(wake.x - 160, wake.y - 160, 320, 320) }
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', mm); host.removeEventListener('pointerleave', ml); host.removeEventListener('awaken', aw) }
  }, [])
  return <canvas ref={ref} className="constellation" aria-hidden="true" />
}
