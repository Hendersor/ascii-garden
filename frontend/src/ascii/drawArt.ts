import type { AsciiArt } from '../types/ascii'

const CELL_WIDTH = 10
const CELL_HEIGHT = 18
const FONT = `${CELL_HEIGHT}px monospace`

export const drawArt = (canvas: HTMLCanvasElement, art: AsciiArt): void => {
  const context = canvas.getContext('2d')
  if (!context) return

  const columns = Math.max(...art.map((row) => row.length))
  const width = columns * CELL_WIDTH
  const height = art.length * CELL_HEIGHT
  const pixelRatio = window.devicePixelRatio

  canvas.width = width * pixelRatio
  canvas.height = height * pixelRatio
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  context.scale(pixelRatio, pixelRatio)
  context.font = FONT
  context.textBaseline = 'top'

  art.forEach((row, rowIndex) => {
    row.forEach((cell, columnIndex) => {
      const x = columnIndex * CELL_WIDTH
      const y = rowIndex * CELL_HEIGHT

      context.fillStyle = cell.color
      context.fillText(cell.char, x, y)
    })
  })
}
