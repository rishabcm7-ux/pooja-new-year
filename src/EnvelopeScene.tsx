import React from 'react'
import type { Stage } from './types'

interface Props {
  stage: Stage
  onOpenEnvelope: () => void
}

export const EnvelopeScene: React.FC<Props> = ({ stage, onOpenEnvelope }) => {
  if (stage !== 'envelope' && stage !== 'opening') {
    return null
  }

  const isOpening = stage === 'opening'

  return (
    <div
      className="animate-fade-up"
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        padding: '0 20px',
      }}
    >
      {/* Realistic White/Ivory Paper Envelope */}
      <div
        onClick={onOpenEnvelope}
        className="animate-float-slow"
        style={{
          position: 'relative',
          width: 'min(330px, 84vw)',
          aspectRatio: '1.52 / 1',
          cursor: 'pointer',
          perspective: '1000px',
          filter: 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.65))',
        }}
      >
        <svg
          viewBox="0 0 340 224"
          style={{
            width: '100%',
            height: '100%',
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id="paperBase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8f5f2" />
              <stop offset="50%" stopColor="#ebe6e1" />
              <stop offset="100%" stopColor="#dcd5ce" />
            </linearGradient>
            <linearGradient id="paperFlap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbf9f7" />
              <stop offset="100%" stopColor="#e3dcd5" />
            </linearGradient>
            <radialGradient id="magentaSeal" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ff5ca1" />
              <stop offset="55%" stopColor="#d92672" />
              <stop offset="100%" stopColor="#8f0d45" />
            </radialGradient>
          </defs>

          {/* Back envelope rectangle */}
          <rect
            x="4"
            y="4"
            width="332"
            height="216"
            rx="10"
            fill="url(#paperBase)"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1"
          />

          {/* Letter peeking out when opening */}
          <rect
            x="22"
            y={isOpening ? -28 : 14}
            width="296"
            height="190"
            rx="6"
            fill="#fcfaf7"
            stroke="rgba(0,0,0,0.06)"
            style={{
              transition: 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
              opacity: isOpening ? 1 : 0,
            }}
          />

          {/* Side & Bottom Fold Triangles */}
          <path
            d="M 4 8 L 170 120 L 4 216 Z"
            fill="rgba(0,0,0,0.035)"
            stroke="rgba(0,0,0,0.06)"
            strokeWidth="0.8"
          />
          <path
            d="M 336 8 L 170 120 L 336 216 Z"
            fill="rgba(0,0,0,0.045)"
            stroke="rgba(0,0,0,0.06)"
            strokeWidth="0.8"
          />
          <path
            d="M 4 218 L 170 108 L 336 218 Z"
            fill="#ece6e0"
            stroke="rgba(0,0,0,0.07)"
            strokeWidth="0.8"
          />

          {/* Top Flap */}
          <g
            style={{
              transformOrigin: '170px 4px',
              transform: isOpening ? 'rotateX(165deg)' : 'rotateX(0deg)',
              transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M 4 6 L 170 122 L 336 6 Z"
              fill="url(#paperFlap)"
              stroke="rgba(0,0,0,0.09)"
              strokeWidth="1"
            />
          </g>

          {/* Pink/Magenta Wax Seal with "P" */}
          <g
            style={{
              opacity: isOpening ? 0.35 : 1,
              transform: isOpening ? 'scale(1.15)' : 'scale(1)',
              transformOrigin: '170px 116px',
              transition: 'all 0.5s ease',
            }}
          >
            <circle
              cx="170"
              cy="116"
              r="28"
              fill={isOpening ? 'rgba(255, 60, 145, 0.55)' : 'rgba(217, 38, 114, 0.28)'}
              filter="blur(7px)"
            />
            <circle
              cx="170"
              cy="116"
              r="22"
              fill="url(#magentaSeal)"
              stroke="#ff8ec0"
              strokeWidth="1.2"
            />
            <circle
              cx="170"
              cy="116"
              r="16.5"
              fill="none"
              stroke="rgba(255, 220, 235, 0.45)"
              strokeWidth="0.9"
            />
            <text
              x="170"
              y="123"
              textAnchor="middle"
              fill="#ffeef6"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="21"
              fontWeight="600"
            >
              P
            </text>
          </g>
        </svg>

        {/* "Poojuu" handwritten on the envelope */}
        <div
          className="font-script"
          style={{
            position: 'absolute',
            bottom: '16%',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 'clamp(1.5rem, 4.8vw, 1.95rem)',
            color: '#4b3b44',
            pointerEvents: 'none',
          }}
        >
          Poojuu
        </div>
      </div>

      {/* Caption below envelope */}
      <div
        className="font-serif-letter"
        style={{
          marginTop: 22,
          fontStyle: 'italic',
          fontSize: '1.15rem',
          letterSpacing: '0.04em',
          color: 'rgba(255, 240, 248, 0.88)',
          textShadow: '0 0 12px rgba(255, 130, 185, 0.45)',
        }}
      >
        {isOpening ? 'opening...' : 'open it, beautiful'}
      </div>
    </div>
  )
}
