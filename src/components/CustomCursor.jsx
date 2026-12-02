import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')
  const [isInteractive, setIsInteractive] = useState(false)
  const [visible, setVisible] = useState(false)

  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const posRef = useRef({ x: -100, y: -100, tx: -100, ty: -100 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return undefined

    const frameEnable = requestAnimationFrame(() => setEnabled(true))
    let rafId = 0

    const onMouseMove = (event) => {
      posRef.current.tx = event.clientX
      posRef.current.ty = event.clientY
      setVisible(true)

      const target = event.target.closest('a, button, [data-cursor], input, textarea, select')
      if (target) {
        setIsInteractive(true)
        setCursorLabel(target.getAttribute('data-cursor') || '')
      } else {
        setIsInteractive(false)
        setCursorLabel('')
      }
    }

    const onMouseLeave = () => setVisible(false)

    const render = () => {
      const p = posRef.current
      p.x += (p.tx - p.x) * 0.22
      p.y += (p.ty - p.y) * 0.22

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.tx}px, ${p.ty}px, 0) translate(-50%, -50%)`
      }

      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frameEnable)
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  if (!enabled || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      {/* Precision Outer Reticle Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center border transition-[width,height,border-color,background-color] duration-200 will-change-transform ${
          cursorLabel
            ? 'h-16 w-16 border-[#FF6A00] bg-[#FF6A00]/15 backdrop-blur-[2px]'
            : isInteractive
              ? 'h-10 w-10 border-[#FF6A00]/80 bg-[#FF6A00]/5'
              : 'h-7 w-7 border-white/35 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-[#F5F5F5]">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Center Precision Point */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 transition-colors duration-150 will-change-transform ${
          isInteractive ? 'bg-[#FF6A00]' : 'bg-[#F5F5F5]'
        }`}
      />
    </div>
  )
}
