import type { AsciiArt } from '../types/ascii'

const DEFAULT_COLOR = '#f5f5f5'

const paintArt = (
  drawing: string,
  colorMap: string,
  palette: Record<string, string>,
): AsciiArt => {
  const colorRows = colorMap.split('\n')

  return drawing.split('\n').map((row, rowIndex) =>
    [...row].map((char, columnIndex) => ({
      char,
      color: palette[colorRows[rowIndex]?.[columnIndex]] ?? DEFAULT_COLOR,
    })),
  )
}

export { paintArt }
