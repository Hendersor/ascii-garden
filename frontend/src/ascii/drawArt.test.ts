import type { AsciiArt } from '../types/ascii'
import { drawArt } from './drawArt'

const ART: AsciiArt = [
  [{ char: '@', color: 'yellow' }],
  [
    { char: ' ', color: 'white' },
    { char: '|', color: 'green' },
  ],
]

const createCanvas = () => {
  const painted: { char: string; x: number; y: number; color: string }[] = []
  const context = {
    fillStyle: '',
    scale: vi.fn(),
    fillText(char: string, x: number, y: number) {
      painted.push({ char, x, y, color: this.fillStyle })
    },
  }
  const canvas = document.createElement('canvas')
  vi.spyOn(canvas, 'getContext').mockReturnValue(context as never)

  return { canvas, context, painted }
}

afterEach(() => vi.unstubAllGlobals())

test('paints each cell in its place and with its color', () => {
  const { canvas, painted } = createCanvas()

  drawArt(canvas, ART)

  expect(painted).toEqual([
    { char: '@', x: 0, y: 0, color: 'yellow' },
    { char: ' ', x: 0, y: 18, color: 'white' },
    { char: '|', x: 10, y: 18, color: 'green' },
  ])
})

test('adds pixels on dense screens without taking more space', () => {
  vi.stubGlobal('devicePixelRatio', 1.5)
  const { canvas, context } = createCanvas()

  drawArt(canvas, ART)

  expect([canvas.width, canvas.height]).toEqual([30, 54])
  expect([canvas.style.width, canvas.style.height]).toEqual(['20px', '36px'])
  expect(context.scale).toHaveBeenCalledWith(1.5, 1.5)
})
