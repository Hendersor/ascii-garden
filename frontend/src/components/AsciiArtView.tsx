import type { AsciiArt } from '../types/ascii'

type AsciiArtViewProps = {
  art: AsciiArt
  label: string
}

export const AsciiArtView = ({ art, label }: AsciiArtViewProps) => {
  return (
    <pre
      role="img"
      aria-label={label}
      className="text-left font-mono text-lg leading-none"
    >
      {art.map((row, rowIndex) => (
        <span key={rowIndex} className="block">
          {row.map((cell, columnIndex) => (
            <span key={columnIndex} style={{ color: cell.color }}>
              {cell.char}
            </span>
          ))}
        </span>
      ))}
    </pre>
  )
}
