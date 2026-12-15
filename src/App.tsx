import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { config } from './config'
import { days, demoDay, TOTAL_DAYS, type AdventDay } from './data/days'
import { daysUntilDecember, getRevealedDay, readPreviewParam } from './lib/date'

type TileState = 'locked' | 'ready' | 'open'

const preview = readPreviewParam()

function storageKey(): string {
  return `adviento-losseish:abiertos${preview === null ? '' : ':preview'}`
}

/**
 * Los días anteriores al actual se muestran ya revelados con su foto.
 * El día actual queda cerrado para que se abra con un clic.
 * En modo prueba se ignora lo guardado para que no se mezclen pruebas anteriores.
 */
function initialOpened(revealedDay: number): Set<number> {
  const opened = new Set<number>()
  for (let day = 1; day < revealedDay; day += 1) opened.add(day)

  if (preview !== null) return opened

  try {
    const raw = window.localStorage.getItem(storageKey())
    if (!raw) return opened
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return opened
    parsed.forEach((n) => {
      if (typeof n === 'number' && n >= 1 && n <= TOTAL_DAYS) opened.add(n)
    })
  } catch {
    // El almacenamiento puede estar desactivado; no es crítico.
  }
  return opened
}

function countdownLabel(revealedDay: number): string {
  if (preview !== null) {
    return preview === TOTAL_DAYS
      ? 'MODO PRUEBA · TODOS LOS DÍAS'
      : preview === 0
        ? 'MODO PRUEBA · TODO CERRADO'
        : `MODO PRUEBA · HASTA EL DÍA ${preview}`
  }
  if (revealedDay >= TOTAL_DAYS) return 'FELIZ NAVIDAD'
  const remaining = revealedDay === 0 ? daysUntilDecember() : TOTAL_DAYS - revealedDay
  return `Faltan ${remaining} ${remaining === 1 ? 'día' : 'días'}`
}

export default function App() {
  const revealedDay = useMemo(() => getRevealedDay(preview), [])
  const [opened, setOpened] = useState<Set<number>>(() => initialOpened(revealedDay))
  const [hintDay, setHintDay] = useState<number | null>(null)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const selected =
    selectedDay === null ? undefined : [demoDay, ...days].find((item) => item.day === selectedDay)

  useEffect(() => {
    if (preview !== null) return
    try {
      window.localStorage.setItem(storageKey(), JSON.stringify([...opened]))
    } catch {
      // El almacenamiento puede estar desactivado; no es crítico.
    }
  }, [opened])

  useEffect(() => {
    if (hintDay === null) return
    const timeout = window.setTimeout(() => setHintDay(null), 1800)
    return () => window.clearTimeout(timeout)
  }, [hintDay])

  const closeDialog = useCallback(() => setSelectedDay(null), [])

  const handleTile = useCallback((day: number, state: TileState) => {
    if (state === 'locked') {
      setHintDay(day)
      return
    }
    if (day !== 0) {
      setOpened((previous) => new Set(previous).add(day))
    }
    setSelectedDay(day)
  }, [])

  return (
    <div className="app">
      <header className="site-header">
        <span className="site-header__brand">{config.title}</span>
      </header>

      <main>
        <section className="intro">
          <h1 className="intro__headline">{config.headline}</h1>
          <div className="intro__countdown">
            <span className="intro__line" />
            <span>{countdownLabel(revealedDay)}</span>
            <span className="intro__line" />
          </div>
        </section>

        <section className="calendar-section" aria-label="Calendario de adviento">
          <div className="calendar">
            {days.map((item) => {
              const state: TileState = opened.has(item.day)
                ? 'open'
                : item.day <= revealedDay
                  ? 'ready'
                  : 'locked'

              return (
                <DayTile
                  key={item.day}
                  data={item}
                  state={state}
                  isToday={preview === null && revealedDay === item.day}
                  hint={hintDay === item.day}
                  onSelect={handleTile}
                />
              )
            })}
          </div>
        </section>

        <section className="demo-section" aria-label="Baldosa de ejemplo">
          <p className="demo-section__label">Ejemplo · se abre y se cierra cuando quieras</p>
          <div className="demo-section__tile">
            <DayTile
              data={demoDay}
              state="ready"
              isToday={false}
              hint={false}
              onSelect={handleTile}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__credit">
          <span>AUTOR: </span>
          <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
            {config.author}
          </a>
          <a
            className="site-footer__insta"
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de marcoszueco"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
        <p>{config.footer}</p>
      </footer>

      {selected && <DayDialog data={selected} onClose={closeDialog} />}
    </div>
  )
}

