// A small synthesised loop, so the demo needs no audio file.
export function createLoop() {
  const ctx = new AudioContext()
  const out = ctx.createGain()
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 256
  analyser.smoothingTimeConstant = 0.78
  out.gain.value = 0.5
  out.connect(analyser).connect(ctx.destination)

  const step = 60 / 100 / 4
  const bass = [55, 0, 0, 55, 0, 0, 65.4, 0, 49, 0, 0, 49, 0, 0, 73.4, 0]
  const keys = [440, 0, 523, 0, 0, 659, 0, 587, 0, 392, 0, 523, 0, 0, 784, 0]
  let i = 0
  let next = ctx.currentTime + 0.05

  function note(type, freq, at, length, level, endFreq) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, at)
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, at + length)
    gain.gain.setValueAtTime(level, at)
    gain.gain.exponentialRampToValueAtTime(0.001, at + length)
    osc.connect(gain).connect(out)
    osc.start(at)
    osc.stop(at + length)
  }

  function schedule() {
    // Skip missed steps if the tab was asleep.
    if (next < ctx.currentTime) next = ctx.currentTime + 0.05
    while (next < ctx.currentTime + 0.2) {
      const s = i % 16
      if (s % 4 === 0) note('sine', 140, next, 0.22, 0.8, 42)
      if (s % 4 === 2) note('square', 6200, next, 0.03, 0.03)
      if (bass[s]) note('triangle', bass[s] * 2, next, 0.32, 0.4)
      if (keys[s]) note('sine', keys[s], next, 0.5, 0.2)
      next += step
      i++
    }
  }

  schedule()
  const timer = setInterval(schedule, 60)
  const bins = new Uint8Array(analyser.frequencyBinCount)

  return {
    // Returns `count` values from 0 to 1, low notes first.
    levels(count) {
      analyser.getByteFrequencyData(bins)
      return Array.from({ length: count }, (_, n) => bins[1 + Math.round(n * 1.4)] / 255)
    },
    stop() {
      clearInterval(timer)
      ctx.close()
    },
  }
}
