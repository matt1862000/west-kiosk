type RouteHandler = (route: string) => void

let handler: RouteHandler | null = null

export function getRoute(): string {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash || 'home'
}

export function navigate(route: string): void {
  const clean = route.replace(/^#\/?/, '')
  if (getRoute() === clean) {
    handler?.(clean)
    return
  }
  window.location.hash = `#/${clean}`
}

export function startRouter(onRoute: RouteHandler): void {
  handler = onRoute
  const notify = () => onRoute(getRoute())
  window.addEventListener('hashchange', notify)
  notify()
}
