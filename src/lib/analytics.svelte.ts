// Google Analytics on the site's public pages, for visitors who agree to it. Nothing is fetched from Google
// before that. It never runs in the app: a plan, and even its address, is the business of whoever drew it.

type Choice = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

// Not secret: it is in the page of every site that uses one. Only the live site counts, so a copy of the
// project running anywhere else asks nothing and sends nothing.
const ID = 'G-6EKRE7Y17Y'
const HOST = 'floorplan.ferma.in'
const KEY = 'floorplan-analytics'

/** Whether the question is on the page. */
export const asking = $state({ now: false })

let loaded = false

export const live = () => location.hostname === HOST

const flag = (stopped: boolean) => {
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${ID}`] = stopped
}

// Google's script reads the `arguments` object itself: an array pushed in its place is ignored.
function gtag(..._: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  ;(window.dataLayer ??= []).push(arguments)
}

// Storage can be refused, as it is in some private windows. Then the visitor is asked each time.
function remembered(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

function load() {
  if (loaded) return
  loaded = true
  flag(false)
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  gtag('js', new Date())
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`
  document.head.append(script)
}

/** Does what the visitor chose before, or asks. */
export function start() {
  if (!live()) return
  const choice = remembered()
  if (choice === 'granted') load()
  else if (choice !== 'denied') asking.now = true
}

/** Stops counting in this page, for when the browser's Back button leads from it into the app. */
export function stop() {
  flag(true)
}

/** The visitor's answer. */
export function choose(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // Nothing to do: the choice still holds for this visit.
  }
  asking.now = false
  if (choice === 'granted') return load()
  if (!loaded) return
  // First, or Google's script writes its cookies again as the page is left.
  stop()
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!name.startsWith('_ga')) continue
    // Google sets its cookies as widely as it can, which here is on ferma.in.
    for (const domain of ['', `; domain=${HOST}`, '; domain=ferma.in']) document.cookie = `${name}=; path=/; max-age=0${domain}`
  }
  // What has loaded cannot be unloaded, so the page starts again without it.
  location.reload()
}
