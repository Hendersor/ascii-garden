import { render, screen } from '@testing-library/react'
import App from './App'
import { SAMPLE_FLOWER } from './data/sampleFlower'

test('shows the name of the app', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'ASCII Garden' })).toBeDefined()
})

test('shows the sample flower with every space and line break', () => {
  render(<App />)

  const flower = screen.getByRole('img', { name: 'ASCII art of a flower' })
  expect(flower.tagName).toBe('PRE')
  expect(flower.textContent).toBe(SAMPLE_FLOWER)
})
