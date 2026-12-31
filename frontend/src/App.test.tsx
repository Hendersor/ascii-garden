import { render, screen } from '@testing-library/react'
import App from './App'

vi.mock('./ascii/drawArt')

test('shows the name of the app', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'ASCII Garden' })).toBeDefined()
})

test('shows the sample flower', () => {
  render(<App />)

  expect(
    screen.getByRole('img', { name: 'ASCII art of a flower' }),
  ).toBeDefined()
})
