import { render, screen } from '@testing-library/react'
import { AsciiArtView } from './AsciiArtView'

test('draws every cell with its character and color', () => {
  const art = [
    [
      { char: ' ', color: '#ffffff' },
      { char: '@', color: '#facc15' },
    ],
    [{ char: '|', color: '#4ade80' }],
  ]

  render(<AsciiArtView art={art} label="A tiny flower" />)

  expect(screen.getByRole('img', { name: 'A tiny flower' }).textContent).toBe(
    ' @|',
  )
  expect(screen.getByText('@').style.color).toBe('rgb(250, 204, 21)')
  expect(screen.getByText('|').style.color).toBe('rgb(74, 222, 128)')
})
