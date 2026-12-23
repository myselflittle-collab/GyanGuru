import { gsap, ScrollTrigger, SplitText, reduced, finePointer, startLenis, magnetic, tilt, refreshSoon } from '../motion.js'

// GyanGuru motion: energetic, springy, curious. Text moves with power4, illustrations with expo.
export function initScenes(root) {
  if (reduced()) { root.classList.add('still'); return () => {} }
  startLenis()
  document.documentElement.classList.add('gsap')
  const mm = gsap.matchMedia()
  const ctx = gsap.context(() => {
    const lines = (sel, start = 'top 95%') => root.querySelectorAll(sel).forEach((el) => {
      const s = new SplitText(el, { type: 'lines', mask: 'lines' })
      gsap.from(s.lines, { yPercent: 110, duration: 0.85, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: el, start, once: true } })
    })
    const rise = (sel, trigger, opt = {}) => gsap.from(sel, { y: 20, opacity: 0, duration: 0.6, stagger: 0.075, ease: 'power3.out', ...opt, scrollTrigger: { trigger: trigger || sel, start: 'top 95%', once: true } })

    /* 01 header */
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
    intro.from('.top .brand', { y: -16, opacity: 0, duration: 0.55 }, 0)
      .from('.top .nav a', { y: -12, opacity: 0, duration: 0.45, stagger: 0.065 }, 0.08)
      .from('.top .top-r > *', { y: -12, opacity: 0, duration: 0.45, stagger: 0.08 }, 0.4)

    /* 02 hero: kinetic type */
    intro.from('.hero .kicker', { y: 12, opacity: 0, duration: 0.4 }, 0)
    const h = new SplitText('.hero h1 .ln > span', { type: 'words' })
    intro.from(h.words, { yPercent: 115, duration: 0.85, stagger: 0.12, ease: 'power4.out' }, 0.1)
      .fromTo('.hero h1 .v span', { letterSpacing: '-0.075em' }, { letterSpacing: '-0.045em', duration: 1.1, ease: 'power3.out' }, 0.34)
      .to('.hero h1 .v .ln, .hero h1 .ln.v', { y: -6, duration: 0.18, ease: 'power2.out' }, 1.0).to('.hero h1 .ln.v', { y: 0, duration: 0.5, ease: 'back.out(3)' }, 1.18)
      .fromTo('.hero-art', { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.95, ease: 'expo.out' }, 0.35)
      .from('.hero .lead', { y: 20, opacity: 0, duration: 0.6 }, 0.5)
      .from('.hero .row > *', { y: 16, opacity: 0, duration: 0.5, stagger: 0.09 }, 0.65)
      .from('.hero .note', { opacity: 0, duration: 0.4 }, 0.8)
    const ul = root.querySelector('.hero-ul path')
    if (ul) { const L = ul.getTotalLength(); gsap.set(ul, { strokeDasharray: L, strokeDashoffset: L }); intro.to(ul, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 0.85) }
    gsap.to('.hero-art img', { y: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } })
    gsap.to('.hero-copy', { y: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } })
    if (finePointer()) {
      const img = root.querySelector('.hero-art img'), x = gsap.quickTo(img, 'x', { duration: 0.6 }), y = gsap.quickTo(img, 'y', { duration: 0.6 })
      root.querySelector('.hero')?.addEventListener('pointermove', (e) => { x((e.clientX / innerWidth - 0.5) * 20); y((e.clientY / innerHeight - 0.5) * 12) })
    }

    /* 03 live strip */
    gsap.fromTo('.live', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'power2.inOut', scrollTrigger: { trigger: '.live', start: 'top 95%', once: true } })
    rise('.live-in > *', '.live', { y: 12, duration: 0.4, stagger: 0.07, delay: 0.25 })
    gsap.fromTo('.dot-live', { scale: 1 }, { keyframes: [{ scale: 1.06 }, { scale: 1 }], duration: 0.6, delay: 0.9, scrollTrigger: { trigger: '.live', start: 'top 95%', once: true } })

    /* 04 courses */
    lines('.courses-sec .head h2')
    rise('.courses-sec .head p', '.courses-sec .head', { y: 18, duration: 0.5 })
    rise('.filters > *', '.filters', { y: 12, stagger: 0.055, duration: 0.45 })
    ScrollTrigger.batch('.course-in', { start: 'top 95%', once: true, onEnter: (b) => gsap.from(b, { y: 24, scale: 0.96, rotationX: 3, transformPerspective: 1000, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' }) })
    tilt(root.querySelector('.courses-sec'), 4.5)
    const ul2 = root.querySelector('.courses-sec .ul-wrap path')
    if (ul2) { const L = ul2.getTotalLength(); gsap.fromTo(ul2, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 0.6, delay: 0.5, scrollTrigger: { trigger: '.courses-sec', start: 'top 95%', once: true } }) }

    /* 05 learning planner: the only pinned sequence */
    lines('.route-ctl h2')
    rise('.route-ctl > *:not(h2)', '.route-sec', { x: -24, y: 0, stagger: 0.08 })
    gsap.from('.ms-list button', { y: 24, opacity: 0, stagger: 0.09, duration: 0.6, scrollTrigger: { trigger: '.route-sec', start: 'top 95%', once: true } })
    mm.add('(min-width: 1024px) and (min-height: 820px)', () => {
      const path = root.querySelector('.route-map .road')
      const L = path ? path.getTotalLength() : 0
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.route-in', start: 'top 92px', end: '+=300', pin: true, scrub: 0.7 } })
      if (path) tl.fromTo(path, { strokeDasharray: L, strokeDashoffset: L * 0.8 }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
      tl.from('.route-map .ms', { scale: 0.65, opacity: 0, stagger: 0.22, duration: 0.25, ease: 'back.out(1.4)', transformOrigin: 'center' }, 0.05)
        .from('.route-map image:not(.avatar image)', { y: 14, opacity: 0, stagger: 0.22, duration: 0.25 }, 0.1)
    })
    mm.add('(max-width: 1023px), (max-height: 819px)', () => { gsap.from('.route-map .ms', { scale: 0.65, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'back.out(1.4)', transformOrigin: 'center', scrollTrigger: { trigger: '.route-map', start: 'top 95%', once: true } }) })

    /* 06 mentors */
    lines('.mentors .head h2')
    root.querySelectorAll('.mentor').forEach((m, i) => {
      const t = gsap.timeline({ scrollTrigger: { trigger: '.mentor-grid, .mentors', start: 'top 95%', once: true }, delay: i * 0.12 })
      t.from(m.querySelector('.arch'), { scale: 0.92, opacity: 0, duration: 0.65, ease: 'power4.out' })
        .from(m.querySelector('.arch img'), { y: 70, opacity: 0, duration: 0.95, ease: 'power4.out' }, 0.1)
        .from([...m.children].slice(1), { y: 16, opacity: 0, duration: 0.45, stagger: 0.06 }, 0.4)
      gsap.to(m.querySelector('.arch img'), { y: -24, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
    })

    /* 07 progress notes: dropped onto a desk */
    lines('.wins .head h2')
    gsap.from('.win', { y: -42, rotation: (i) => [-8, 7, -6][i % 3], scale: 1.05, opacity: 0, duration: 0.85, stagger: 0.14, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.w-grid', start: 'top 95%', once: true } })
    root.querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count, from = +(el.dataset.from || 0), o = { v: from }
      gsap.to(o, { v: end, duration: 0.7, delay: 0.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: '.w-grid', start: 'top 95%', once: true } })
    })

    /* 08 learning process: a four-frame comic */
    lines('.how h2')
    root.querySelectorAll('.how-step').forEach((s, i) => {
      gsap.timeline({ scrollTrigger: { trigger: '.how-row', start: 'top 95%', once: true }, delay: i * 0.12 })
        .from(s.querySelector('img'), { y: 24, rotation: [-3, 3, -2, 2][i], scale: 0.96, opacity: 0, duration: 0.5, ease: 'power3.out' })
        .fromTo(s.querySelector('.prop'), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.35)
        .from(s.querySelector('h3'), { y: 14, opacity: 0, duration: 0.45 }, 0.1)
        .from(s.querySelectorAll('p'), { y: 10, opacity: 0, duration: 0.4 }, 0.18)
    })
    const hp = root.querySelector('.how-line path')
    if (hp) { const L = hp.getTotalLength(); gsap.fromTo(hp, { strokeDasharray: '2 9', strokeDashoffset: 0, opacity: 0 }, { opacity: 1, duration: 0.01, scrollTrigger: { trigger: '.how-row', start: 'top 95%', once: true } }); gsap.fromTo('.how-line', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '.how-row', start: 'top 80%', end: 'center 50%', scrub: 0.6 } }) }

    /* 09 pricing + scholarship */
    gsap.fromTo('.price-card', { clipPath: 'inset(100% 0 0 0 round 24px)' }, { clipPath: 'inset(0% 0 0 0 round 24px)', duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.pricing', start: 'top 95%', once: true } })
    gsap.from('.price-card > *', { yPercent: 40, opacity: 0, duration: 0.7, stagger: 0.07, delay: 0.25, ease: 'power3.out', scrollTrigger: { trigger: '.pricing', start: 'top 95%', once: true } })
    gsap.fromTo('.scholar', { clipPath: 'inset(4% 4% 4% 4% round 24px)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1, duration: 0.65, ease: 'power3.out', scrollTrigger: { trigger: '.pricing', start: 'top 95%', once: true } })
    gsap.from('.scholar img', { x: 48, opacity: 0, duration: 0.95, ease: 'expo.out', delay: 0.2, scrollTrigger: { trigger: '.pricing', start: 'top 95%', once: true } })
    gsap.to('.scholar img', { y: -30, ease: 'none', scrollTrigger: { trigger: '.pricing', start: 'top bottom', end: 'bottom top', scrub: 0.8 } })

    /* 10 testimonials */
    lines('.quote-sec .head h2')
    gsap.fromTo('.quote', { clipPath: 'inset(0 100% 0 0 round 24px)' }, { clipPath: 'inset(0 0% 0 0 round 24px)', duration: 0.75, ease: 'power3.inOut', scrollTrigger: { trigger: '.quote', start: 'top 95%', once: true } })
    gsap.fromTo('.q-img', { y: 40 }, { y: 0, duration: 0.85, delay: 0.25, ease: 'power3.out', scrollTrigger: { trigger: '.quote', start: 'top 95%', once: true } })

    /* 11 demo */
    lines('.demo-copy h2')
    gsap.from('.demo-form', { y: 32, rotation: 1.5, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.demo', start: 'top 95%', once: true } })
    gsap.from('.demo-copy img', { y: 40, scale: 0.96, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.demo', start: 'top 95%', once: true } })
    gsap.utils.toArray('.doodle').forEach((d, i) => gsap.to(d, { y: -25 - i * 8, ease: 'none', scrollTrigger: { trigger: '.demo', start: 'top bottom', end: 'bottom top', scrub: true } }))

    /* 12 faq */
    lines('.faq h2')
    gsap.from('.acc > *', { y: 20, opacity: 0, duration: 0.5, stagger: 0.065, scrollTrigger: { trigger: '.acc', start: 'top 95%', once: true } })

    /* 13 footer */
    gsap.from('[data-fcol]', { y: 30, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.foot', start: 'top 95%', once: true } })
    const wm = new SplitText('.foot-mark .outline', { type: 'chars', mask: 'chars' })
    gsap.from(wm.chars, { yPercent: 110, duration: 0.9, stagger: 0.065, ease: 'power4.out', scrollTrigger: { trigger: '.foot-mark', start: 'top 95%', once: true } })
    gsap.from('.foot-mark .mascot', { y: 60, rotation: 10, opacity: 0, duration: 0.8, ease: 'back.out(1.6)', delay: 0.4, scrollTrigger: { trigger: '.foot-mark', start: 'top 95%', once: true } })

    magnetic(root.querySelector('.top'), 0.12)
    // fast-scroll safeguard: when the visitor flies past, entrances speed up instead of leaving empty sections
    let fast = null
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => {
      if (Math.abs(self.getVelocity()) < 1500) return
      ctx.getTweens().forEach((t) => { if (t.isActive() && !t.scrollTrigger && !t.vars.repeat) t.timeScale(6) })
      clearTimeout(fast); fast = setTimeout(() => ctx.getTweens().forEach((t) => t.timeScale(1)), 400)
    } })
  }, root)
  refreshSoon()
  return () => { mm.revert(); ctx.revert() }
}
