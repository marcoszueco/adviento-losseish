export type TileColor = 'red' | 'blue' | 'green' | 'ochre'
export type TileShape = 'a' | 'b' | 'c' | 'd'

export interface AdventDay {
  day: number
  phrase: string
  color: TileColor
  shape: TileShape
  /** Ocupa dos columnas en el mosaico. */
  wide?: boolean
  /** Ocupa dos filas en el mosaico. */
  tall?: boolean
  /** El día 25: foto especial. */
  special?: boolean
  /** Baldosa de prueba: se puede abrir y cerrar desde hoy. */
  demo?: boolean
  /** Día del que tomar la foto (para la baldosa de prueba). */
  photoDay?: number
  /** Nombre de archivo concreto, si la foto no sigue la numeración 01..25. */
  photoFile?: string
  /** Muestra el botón de música en la viñeta del día. */
  musicEnabled?: boolean
  /** Enlace de la canción (YouTube, Spotify, etc.). */
  musicUrl?: string
}

export const TOTAL_DAYS = 25

/**
 * Orden de aparición en el mosaico (aleatorio a propósito) y tamaño/color de cada puerta.
 * Las fotos se leen de /public/fotos/01.jpg ... 25.jpg (ver src/config.ts).
 */
export const days: AdventDay[] = [
  { day: 4, phrase: 'Menos mal que hay gente que esta igual de loca que yo, como os quiero.', color: 'blue', shape: 'a', wide: true },
  { day: 18, phrase: 'Menos mal que somos de poco comer sino saldríamos rodando como los quesos de La France', color: 'red', shape: 'a' },
  { day: 7, phrase: 'Hay personas que aparecen en tu vida y en ese momento ya lo significan todo.', color: 'green', shape: 'c' , tall: true },
  { day: 12, phrase: '12 meses del año, cada uno tiene sus cosas.', color: 'ochre', wide: true, shape: 'd' },
  { day: 23, phrase: 'RETRO. Viaja al pasado desde el presente para poder revivir momentos en el futuro', color: 'red', shape: 'c', musicEnabled: true, musicUrl: 'https://open.spotify.com/intl-es/track/5w5jEsxQeZurjEcV7qtCrK?si=e958100fb2614d07' },
  { day: 5, phrase: 'Comparte momentos con gente que simplemente estando en ellos hace que sean mejores.', color: 'blue', shape: 'c', wide: true },
  { day: 24, phrase: 'Da igual a quien preguntes: en este puzzle siempre seras la pieza que puede encajar', color: 'green', shape: 'd', tall: true },
  { day: 10, phrase: 'En esta vida hay que tener amigas... de 10 (;', color: 'red', shape: 'b' },
  { day: 8, phrase: 'Define esta foto en 3 palabras... Corre, dímelo.', color: 'ochre', shape: 'd' },
  { day: 20, phrase: 'Ya llegó la navidad ... turururù', color: 'blue', shape: 'b', tall: true , musicEnabled: true, musicUrl: 'https://open.spotify.com/intl-es/track/2WtyavTqMHoNMICYdwvaoM?si=b376d4adda034d4f'},
  { day: 2, phrase: 'Con ella empezó todo...Sigue enseñandome el camino de esta vida tan buena que compartimos ☻', color: 'red', shape: 'a' },
  {
    day: 25,
    phrase: 'Feliz Navidad. Que todo lo que hemos vivido este año sea solo el principio de mucho, os quiero.',
    color: 'green',
    shape: 'a',
    wide: true,
    tall: true
  },
  { day: 21, phrase: 'Mascarillas para pulir nuestras caras bonitas :b', color: 'ochre', shape: 'd'},
  { day: 17, phrase: 'Dos irresponsablemente responsables, la que pone orden en el grupo. Loviu rubita <3', color: 'red', shape: 'c', tall: true, musicEnabled: true, musicUrl: 'https://open.spotify.com/intl-es/track/15tHagkk8z306XkyOHqiip?si=082d81c091a946bd' },
  { day: 19, phrase: 'Yo lo que quiero es irme de fiesta... con mis amigas', color: 'green', shape: 'c' , musicEnabled: true, musicUrl:'https://open.spotify.com/track/5ltgjEa92X5tu4VDLF83k6?si=nA40P9G9R5uTtR9CRTVL6g'},
  { day: 22, phrase: 'Navidad navidad, que la suerte nos acompañe en este dia de ilusión', color: 'blue', shape: 'a', wide: true},
  { day: 11, phrase: 'Hasta que tú y yo bailemos de esta puta disco no nos saca nadie ♫', color: 'ochre', shape: 'b' , musicEnabled: true, musicUrl:'https://open.spotify.com/track/4FNsQDspil49kbpjvI7G3Y?si=YG1QBSTsSfGZUOMoHj0uVw'},
  { day: 3, phrase: 'Tres compañerxs, tres amigxs, tres hermanxs', color: 'green', shape: 'c', tall: true },
  { day: 9, phrase: 'Otra noche para el bar hemos salido a ver que pasa ♫', color: 'blue', shape: 'b', musicEnabled: true, musicUrl: 'https://open.spotify.com/track/2JXn1MQeFqowxtRxgmefuk?si=b1Tl_d8bQKyB3Roe6G8msg' },
  { day: 1, phrase: 'Dicen que lo mejor de la navidad es pasarlo en familia, pero nosotros también somos una.', color: 'red', shape: 'b', wide: true, tall: true },
  { day: 16, phrase: 'Hay momentos difíciles que simplemente estando tú haces que sean mas fáciles.', color: 'ochre', shape: 'd', tall: true, musicEnabled: true, musicUrl: 'https://open.spotify.com/track/1sSKIA9qifJjsesayU4vLb?si=xnsr8A4BRs25XfqYqHu_ZQ' },
  { day: 15, phrase: 'Si de normal ya damos miedo, imaginate disfrazados (;', color: 'green', shape: 'b' },
  { day: 14, phrase: 'Ya que tenemos pocas fotos, al menos las pongo todas. Espero seguir sumando momentos contigo :)', color: 'blue', shape: 'a' },
  { day: 13, phrase: 'Gracias por la ilusión que compartimos :b', color: 'ochre', shape: 'a' },
  { day: 6, phrase: 'Ohana significa familia, familia estar juntos siempre.', color: 'ochre', shape: 'd', wide: true },
]

/** Baldosa de prueba: vive fuera del calendario, al final de la página. */
export const demoDay: AdventDay = {
  day: 0,
  phrase: 'Así se abre cada día: la foto primero y la frase justo debajo. Vuelve a abrirla cuando quieras. HYPE!',
  color: 'blue',
  shape: 'a',
  demo: true,
  photoFile: 'ejemplo.jpeg',
  musicEnabled: true,
  musicUrl: 'https://www.youtube.com/',
}
