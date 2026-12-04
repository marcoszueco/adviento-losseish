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
}

export const TOTAL_DAYS = 25

/**
 * Orden de aparición en el mosaico (aleatorio a propósito) y tamaño/color de cada puerta.
 * Las fotos se leen de /public/fotos/01.jpg ... 25.jpg (ver src/config.ts).
 */
export const days: AdventDay[] = [
  { day: 4, phrase: 'Menos mal que hay gente que esta igual de loca que yo, como os quiero.', color: 'blue', shape: 'a', wide: true },
  { day: 18, phrase: 'Guarda un momento de calma solo para ti.', color: 'red', shape: 'a' },
  { day: 6, phrase: 'Hay personas que mejoran tu vida cuando llegan y tu eres una de ellas.', color: 'green', shape: 'c' , tall: true },
  { day: 12, phrase: 'La nieve no hace falta cuando hay ganas de compartir.', color: 'ochre', wide: true, shape: 'd' },
  { day: 23, phrase: 'Mañana será Navidad. Cierra los ojos y pide un deseo.', color: 'red', shape: 'c' },
  { day: 5, phrase: 'Comparte momentos con gente que siemplemente estando en ellos hace que sean mejores.', color: 'blue', shape: 'c', wide: true },
  { day: 24, phrase: 'La última puerta antes de la magia: prepara el brindis y la mesa.', color: 'green', shape: 'd', tall: true },
  { day: 10, phrase: 'La mejor decoración es la gente que se reúne alrededor.', color: 'red', shape: 'b' },
  { day: 8, phrase: 'Deja una ventana abierta a la sorpresa.', color: 'ochre', shape: 'd' },
  { day: 22, phrase: 'Deja una silla libre para quien no pudo estar.', color: 'blue', shape: 'b', tall: true },
  { day: 2, phrase: 'Con ella empezó todo...Sigue enseñandome el camino de esta vida tan buena que compartimos ☻', color: 'red', shape: 'a' },
  {
    day: 25,
    phrase: 'Feliz Navidad. Que todo lo que hemos vivido este año sea solo el principio de mucho, os quiero.',
    color: 'green',
    shape: 'a',
    wide: true,
    tall: true
  },
  { day: 20, phrase: 'Hoy brinda por todo lo que ha salido bien este año.', color: 'ochre', shape: 'd' },
  { day: 17, phrase: 'La mesa está más bonita cuando se sienta quien quieres.', color: 'red', shape: 'c', tall: true },
  { day: 21, phrase: 'La última semana sabe a hogar, a mantel y a risas.', color: 'green', shape: 'c' },
  { day: 19, phrase: 'Ya casi está aquí. Escucha el tintineo de la ilusión.', color: 'blue', shape: 'a', wide: true },
  { day: 11, phrase: 'Hoy: abraza fuerte, aunque sea de lejos.', color: 'ochre', shape: 'b' },
  { day: 3, phrase: 'Tres compañerxs, tres amigxs, tres hermanxs', color: 'green', shape: 'c', tall: true },
  { day: 9, phrase: 'Cada día que pasa, un motivo más para celebrar.', color: 'blue', shape: 'b' },
  { day: 1, phrase: 'Dicen que lo mejor de la navidad es pasarlo en familia, pero nosotros también somos una.', color: 'red', shape: 'b', wide: true, tall: true },
  { day: 16, phrase: 'Perdona rápido y abraza despacio.', color: 'ochre', shape: 'd', tall: true },
  { day: 15, phrase: 'Mira el cielo: hasta las estrellas se preparan para brillar.', color: 'green', shape: 'b' },
  { day: 14, phrase: 'La ilusión se contagia: compártela sin miedo.', color: 'blue', shape: 'a' },
  { day: 13, phrase: 'Escribe ese mensaje que llevas tiempo pensando.', color: 'ochre', shape: 'a' },
  { day: 7, phrase: 'Hay magia en las cosas sencillas si las miras con cariño.', color: 'ochre', shape: 'd', wide: true },
]

/** Baldosa de prueba: vive fuera del calendario, al final de la página. */
export const demoDay: AdventDay = {
  day: 0,
  phrase: 'Así se abre cada día: la foto primero y la frase justo debajo. Vuelve a abrirla cuando quieras. HYPE!',
  color: 'blue',
  shape: 'a',
  demo: true,
  photoFile: 'ejemplo.jpeg',
}
