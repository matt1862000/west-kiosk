const IDLE_MS = 3 * 60 * 1000 // return home after 3 minutes idle
const WARNING_MS = IDLE_MS - 30_000

let idleTimer: number | undefined
let warningTimer: number | undefined
let onIdle: (() => void) | null = null
let onWarning: ((secondsLeft: number) => void) | null = null
let onActivity: (() => void) | null = null

function clearTimers(): void {
  if (idleTimer) window.clearTimeout(idleTimer)
  if (warningTimer) window.clearTimeout(warningTimer)
  idleTimer = undefined
  warningTimer = undefined
}

export function resetIdleTimers(): void {
  clearTimers()
  onActivity?.()
  warningTimer = window.setTimeout(() => onWarning?.(30), WARNING_MS)
  idleTimer = window.setTimeout(() => onIdle?.(), IDLE_MS)
}

export function startIdleWatch(options: {
  onIdle: () => void
  onWarning?: (secondsLeft: number) => void
  onActivity?: () => void
}): void {
  onIdle = options.onIdle
  onWarning = options.onWarning ?? null
  onActivity = options.onActivity ?? null

  const bump = () => resetIdleTimers()
  ;['pointerdown', 'pointermove', 'keydown', 'touchstart', 'scroll'].forEach((evt) => {
    window.addEventListener(evt, bump, { passive: true })
  })
  resetIdleTimers()
}

export function enterFullscreen(): void {
  const el = document.documentElement
  if (!document.fullscreenElement) {
    void el.requestFullscreen?.().catch(() => {
      /* kiosk may already be fullscreen via browser flags */
    })
  }
}
