const STORAGE_KEY = 'theme'
const COOKIE_KEY = 'theme'
const SHARED_DOMAIN = 'hirafa.web.id'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

function isTheme(value) {
  return value === 'light' || value === 'dark'
}

function readCookie() {
  try {
    const prefix = `${COOKIE_KEY}=`
    const item = document.cookie
      .split('; ')
      .find((row) => row.startsWith(prefix))

    if (item === undefined) return null

    const value = decodeURIComponent(item.slice(prefix.length))
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

function readLocal() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

function writeLocal(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    return
  }
}

function writeCookie(theme) {
  try {
    const host = window.location.hostname
    const domain =
      host === SHARED_DOMAIN || host.endsWith(`.${SHARED_DOMAIN}`)
        ? `; Domain=.${SHARED_DOMAIN}`
        : ''
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''

    document.cookie = `${COOKIE_KEY}=${theme}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${domain}${secure}`
  } catch {
    return
  }
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  return theme
}

export function getCurrentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function setTheme(theme) {
  const nextTheme = isTheme(theme) ? theme : getSystemTheme()
  writeLocal(nextTheme)
  writeCookie(nextTheme)
  return applyTheme(nextTheme)
}

export function toggleTheme() {
  return setTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark')
}

export function subscribeTheme(onChange) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const apply = (theme) => {
    applyTheme(theme)
    onChange(theme)
  }

  const refreshFromShared = () => {
    const cookieTheme = readCookie()
    const localTheme = readLocal()
    const storedTheme = cookieTheme ?? localTheme

    if (storedTheme === null) {
      apply(getSystemTheme())
      return
    }

    if (cookieTheme === null) writeCookie(storedTheme)
    if (localTheme !== storedTheme) writeLocal(storedTheme)
    apply(storedTheme)
  }

  const handleMediaChange = () => {
    const storedTheme = readCookie() ?? readLocal()
    if (storedTheme === null) apply(getSystemTheme())
  }

  const handleStorage = (event) => {
    if (event.key !== STORAGE_KEY) return

    if (isTheme(event.newValue)) {
      writeCookie(event.newValue)
      apply(event.newValue)
      return
    }

    refreshFromShared()
  }

  const handleVisibility = () => {
    if (document.visibilityState === 'hidden') return
    refreshFromShared()
  }

  refreshFromShared()

  window.addEventListener('storage', handleStorage)
  window.addEventListener('focus', refreshFromShared)
  mediaQuery.addEventListener('change', handleMediaChange)
  document.addEventListener('visibilitychange', handleVisibility)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener('focus', refreshFromShared)
    mediaQuery.removeEventListener('change', handleMediaChange)
    document.removeEventListener('visibilitychange', handleVisibility)
  }
}
