import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { EnvelopeScene } from './EnvelopeScene'
import { LetterCard } from './LetterCard'
import { StarfieldFireworksCanvas } from './StarfieldFireworksCanvas'
import { ambientAudio } from './audio'
import type { Stage } from './types'

const PHOTO_1 = './photos/photo1.jpg'

interface HoverState {
  text: string
  lang: string
  x: number
  y: number
}

export default function App() {
  const [stage, setStage] = useState<Stage>('intro')
  const [spinBoost, setSpinBoost] = useState<number>(0)
  const [muted, setMuted] = useState<boolean>(false)
  const [audioStarted, setAudioStarted] = useState<boolean>(false)
  const [runKey, setRunKey] = useState<number>(0)
  const [hoverWord, setHoverWord] = useState<HoverState | null>(null)

  const handleUserInteract = useCallback(() => {
    if (!audioStarted) {
      ambientAudio.start()
      setAudioStarted(true)
    }
  }, [audioStarted])

  const handleReplay = useCallback(() => {
    handleUserInteract()
    setStage('intro')
    setSpinBoost(0)
    setHoverWord(null)
    setRunKey((k) => k + 1)
  }, [handleUserInteract])

  const toggleSound = useCallback(() => {
    const nextMuted = !muted
    setMuted(nextMuted)
    ambientAudio.setMuted(nextMuted)
    if (!nextMuted) {
      setAudioStarted(true)
    }
  }, [muted])

  useEffect(() => {
    if (stage !== 'intro') return
    const timer = window.setTimeout(() => {
      setStage('envelope')
    }, 2400)
    return () => clearTimeout(timer)
  }, [stage, runKey])

  const handleOpenEnvelope = () => {
    handleUserInteract()
    if (stage !== 'envelope') return
    setStage('opening')
    ambientAudio.playSparkle()
    window.setTimeout(() => {
      setStage('letter')
    }, 1150)
  }

  const handleOpenGift = () => {
    handleUserInteract()
    ambientAudio.playSparkle()
    setStage('galaxy')
  }

  const handleTapGalaxy = () => {
    handleUserInteract()
    ambientAudio.playSparkle()
    setSpinBoost(2.5)
    window.setTimeout(() => {
      setStage('portrait')
    }, 550)
  }

  const handleHoverPhrase = useCallback(
    (phrase: { text: string; lang: string } | null, x: number, y: number) => {
      if (!phrase) {
        setHoverWord((prev) => (prev === null ? null : null))
        return
      }
      setHoverWord({ text: phrase.text, lang: phrase.lang, x, y })
    },
    [],
  )

  return (
    <main
      onClick={handleUserInteract}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <StarfieldFireworksCanvas
        stage={stage}
        photoSrc={PHOTO_1}
        spinBoost={spinBoost}
        onHoverPhrase={handleHoverPhrase}
      />

      {/* Stage 0: Intro Text */}
      {stage === 'intro' && (
        <div
          className="animate-fade-up"
          style={{
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '0 24px',
          }}
        >
          <div
            className="font-serif-letter"
            style={{
              fontStyle: 'italic',
              fontSize: 'clamp(1.15rem, 4vw, 1.4rem)',
              color: 'rgba(255, 225, 240, 0.85)',
              marginBottom: 6,
            }}
          >
            Poojuu,
          </div>
          <div
            className="font-serif-letter"
            style={{
              fontSize: 'clamp(1.65rem, 5.8vw, 2.3rem)',
              fontWeight: 600,
              color: '#ffffff',
              textShadow: '0 0 18px rgba(255, 130, 190, 0.45)',
            }}
          >
            one more thing before midnight 🎆
          </div>
        </div>
      )}

      {/* Stage 1 & 2: Envelope */}
      <EnvelopeScene stage={stage} onOpenEnvelope={handleOpenEnvelope} />

      {/* Stage 3: Folded White Letter */}
      <LetterCard stage={stage} onOpenGift={handleOpenGift} />

      {/* Stage 4: Spin the Galaxy */}
      {stage === 'galaxy' && (
        <div
          className="animate-fade-up"
          style={{
            position: 'fixed',
            bottom: '16%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 14,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            className="font-serif-letter"
            style={{
              fontSize: '1.05rem',
              letterSpacing: '0.04em',
              color: 'rgba(255, 235, 245, 0.9)',
            }}
          >
            spin the galaxy
          </div>
          <button
            type="button"
            onClick={handleTapGalaxy}
            style={{
              padding: '12px 34px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #ffb8dc 0%, #ff75b5 100%)',
              color: '#2b0818',
              fontWeight: 600,
              fontSize: '0.98rem',
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              cursor: 'pointer',
              boxShadow: '0 0 26px rgba(255, 120, 185, 0.65)',
            }}
          >
            Tap!
          </button>
        </div>
      )}

      {/* Stage 5: Multilingual Portrait Name Reveal + Hover Hint */}
      {stage === 'portrait' && (
        <div
          className="animate-fade-up"
          style={{
            position: 'fixed',
            bottom: '11%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 14,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            className="font-script animate-pulse-glow"
            style={{
              fontSize: 'clamp(2.3rem, 7.5vw, 3rem)',
              color: '#fff4fa',
            }}
          >
            Poojuu
          </div>
          <div
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.06em',
              color: 'rgba(255, 210, 232, 0.68)',
              fontFamily: 'Space Mono, monospace',
              marginTop: 2,
            }}
          >
            hover over the portrait to read every &ldquo;I love you&rdquo;
          </div>
        </div>
      )}

      {/* Cursor Tooltip showing the exact "I love you" phrase & language */}
      {stage === 'portrait' && hoverWord && (
        <div
          style={{
            position: 'fixed',
            left: hoverWord.x,
            top: Math.max(24, hoverWord.y - 44),
            transform: 'translateX(-50%)',
            zIndex: 40,
            pointerEvents: 'none',
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(28, 8, 22, 0.88)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 130, 190, 0.55)',
            boxShadow: '0 0 20px rgba(255, 85, 160, 0.45)',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              color: '#ff94ca',
              fontSize: '0.92rem',
              fontWeight: 600,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {hoverWord.text} ♥
          </span>
          <span
            style={{
              color: 'rgba(255, 225, 240, 0.72)',
              fontSize: '0.72rem',
              fontFamily: 'Space Mono, monospace',
            }}
          >
            {hoverWord.lang}
          </span>
        </div>
      )}

      {/* Subtle Bottom Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          bottom: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 12px',
          borderRadius: 999,
          background: 'rgba(18, 8, 16, 0.55)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 130, 180, 0.22)',
        }}
      >
        <button
          type="button"
          onClick={handleReplay}
          title="Replay"
          style={btnStyle}
        >
          <RotateCcw size={14} />
          <span>Replay</span>
        </button>

        <button
          type="button"
          onClick={toggleSound}
          title={muted ? 'Unmute Sound' : 'Mute Sound'}
          style={btnStyle}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{muted ? 'Muted' : audioStarted ? 'Sound On' : 'Tap for Sound'}</span>
        </button>
      </div>
    </main>
  )
}

const btnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  background: 'transparent',
  border: 'none',
  color: 'rgba(255, 225, 238, 0.85)',
  fontSize: '0.75rem',
  fontFamily: 'Space Mono, monospace',
  cursor: 'pointer',
  padding: '4px 8px',
  borderRadius: 999,
}
