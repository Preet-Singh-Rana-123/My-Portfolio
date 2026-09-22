// Web Audio API Synthesizer for Spider-Verse Comic Sound Effects
// Works reliably across all browsers without external audio asset dependencies!

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

export function playThwipSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    // Rapid pitch sweep: 900Hz down to 120Hz (Web-shooter whip)
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(850, now)
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.14)

    // Sharp snap envelope
    gain.gain.setValueAtTime(0.28, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.16)
  } catch {
    // Ignore audio autoplay restrictions
  }
}

export function playGlitchSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'square'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.setValueAtTime(740, now + 0.04)
    osc.frequency.setValueAtTime(210, now + 0.08)
    osc.frequency.setValueAtTime(980, now + 0.12)

    gain.gain.setValueAtTime(0.2, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.18)
  } catch {
    // Ignore audio restrictions
  }
}

export function playComicPop(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(540, now)
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.1)

    gain.gain.setValueAtTime(0.3, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.11)
  } catch {
    // Ignore audio restrictions
  }
}

export function playWarpSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(220, now)
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.2)
    osc.frequency.exponentialRampToValueAtTime(330, now + 0.35)

    gain.gain.setValueAtTime(0.25, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.36)
  } catch {
    // Ignore
  }
}

export function playMumbattanSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const freqs = [293.66, 369.99, 440.0, 493.88, 587.33, 659.25]
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(freq, now + idx * 0.035)

      gain.gain.setValueAtTime(0.16, now + idx * 0.035)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.22)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + idx * 0.035)
      osc.stop(now + idx * 0.035 + 0.23)
    })
  } catch {
    // Ignore
  }
}

export function playBrooklynSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime

    // 808 Sub Boom
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(160, now)
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.28)

    gain.gain.setValueAtTime(0.35, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.31)

    // Scratch chirp
    const scratch = ctx.createOscillator()
    const scratchGain = ctx.createGain()
    scratch.type = 'sawtooth'
    scratch.frequency.setValueAtTime(800, now)
    scratch.frequency.linearRampToValueAtTime(1400, now + 0.05)
    scratch.frequency.exponentialRampToValueAtTime(300, now + 0.1)

    scratchGain.gain.setValueAtTime(0.12, now)
    scratchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)

    scratch.connect(scratchGain)
    scratchGain.connect(ctx.destination)
    scratch.start(now)
    scratch.stop(now + 0.12)
  } catch {
    // Ignore
  }
}

export function playGwenDrumSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime

    // Snare punch
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(220, now)
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.1)

    gain.gain.setValueAtTime(0.3, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.13)

    // Snare wire rattle
    const rim = ctx.createOscillator()
    const rimGain = ctx.createGain()
    rim.type = 'square'
    rim.frequency.setValueAtTime(940, now)
    rim.frequency.exponentialRampToValueAtTime(240, now + 0.09)

    rimGain.gain.setValueAtTime(0.14, now)
    rimGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09)

    rim.connect(rimGain)
    rimGain.connect(ctx.destination)
    rim.start(now)
    rim.stop(now + 0.1)
  } catch {
    // Ignore
  }
}

export function playPunkDistortionSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime

    // Distorted Power Chord (E + B + Octave)
    const freqs = [82.41, 123.47, 164.81]
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(freq, now)
      osc.frequency.linearRampToValueAtTime(freq * 1.02, now + 0.08)
      osc.frequency.linearRampToValueAtTime(freq, now + 0.28)

      gain.gain.setValueAtTime(0.15, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.31)
    })
  } catch {
    // Ignore
  }
}

export function play2099TacticalSound(muted = false) {
  if (muted) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime

    // Dual laser scan chirp
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(2200, now)
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.18)

    gain.gain.setValueAtTime(0.22, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.19)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.2)

    // Digital confirm beep
    const beep = ctx.createOscillator()
    const beepGain = ctx.createGain()
    beep.type = 'sine'
    beep.frequency.setValueAtTime(1400, now + 0.1)
    beep.frequency.setValueAtTime(2100, now + 0.18)

    beepGain.gain.setValueAtTime(0.12, now + 0.1)
    beepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)

    beep.connect(beepGain)
    beepGain.connect(ctx.destination)
    beep.start(now + 0.1)
    beep.stop(now + 0.26)
  } catch {
    // Ignore
  }
}

export function playUniverseSound(universeId, muted = false) {
  if (muted) return
  switch (universeId) {
    case 'earth-50101':
      playMumbattanSound(muted)
      break
    case 'earth-65':
      playGwenDrumSound(muted)
      break
    case 'earth-138':
      playPunkDistortionSound(muted)
      break
    case 'earth-928':
      play2099TacticalSound(muted)
      break
    case 'earth-1610':
    default:
      playBrooklynSound(muted)
      break
  }
}


