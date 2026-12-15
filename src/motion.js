import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Smooth scrolling plus three gentle 3D effects:
//   data-depth="0.1"  the element drifts as it passes through the screen (parallax)
//   data-float        the element bobs slowly, as if it were hanging in the air
//   data-tilt         the element leans towards the mouse pointer
// Nothing moves when the visitor has asked for reduced motion.
export function startMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const lenis = new Lenis({ lerp: 0.085, anchors: true, wheelMultiplier: 0.9 })
  const finePointer = matchMedia('(pointer: fine)').matches
  const tilts = new Map()

  function onPointerMove(event) {
    const card = event.target.closest?.('[data-tilt]')
    for (const [el, state] of tilts) if (el !== card) state.tx = state.ty = 0
    if (!card) return
    const box = card.getBoundingClientRect()
    const state = tilts.get(card) ?? { x: 0, y: 0, tx: 0, ty: 0 }
    state.tx = ((event.clientX - box.left) / box.width - 0.5) * 2
    state.ty = ((event.clientY - box.top) / box.height - 0.5) * 2
    tilts.set(card, state)
  }
  function onPointerLeave() {
    for (const state of tilts.values()) state.tx = state.ty = 0
  }
  if (finePointer) {
    addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
  }

  let frame
  function loop(time) {
    lenis.raf(time)
    const middle = innerHeight / 2

    for (const el of document.querySelectorAll('[data-depth], [data-float]')) {
      const box = el.getBoundingClientRect()
      if (box.bottom < -200 || box.top > innerHeight + 200) continue
      const depth = Number(el.dataset.depth || 0)
      const drift = (box.top + box.height / 2 - middle) * depth
      const bob = el.hasAttribute('data-float') ? Math.sin(time / 1400 + box.left / 300) * 9 : 0
      el.style.translate = `0 ${(drift + bob).toFixed(2)}px`
    }

    for (const [el, state] of tilts) {
      state.x += (state.tx - state.x) * 0.1
      state.y += (state.ty - state.y) * 0.1
      const angle = Math.hypot(state.x, state.y) * 7
      el.style.rotate = angle < 0.02 ? '' : `${(-state.y).toFixed(3)} ${state.x.toFixed(3)} 0 ${angle.toFixed(2)}deg`
      if (angle < 0.02 && state.tx === 0 && state.ty === 0) tilts.delete(el)
    }

    frame = requestAnimationFrame(loop)
  }
  frame = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(frame)
    removeEventListener('pointermove', onPointerMove)
    document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    lenis.destroy()
  }
}
