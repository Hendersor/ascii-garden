import { paintArt } from '../ascii/paintArt'

const DRAWING = String.raw`
        .--.   .--.
       (    \ /    )
     .--.  .-"-.  .--.
    (    )( @@@ )(    )
     '--'  '-.-'  '--'
       (    / \    )
        '--' | '--'
             |
         .-. | .-.
         \  \|/  /
          '-.|.-'
             |
`

const COLOR_MAP = `
        pppp   pppp
       p    p p    p
     pppp  yyyyy  pppp
    p    py ooo yp    p
     pppp  yyyyy  pppp
       p    p p    p
        pppp g pppp
             g
         ggg g ggg
         g  ggg  g
          ggggggg
             g
`

const PALETTE = {
  p: '#f472b6',
  y: '#facc15',
  o: '#fb923c',
  g: '#4ade80',
}

export const SAMPLE_FLOWER = paintArt(DRAWING, COLOR_MAP, PALETTE)
