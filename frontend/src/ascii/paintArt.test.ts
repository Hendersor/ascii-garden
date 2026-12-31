import { paintArt } from './paintArt'

const PALETTE = { p: 'pink', y: 'yellow' }

test('gives each character the color of the same place in the map', () => {
  expect(paintArt('(@)\n@', 'pyp\ny', PALETTE)).toEqual([
    [
      { char: '(', color: 'pink' },
      { char: '@', color: 'yellow' },
      { char: ')', color: 'pink' },
    ],
    [{ char: '@', color: 'yellow' }],
  ])
})

test('uses the default color where the map has no color', () => {
  expect(paintArt('||', ' ', PALETTE)).toEqual([
    [
      { char: '|', color: '#f5f5f5' },
      { char: '|', color: '#f5f5f5' },
    ],
  ])
})

test('uses the default color when the map is missing a whole row', () => {
  expect(paintArt('@\n|', 'y', PALETTE)[1]).toEqual([
    { char: '|', color: '#f5f5f5' },
  ])
})
