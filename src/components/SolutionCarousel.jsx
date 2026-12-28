import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import './SolutionCarousel.css'

const AUTOPLAY_MS = 3500
const SPIN_STEP_MS = 170 // pace of each slot when jumping several at once
const SWIPE_PX = 40

// Shortest signed number of slots from position `from` to card i
function stepsTo(i, from, n) {
  const d = (((i - from) % n) + n) % n
  return d > n / 2 ? d - n : d
}

// Cards shown on each side of the front one (2 on each side once there are
// 6+ images). At least one slot always stays hidden, so a card that loops
// round has somewhere out of sight to come back in from.
function sideCount(n) {
  return Math.max(1, Math.min(2, Math.floor((n - 2) / 2)))
}

// Signed slot of card i when `step` is at the front: 0 = front, +1 = first on
// the right, -1 = first on the left. The window of n slots leans toward the
// side cards are leaving by, so a card that wraps round lands on the side
// cards are arriving from instead of sliding across the back of the stage.
function slotOf(i, step, n, dir) {
  const lean = Math.floor((n - 1) / 2)
  const hi = dir > 0 ? lean : n - 1 - lean
  const o = (((i - step) % n) + n) % n
  return o > hi ? o - n : o
}

function place(el, slot, side) {
  const abs = Math.abs(slot)
  const scale = Math.max(0.35, 1 - abs * 0.16)
  el.style.transform =
    `translate3d(calc(${slot} * var(--sc-step)), calc(${abs} * var(--sc-drop)), calc(${-abs} * var(--sc-depth))) ` +
    `rotateY(${slot * -18}deg) scale(${scale})`
  el.style.zIndex = String(10 - abs)
  el.classList.toggle('is-front', slot === 0)
  el.classList.toggle('is-hidden', abs > side)
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
function subscribeReducedMotion(onChange) {
  const mq = window.matchMedia(REDUCED_MOTION)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches
const getReducedMotionOnServer = () => false

/**
 * 3D carousel: the front card is largest, the rest shrink and recede as they
 * move toward the back. Advances right-to-left on a timer, pausing while the
 * pointer or keyboard focus is on it, while it is off screen, and when the
 * visitor presses Pause. No autoplay when reduced motion is requested.
 *
 * images: [{ src, alt }]
 */
export default function SolutionCarousel({ images, label, autoplay = true }) {
  const n = images.length
  // step: the slot shown now. target: where it is heading. A jump of several
  // slots moves one at a time, so every card enters and leaves at the edges.
  // announce: the visitor made this move, so it is read out (autoplay is not).
  const [nav, setNav] = useState({ step: 0, target: 0, dir: 1, announce: false })
  const { step, target, dir } = nav
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  // auto: plays, holding while hovered or focused. stopped: visitor pressed
  // Pause. playing: visitor pressed Play, which overrides those holds.
  const [mode, setMode] = useState('auto')
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getReducedMotionOnServer)

  const rootRef = useRef(null)
  const itemRefs = useRef([])
  const lastLayout = useRef(null)
  const drag = useRef(null)
  const swallowClick = useRef(false)

  const go = useCallback((delta, announce = true) => {
    if (!delta) return
    setNav((s) => {
      const t = s.target + delta
      const d = Math.sign(t - s.step)
      if (!d) return { ...s, target: t, announce }
      // With reduced motion nothing animates, so go straight to the result
      return { step: reducedMotion ? t : s.step + d, target: t, dir: d, announce }
    })
  }, [reducedMotion])

  useEffect(() => {
    if (nav.step === nav.target) return
    const timer = setTimeout(() => {
      setNav((s) => {
        const d = Math.sign(s.target - s.step)
        return d ? { ...s, step: s.step + d, dir: d } : s
      })
    }, SPIN_STEP_MS)
    return () => clearTimeout(timer)
  }, [nav])

  // Position the cards. Done on the DOM directly because a card that wraps
  // round needs two moves in one update: a jump, without animation, to the
  // hidden slot on the side it enters from, then the animated move into place.
  useLayoutEffect(() => {
    const side = sideCount(n)
    const last = lastLayout.current
    const delta = last ? step - last.step : 0
    const slots = images.map((_, i) => slotOf(i, step, n, dir))

    itemRefs.current.forEach((el, i) => {
      if (!el) return
      const slot = slots[i]
      const wrapped = last && slot !== last.slots[i] - delta
      if (!last || wrapped) {
        const entry = !last || Math.abs(slot) > side ? slot : Math.sign(slot || dir) * (side + 1)
        el.style.transition = 'none'
        place(el, entry, side)
        void el.offsetWidth // commit the jump before turning animation back on
        el.style.transition = ''
      }
      place(el, slot, side)
    })

    lastLayout.current = { step, slots }
  }, [step, dir, n, images])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Autoplay never runs with reduced motion; otherwise it needs a visible
  // Pause control (WCAG 2.2.2). It holds while hovered or focused, unless the
  // visitor pressed Play.
  const canPlay = autoplay && n > 1 && !reducedMotion
  const playing = canPlay && inView && (mode === 'playing' || (mode === 'auto' && !hovered && !focused))
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => go(1, false), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [playing, go])

  if (n === 0) return null

  const chosen = ((target % n) + n) % n // card the carousel is heading to
  const side = sideCount(n)
  const status = nav.announce && step === target ? `Image ${chosen + 1} of ${n}: ${images[chosen].alt}` : ''

  function onKeyDown(e) {
    if (e.target !== e.currentTarget) return // leave keys on the buttons alone
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  function onPointerDown(e) {
    drag.current = null // drop any drag that was released outside the carousel
    if (e.pointerType === 'mouse' && e.button !== 0) return
    // Swipes start on the stage only, so a drag over a button can't also click it
    if (e.target.closest('button')) return
    swallowClick.current = false
    drag.current = { x: e.clientX, y: e.clientY }
  }

  function onPointerUp(e) {
    const start = drag.current
    drag.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      swallowClick.current = true
      go(dx < 0 ? 1 : -1)
    }
  }

  function bringToFront(i) {
    if (swallowClick.current) {
      swallowClick.current = false
      return
    }
    go(stepsTo(i, target, n))
  }

  return (
    <section
      ref={rootRef}
      className="sc"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { drag.current = null }}
    >
      {n > 1 && (
        <>
          <button type="button" className="sc-nav sc-prev" aria-label="Previous image" onClick={() => go(-1)}>
            <ChevronLeft size={22} strokeWidth={2.25} aria-hidden="true" />
          </button>
          <button type="button" className="sc-nav sc-next" aria-label="Next image" onClick={() => go(1)}>
            <ChevronRight size={22} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </>
      )}

      <div className="sc-stage">
        {images.map((img, i) => (
          <div
            key={img.src}
            ref={(el) => { itemRefs.current[i] = el }}
            className="sc-item"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            onClick={() => bringToFront(i)}
          >
            <div className="sc-card">
              <img
                src={img.src}
                alt={img.alt}
                draggable={false}
                loading="lazy"
                decoding="async"
                // cards out of sight at the start load after the visible ones
                fetchPriority={Math.abs(slotOf(i, 0, n, 1)) > side ? 'low' : undefined}
              />
            </div>
            <div className="sc-shadow" aria-hidden="true" />
          </div>
        ))}
      </div>

      {n > 1 && (
        <>
          <div className="sc-dots">
            {canPlay && (
              <button
                type="button"
                className="sc-toggle"
                aria-label={mode === 'stopped' ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setMode((m) => (m === 'stopped' ? 'playing' : 'stopped'))}
              >
                {mode === 'stopped'
                  ? <Play size={14} strokeWidth={2.5} aria-hidden="true" />
                  : <Pause size={14} strokeWidth={2.5} aria-hidden="true" />}
              </button>
            )}
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className={`sc-dot${i === chosen ? ' is-active' : ''}`}
                aria-label={`Show image ${i + 1} of ${n}`}
                aria-current={i === chosen ? 'true' : undefined}
                onClick={() => go(stepsTo(i, target, n))}
              />
            ))}
          </div>
          <p className="sc-status" role="status">{status}</p>
        </>
      )}
    </section>
  )
}
