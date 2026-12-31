// Gentle romantic ambient chime & firework sparkle synthesizer using Web Audio API

class AmbientAudio {
  private ctx: AudioContext | null = null
  private muted = false
  private intervalId: number | null = null
  private step = 0

  // Warm romantic arpeggio in F major / D minor (pentatonic-ish dreamy progression)
  private readonly chords = [
    [261.63, 329.63, 392.0, 523.25], // Cmaj7 feel
    [220.0, 261.63, 329.63, 440.0],  // Am7
    [174.61, 220.0, 261.63, 349.23], // Fmaj7
    [196.0, 246.94, 293.66, 392.0],  // G6
  ]

  public start() {
    if (this.muted) return
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    if (this.intervalId !== null) return

    this.playNote()
    this.intervalId = window.setInterval(() => {
      if (!this.muted) this.playNote()
    }, 850)
  }

  public setMuted(mute: boolean) {
    this.muted = mute
    if (!mute) {
      this.start()
    }
  }

  public isMuted() {
    return this.muted
  }

  private playNote() {
    if (!this.ctx || this.ctx.state !== 'running') return
    const now = this.ctx.currentTime
    const chordIndex = Math.floor(this.step / 4) % this.chords.length
    const noteIndex = this.step % 4
    const freq = this.chords[chordIndex][noteIndex]
    this.step++

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6)

    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 1.65)
  }

  public playSparkle() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return
    const now = this.ctx.currentTime
    const freqs = [880, 1174.66, 1318.51, 1567.98]
    freqs.forEach((f, idx) => {
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(f, now + idx * 0.06)
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.025, now + idx * 0.06 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.55)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now + idx * 0.06)
      osc.stop(now + idx * 0.06 + 0.6)
    })
  }
}

export const ambientAudio = new AmbientAudio()
