import React from 'react'
import type { Stage } from './types'

interface Props {
  stage: Stage
  onOpenGift: () => void
}

export const LetterCard: React.FC<Props> = ({ stage, onOpenGift }) => {
  if (stage !== 'letter') {
    return null
  }

  return (
    <div
      className="animate-letter-rise"
      style={{
        position: 'relative',
        zIndex: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: 'min(360px, 88vw)',
      }}
    >
      {/* White/Ivory Folded Paper Card */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          padding: '26px 22px 24px',
          borderRadius: 14,
          background:
            'linear-gradient(175deg, #f9f7f4 0%, #ede8e2 48%, #f3efe9 51%, #e5dfd7 100%)',
          color: '#2d2329',
          boxShadow:
            '0 20px 50px rgba(0, 0, 0, 0.72), 0 0 28px rgba(255, 130, 185, 0.18)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle horizontal fold crease */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: 1,
            background:
              'linear-gradient(to right, transparent, rgba(0,0,0,0.09), transparent)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 13,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: 'clamp(0.86rem, 3.1vw, 0.94rem)',
            lineHeight: 1.48,
            color: '#2b2228',
          }}
        >
          <p style={{ fontWeight: 500 }}>Happy New Year, my love! 🎆✨</p>

          <p>
            Before the clock hits midnight, I want you to know one thing: you
            were the best part of my whole year 🥰💘
          </p>

          <p>
            Thank you for every laugh, every hug and every late-night talk 🌙✨
          </p>

          <p>
            In 2027 I wish you big dreams, happy mornings and a million reasons
            to smile 🌟😊 And I want to be next to you for all of them 🎁
          </p>

          <p>
            New year, same wish: you ❤️ Now look up, there is something in the
            stars for you 🌌💫
          </p>

          <div
            className="font-script"
            style={{
              textAlign: 'right',
              fontSize: '1.65rem',
              color: '#4a2c3d',
              marginTop: 4,
              paddingRight: 4,
            }}
          >
            your pretty boy
          </div>
        </div>
      </div>

      {/* Pink Pill CTA Button */}
      <button
        type="button"
        onClick={onOpenGift}
        style={{
          marginTop: 22,
          padding: '13px 28px',
          borderRadius: 999,
          border: 'none',
          background: 'linear-gradient(135deg, #ff7eb3 0%, #ff4d94 100%)',
          color: '#260817',
          fontWeight: 600,
          fontSize: '0.95rem',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          cursor: 'pointer',
          boxShadow:
            '0 0 24px rgba(255, 77, 148, 0.55), 0 8px 20px rgba(0, 0, 0, 0.45)',
          transition: 'transform 0.18s ease, box-shadow 0.18s ease',
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.96)'
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
        }}
      >
        open my New Year gift 🎁
      </button>
    </div>
  )
}
