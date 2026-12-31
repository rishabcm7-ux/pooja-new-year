import React, { useEffect, useRef } from 'react'
import type { Stage } from './types'

interface Snowflake {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  alpha: number
  isStar: boolean
}

interface LovePhrase {
  text: string
  lang: string
}

const LOVE_PHRASES: LovePhrase[] = [
  { text: 'I love you', lang: 'English' },
  { text: 'Main tumse pyaar karta hoon', lang: 'Hindi' },
  { text: "Je t'aime", lang: 'French' },
  { text: 'Te amo', lang: 'Spanish' },
  { text: 'Ti amo', lang: 'Italian' },
  { text: 'Ich liebe dich', lang: 'German' },
  { text: 'Saranghae', lang: 'Korean' },
  { text: 'Aishiteru', lang: 'Japanese' },
  { text: 'Eu te amo', lang: 'Portuguese' },
  { text: 'Wo ai ni', lang: 'Chinese' },
  { text: 'Ya lyublyu tebya', lang: 'Russian' },
  { text: 'Ana behibak', lang: 'Arabic' },
  { text: 'Seni seviyorum', lang: 'Turkish' },
  { text: 'Mahal kita', lang: 'Filipino' },
  { text: "S'agapo", lang: 'Greek' },
  { text: 'Jag alskar dig', lang: 'Swedish' },
  { text: 'Kocham cie', lang: 'Polish' },
  { text: 'Ik hou van jou', lang: 'Dutch' },
  { text: 'Njan ninne premikkunnu', lang: 'Malayalam' },
  { text: 'Naan unnai kadhalikkiren', lang: 'Tamil' },
]

interface PortraitCell {
  px: number
  py: number
  ch: string
  phrase: LovePhrase
  lum: number
  color: string
  // Galaxy polar coordinates
  armAngle: number
  radius: number
  speed: number
  x: number
  y: number
}

interface Props {
  stage: Stage
  photoSrc: string
  spinBoost: number
  onHoverPhrase?: (phrase: LovePhrase | null, x: number, y: number) => void
}