interface DayTileProps {
  data: AdventDay
  state: TileState
  isToday: boolean
  hint: boolean
  onSelect: (day: number, state: TileState) => void
}

function DayTile({ data, state, isToday, hint, onSelect }: DayTileProps) {
  const label = data.demo
    ? 'Abrir la ventana de prueba (se puede volver a abrir cuando quieras)'
    : state === 'locked'
      ? `Día ${data.day}, se abre el ${data.day} de diciembre`
      : state === 'open'
        ? `Ver de nuevo el día ${data.day}`
        : `Abrir día ${data.day}${data.special ? ', la foto especial' : ''}`

  const classes = [
    'tile',
    `tile--${data.color}`,
    `tile--shape-${data.shape}`,
    data.wide ? 'tile--wide' : '',
    data.tall ? 'tile--tall' : '',
    data.special ? 'tile--special' : '',
    data.demo ? 'tile--demo' : '',
    state === 'locked' ? 'tile--locked' : '',
    state === 'ready' ? 'tile--ready' : '',
    state === 'open' ? 'tile--open' : '',
    isToday ? 'tile--today' : '',
    hint ? 'tile--hint' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classes}
      aria-label={label}
      onClick={() => onSelect(data.day, state)}
    >
      {state === 'open' ? (
        <span className="tile__photo">
          <DayPhoto day={data.photoDay ?? data.day} file={data.photoFile} />
        </span>
      ) : (
        <span className="tile__face" aria-hidden="true">
          <span className="tile__label">{data.demo ? 'prueba' : 'día'}</span>
          <span className="tile__number">{data.demo ? '✦' : data.day}</span>
          {data.special && <span className="tile__special">especial</span>}
          {data.demo && <span className="tile__special">ejemplo</span>}
        </span>
      )}
      {hint && <span className="tile__hint">¡Aún no! Día {data.day}</span>}
    </button>
  )
}

function DayDialog({ data, onClose }: { data: AdventDay; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const showMusic = Boolean(data.musicEnabled && data.musicUrl)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={data.demo ? 'Ventana de ejemplo' : `Día ${data.day}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="dialog__close" onClick={onClose} aria-label="Cerrar">
          <span aria-hidden="true">×</span>
        </button>
        <div className="dialog__media">
          <DayPhoto day={data.photoDay ?? data.day} file={data.photoFile} />
        </div>
        <div className={`dialog__caption${showMusic ? ' dialog__caption--with-music' : ''}`}>
          <p className="dialog__eyebrow">
            {data.demo ? 'Ejemplo · así se abre cada día' : `Día ${data.day}${data.special ? ' · especial' : ''}`}
          </p>
          <p className="dialog__phrase">{data.phrase}</p>
        </div>
        {showMusic && (
          <a
            className="dialog__music"
            href={data.musicUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escuchar la canción del día ${data.day || 'de prueba'}`}
            title="Escuchar canción"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M19 3v12.5a2.5 2.5 0 1 1-1.5-2.29V6.1l-8 1.6v9.8a2.5 2.5 0 1 1-1.5-2.29V5l11-2z" />
            </svg>
          </a>
        )}
      </div>
    </div>
  )
}

function DayPhoto({ day, file }: { day: number; file?: string }) {
  const [failed, setFailed] = useState(false)
  const name = String(day).padStart(2, '0')
  const fileName = file ?? `${name}.${config.photoExtension}`

  if (failed) {
    return (
      <span className="photo-fallback">
        <span className="photo-fallback__label">foto</span>
        <span className="photo-fallback__text">{name}</span>
      </span>
    )
  }

  return (
    <img
      className="photo"
      src={`${import.meta.env.BASE_URL}fotos/${fileName}`}
      alt={file ? 'Foto de ejemplo' : `Foto del día ${day}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
