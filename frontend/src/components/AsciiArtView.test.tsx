import { render, screen } from '@testing-library/react'
import { drawArt } from '../ascii/drawArt'
import { AsciiArtView } from './AsciiArtView'

vi.mock('../ascii/drawArt')

const FLOWER = [[{ char: '@', color: 'yellow' }]]
const LEAF = [[{ char: '|', color: 'green' }]]

test('paints on its canvas, and again only when the art changes', () => {
  const { rerender } = render(<AsciiArtView art={FLOWER} label="Flower" />)
  const canvas = screen.getByRole('img', { name: 'Flower' })
  expect(drawArt).toHaveBeenLastCalledWith(canvas, FLOWER)

  rerender(<AsciiArtView art={FLOWER} label="Same flower" />)
  expect(drawArt).toHaveBeenCalledTimes(1)

  rerender(<AsciiArtView art={LEAF} label="Leaf" />)
  expect(drawArt).toHaveBeenCalledTimes(2)
  expect(drawArt).toHaveBeenLastCalledWith(canvas, LEAF)
})