export const StarfieldFireworksCanvas: React.FC<Props> = ({
  stage,
  photoSrc,
  spinBoost,
  onHoverPhrase,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<Stage>(stage)
  const spinBoostRef = useRef<number>(spinBoost)
  const onHoverRef = useRef(onHoverPhrase)
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  })

  useEffect(() => {
    stageRef.current = stage
  }, [stage])

  useEffect(() => {
    spinBoostRef.current = spinBoost
  }, [spinBoost])

  useEffect(() => {
    onHoverRef.current = onHoverPhrase
  }, [onHoverPhrase])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true }
    }
    const handleMouseLeave = () => {
      mouseRef.current.active = false
      onHoverRef.current?.(null, -999, -999)
    }
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          active: true,
        }
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    // Snowflakes
    const flakes: Snowflake[] = Array.from({ length: 65 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vy: 0.25 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.25 + Math.random() * 0.55,
      isStar: i % 4 === 0,
    }))

    // Cells for galaxy + crisp multilingual text portrait
    const cells: PortraitCell[] = []
    const maxRadius = Math.min(width * 0.42, 240)

    const cols = 86
    const rows = 76
    const portraitW = Math.min(width * 0.88, 430)
    const portraitH = portraitW * 1.12
    const startX = width / 2 - portraitW / 2
    const startY = height * 0.45 - portraitH / 2
    const cellW = portraitW / cols
    const cellH = portraitH / rows

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = photoSrc

    const buildCells = (imageData?: Uint8ClampedArray) => {
      cells.length = 0
      const arms = 4
      let phraseIdx = 0
      let charIdx = 0
      let currentPhrase = LOVE_PHRASES[0]
      let stream = currentPhrase.text + ' · '

      for (let r = 0; r < rows; r++) {
        // Stagger starting language per row for rich variety
        phraseIdx = (r * 3) % LOVE_PHRASES.length
        currentPhrase = LOVE_PHRASES[phraseIdx]
        stream = currentPhrase.text + ' • '
        charIdx = r % stream.length

        for (let c = 0; c < cols; c++) {
          const ch = stream[charIdx]
          const activePhrase = currentPhrase
          charIdx++
          if (charIdx >= stream.length) {
            phraseIdx = (phraseIdx + 1) % LOVE_PHRASES.length
            currentPhrase = LOVE_PHRASES[phraseIdx]
            stream = currentPhrase.text + ' • '
            charIdx = 0
          }

          let lum = 0.5
          let color = '#ffd9ec'

          if (imageData) {
            const idx = (r * cols + c) * 4
            const red = imageData[idx]
            const green = imageData[idx + 1]
            const blue = imageData[idx + 2]
            const rawLum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255
            // Contrast + gamma boost for crystal-clear facial features
            const boosted = Math.min(1, Math.max(0, Math.pow(rawLum * 1.18, 0.78)))

            // Soft vignette at outer edges
            const nx = (c / (cols - 1)) * 2 - 1
            const ny = (r / (rows - 1)) * 2 - 1
            const edgeDist = Math.sqrt(nx * nx * 0.85 + ny * ny * 0.8)
            const vignette = Math.max(0, 1 - Math.pow(edgeDist, 2.8))
            lum = boosted * vignette

            // Tint softly toward warm rose-white while preserving original photo tones
            const tr = Math.min(255, Math.round(red * 0.65 + 255 * 0.35))
            const tg = Math.min(255, Math.round(green * 0.6 + 190 * 0.4))
            const tb = Math.min(255, Math.round(blue * 0.65 + 225 * 0.35))
            color = `rgb(${tr}, ${tg}, ${tb})`
          }

          const i = r * cols + c
          const arm = i % arms
          const t = Math.pow(Math.random(), 0.72)
          const rad = 6 + t * maxRadius
          const armAngle =
            (arm * Math.PI * 2) / arms +
            t * 5.2 +
            (Math.random() - 0.5) * (0.5 + t * 0.45)

          cells.push({
            px: startX + c * cellW + cellW / 2,
            py: startY + r * cellH + cellH / 2,
            ch: ch === ' ' ? '·' : ch,
            phrase: activePhrase,
            lum,
            color,
            armAngle,
            radius: rad,
            speed: 0.008 + (1 - t) * 0.018,
            x: width / 2,
            y: height * 0.44,
          })
        }
      }
    }

    buildCells()

    img.onload = () => {
      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const octx = off.getContext('2d')
      if (!octx) return

      const imgAspect = img.width / img.height
      const targetAspect = cols / rows
      let sx = 0
      let sy = 0
      let sw = img.width
      let sh = img.height
      if (imgAspect > targetAspect) {
        sw = img.height * targetAspect
        sx = (img.width - sw) / 2
      } else {
        sh = img.width / targetAspect
        sy = (img.height - sh) * 0.2
      }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)
      const data = octx.getImageData(0, 0, cols, rows).data
      buildCells(data)
    }

    let animId = 0
    let galaxyTime = 0
    let portraitBlend = 0
    const fontSize = Math.max(6.2, Math.min(8.4, cellW * 1.32))

    const render = () => {
      const currentStage = stageRef.current

      // Background
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.46,
        10,
        width / 2,
        height * 0.5,
        Math.max(width, height) * 0.8,
      )
      bgGrad.addColorStop(0, '#1e0b1f')
      bgGrad.addColorStop(0.45, '#0d040e')
      bgGrad.addColorStop(1, '#050206')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      // Snowflakes
      if (
        currentStage === 'envelope' ||
        currentStage === 'opening' ||
        currentStage === 'letter'
      ) {
        for (const f of flakes) {
          f.y += f.vy
          f.x += f.vx
          if (f.y > height + 10) {
            f.y = -10
            f.x = Math.random() * width
          }
          ctx.save()
          ctx.globalAlpha = f.alpha
          ctx.fillStyle = '#ffeef8'
          if (f.isStar) {
            ctx.strokeStyle = 'rgba(255, 235, 248, 0.75)'
            ctx.lineWidth = 0.9
            ctx.beginPath()
            for (let k = 0; k < 3; k++) {
              const a = (k * Math.PI) / 3
              ctx.moveTo(f.x - Math.cos(a) * f.r * 2.1, f.y - Math.sin(a) * f.r * 2.1)
              ctx.lineTo(f.x + Math.cos(a) * f.r * 2.1, f.y + Math.sin(a) * f.r * 2.1)
            }
            ctx.stroke()
          } else {
            ctx.beginPath()
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
            ctx.fill()
          }
          ctx.restore()
        }
      }

      // Galaxy & Portrait
      if (currentStage === 'galaxy' || currentStage === 'portrait') {
        const speedMult = currentStage === 'galaxy' ? 1 + spinBoostRef.current * 0.45 : 0.4
        galaxyTime += 0.016 * speedMult

        if (currentStage === 'portrait') {
          portraitBlend = Math.min(1, portraitBlend + 0.025)
        } else {
          portraitBlend = Math.max(0, portraitBlend - 0.05)
        }

        const cx = width / 2
        const cy = height * 0.44

        // Galaxy center glow
        if (portraitBlend < 0.85) {
          const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.95)
          coreGlow.addColorStop(0, `rgba(255, 210, 240, ${0.42 * (1 - portraitBlend)})`)
          coreGlow.addColorStop(0.35, `rgba(190, 75, 165, ${0.18 * (1 - portraitBlend)})`)
          coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
          ctx.fillStyle = coreGlow
          ctx.fillRect(0, 0, width, height)
        }

        // Subtle soft photo underlay at low opacity once settled, so facial features read effortlessly
        if (portraitBlend > 0.45 && img.complete && img.naturalWidth > 0) {
          ctx.save()
          ctx.globalAlpha = (portraitBlend - 0.45) * 0.34
          const imgAspect = img.width / img.height
          const targetAspect = portraitW / portraitH
          let sx = 0
          let sy = 0
          let sw = img.width
          let sh = img.height
          if (imgAspect > targetAspect) {
            sw = img.height * targetAspect
            sx = (img.width - sw) / 2
          } else {
            sh = img.width / targetAspect
            sy = (img.height - sh) * 0.2
          }
          ctx.drawImage(img, sx, sy, sw, sh, startX, startY, portraitW, portraitH)
          ctx.restore()
        }

        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const mx = mouseRef.current.x
        const my = mouseRef.current.y
        const isHoveringPortrait =
          currentStage === 'portrait' &&
          portraitBlend > 0.7 &&
          mouseRef.current.active &&
          mx >= startX &&
          mx <= startX + portraitW &&
          my >= startY &&
          my <= startY + portraitH

        let closestCell: PortraitCell | null = null
        let closestDist = Infinity

        for (let i = 0; i < cells.length; i++) {
          const p = cells[i]
          const theta = p.armAngle + galaxyTime * p.speed * 55
          const gx = cx + Math.cos(theta) * p.radius
          const gy = cy + Math.sin(theta) * p.radius * 0.36

          const targetX = gx * (1 - portraitBlend) + p.px * portraitBlend
          const targetY = gy * (1 - portraitBlend) + p.py * portraitBlend

          p.x += (targetX - p.x) * 0.16
          p.y += (targetY - p.y) * 0.16

          if (portraitBlend < 0.2) {
            if (i % 2 === 0) {
              ctx.fillStyle = '#f6cce5'
              ctx.globalAlpha = 0.75
              ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
            }
          } else {
            if (p.lum < 0.08) continue

            let alpha = Math.min(1, p.lum * 1.15)
            let localScale = 1

            if (isHoveringPortrait) {
              const dx = p.x - mx
              const dy = p.y - my
              const dist = Math.sqrt(dx * dx + dy * dy)
              if (dist < closestDist) {
                closestDist = dist
                closestCell = p
              }
              if (dist < 46) {
                const boost = 1 - dist / 46
                alpha = Math.min(1, alpha + boost * 0.5)
                localScale = 1 + boost * 0.45
              }
            }

            ctx.font = `600 ${(fontSize * localScale).toFixed(1)}px "Space Mono", monospace`
            ctx.fillStyle = localScale > 1.12 ? '#ff8ec6' : p.color
            ctx.globalAlpha = alpha
            ctx.fillText(p.ch, p.x, p.y)
          }
        }
        ctx.globalAlpha = 1

        if (isHoveringPortrait && closestCell && closestDist < 36) {
          onHoverRef.current?.(closestCell.phrase, mx, my)
        } else if (!isHoveringPortrait) {
          onHoverRef.current?.(null, -999, -999)
        }
      } else {
        portraitBlend = 0
        onHoverRef.current?.(null, -999, -999)
      }

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [photoSrc])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
