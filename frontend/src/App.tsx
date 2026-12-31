import { SAMPLE_FLOWER } from './data/sampleFlower'
import { AsciiArtView } from './components/AsciiArtView'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-neutral-950 px-6 text-center text-neutral-100">
      <h1 className="font-mono text-4xl font-bold">ASCII Garden</h1>
      <p className="text-neutral-400">
        Flowers and paintings turned into colored ASCII art.
      </p>
      <AsciiArtView art={SAMPLE_FLOWER} label="ASCII art of a flower" />
    </main>
  )
}

export default App
