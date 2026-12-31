import { useEffect, useRef } from 'react'
import { drawArt } from '../ascii/drawArt'
import type { AsciiArt } from '../types/ascii'

type AsciiArtViewProps = {
  art: AsciiArt
  label: string
}

export const AsciiArtView = ({ art, label }: AsciiArtViewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    drawArt(canvasRef.current, art)
  }, [art])

  return <canvas ref={canvasRef} role="img" aria-label={label} />
}
