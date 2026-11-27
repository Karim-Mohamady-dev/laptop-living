import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  BatteryFull,
  Check,
  Cpu,
  Feather,
  Globe,
  Keyboard,
  Leaf,
  Memory,
  Plug,
  ShoppingCart,
  SpeakerHigh,
  Star,
  Sun,
  Trash,
  X,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type ModelId = 'air' | 'pro' | 'max'
type ColorId = 'silver' | 'graphite' | 'blue'
type RamId = '8' | '16' | '32'
type StorageId = '256' | '512' | '1024'

interface CartItem {
  id: number
  model: ModelId
  color: ColorId
  ram: RamId
  storage: StorageId
  price: number
}

const MODELS: Record<
  ModelId,
  { basePrice: number; baseRam: RamId; baseStorage: StorageId; batteryH: number; weightKg: string }
> = {
  air: { basePrice: 999, baseRam: '8', baseStorage: '256', batteryH: 18, weightKg: '1.1' },
  pro: { basePrice: 1499, baseRam: '16', baseStorage: '512', batteryH: 20, weightKg: '1.4' },
  max: { basePrice: 1999, baseRam: '32', baseStorage: '1024', batteryH: 22, weightKg: '1.8' },
}

const RAM_PRICE: Record<RamId, number> = { '8': 0, '16': 150, '32': 350 }
const STORAGE_PRICE: Record<StorageId, number> = { '256': 0, '512': 150, '1024': 350 }
const RAM_LABEL: Record<RamId, string> = { '8': '8 GB', '16': '16 GB', '32': '32 GB' }
const STORAGE_LABEL: Record<StorageId, string> = { '256': '256 GB', '512': '512 GB', '1024': '1 TB' }

const COLOR_STYLE: Record<ColorId, { body: string; base: string; screen: string; key: string }> = {
  silver: { body: '#e9eaec', base: '#d3d5d8', screen: '#cfe8f2', key: '#b9bcc0' },
  graphite: { body: '#43474d', base: '#33363b', screen: '#cfe8f2', key: '#2b2e33' },
  blue: { body: '#a9cbe4', base: '#8fb8d8', screen: '#dceefb', key: '#7ba7c9' },
}

const STATE_KEY = 'laptop-living-state'

interface SavedState {
  model: ModelId
  color: ColorId
  ram: RamId
  storage: StorageId
  cart: CartItem[]
}

function loadState(): SavedState {
  const fallback: SavedState = { model: 'air', color: 'silver', ram: '8', storage: '256', cart: [] }
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<SavedState>
    return {
      model: parsed.model && MODELS[parsed.model] ? parsed.model : 'air',
      color: parsed.color && COLOR_STYLE[parsed.color] ? parsed.color : 'silver',
      ram: parsed.ram && RAM_PRICE[parsed.ram] !== undefined ? parsed.ram : '8',
      storage: parsed.storage && STORAGE_PRICE[parsed.storage] !== undefined ? parsed.storage : '256',
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
    }
  } catch {
    return fallback
  }
}

function formatPrice(n: number): string {
  return '$' + n.toLocaleString('en-US')
}

/** Bright living-room scene with a CSS/SVG laptop — no photos. */
function LivingRoomScene({ color, label }: { color: ColorId; label: string }) {
  const c = COLOR_STYLE[color]
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={label}
      className="h-auto w-full drop-shadow-xl"
    >
      <defs>
        <linearGradient id="wallLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fdf6e3" />
          <stop offset="100%" stopColor="#f3ead6" />
        </linearGradient>
        <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eaf7fd" />
          <stop offset="100%" stopColor={c.screen} />
        </linearGradient>
        <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff7d6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* wall + floor */}
      <rect x="0" y="0" width="640" height="330" fill="url(#wallLight)" />
      <rect x="0" y="330" width="640" height="130" fill="#e9dcc3" />
      <rect x="0" y="330" width="640" height="8" fill="#dccfb2" />

      {/* window with sunlight */}
      <rect x="36" y="36" width="170" height="200" rx="14" fill="#ffffff" stroke="#e3d9c2" strokeWidth="4" />
      <rect x="52" y="52" width="138" height="168" rx="8" fill="#bfe3f2" />
      <circle cx="150" cy="92" r="26" fill="#ffd66b" />
      <circle cx="150" cy="92" r="38" fill="#ffd66b" opacity="0.25" />
      <path d="M52 190 Q100 150 142 188 Q170 168 190 184 L190 220 L52 220 Z" fill="#ffffff" opacity="0.85" />
      <path d="M52 205 Q110 175 190 202 L190 220 L52 220 Z" fill="#ffffff" opacity="0.7" />
      <line x1="121" y1="52" x2="121" y2="220" stroke="#ffffff" strokeWidth="5" />
      <line x1="52" y1="136" x2="190" y2="136" stroke="#ffffff" strokeWidth="5" />
      <polygon points="206,236 420,236 560,330 330,330" fill="url(#sunBeam)" />

      {/* wall art */}
      <rect x="470" y="48" width="120" height="86" rx="10" fill="#ffffff" stroke="#e3d9c2" strokeWidth="3" />
      <circle cx="530" cy="91" r="26" fill="#f6c9a0" />
      <path d="M500 118 Q530 78 560 118" fill="none" stroke="#7fb3a0" strokeWidth="5" strokeLinecap="round" />

      {/* sofa */}
      <rect x="380" y="230" width="230" height="96" rx="22" fill="#f2e7d8" stroke="#e0d2b8" strokeWidth="3" />
      <rect x="392" y="196" width="96" height="52" rx="18" fill="#f7efe0" stroke="#e0d2b8" strokeWidth="3" />
      <rect x="500" y="196" width="96" height="52" rx="18" fill="#f7efe0" stroke="#e0d2b8" strokeWidth="3" />
      <rect x="392" y="288" width="206" height="18" rx="9" fill="#e8dcc4" />
      <rect x="392" y="238" width="60" height="46" rx="12" fill="#f9d976" />
      <rect x="540" y="238" width="54" height="46" rx="12" fill="#a8c8e0" />
      <rect x="388" y="326" width="14" height="26" rx="4" fill="#b09a76" />
      <rect x="588" y="326" width="14" height="26" rx="4" fill="#b09a76" />

      {/* plant */}
      <path d="M96 330 L96 352 L150 352 L150 330 Z" fill="#d98a5f" />
      <path d="M92 330 L154 330 L146 352 L100 352 Z" fill="#c97a4e" />
      <path d="M123 330 C100 300 84 268 92 232 C112 258 122 292 123 330 Z" fill="#5d9c6a" />
      <path d="M123 330 C146 296 162 262 154 226 C134 252 124 290 123 330 Z" fill="#6fae7d" />
      <path d="M123 330 C122 292 118 252 104 220 C124 240 130 282 131 330 Z" fill="#4c8a5a" />
      <path d="M123 330 C124 292 132 256 148 228 C130 254 126 296 125 330 Z" fill="#7fb98c" />

      {/* rug */}
      <ellipse cx="320" cy="392" rx="250" ry="34" fill="#f6efe0" stroke="#e6d9bd" strokeWidth="3" />
      <ellipse cx="320" cy="392" rx="190" ry="24" fill="none" stroke="#e6d9bd" strokeWidth="2" />

      {/* table */}
      <rect x="150" y="352" width="340" height="14" rx="6" fill="#c9a06c" />
      <rect x="150" y="352" width="340" height="5" rx="2" fill="#d9b47e" />
      <rect x="176" y="366" width="12" height="52" rx="4" fill="#a9855a" />
      <rect x="452" y="366" width="12" height="52" rx="4" fill="#a9855a" />

      {/* laptop */}
      <g>
        {/* screen */}
        <rect x="238" y="238" width="164" height="112" rx="10" fill={c.body} stroke="#9aa0a6" strokeWidth="2" />
        <rect x="248" y="247" width="144" height="94" rx="5" fill="url(#screenGlow)" />
        <text x="320" y="288" textAnchor="middle" fontSize="26" fontWeight="800" fill="#334155" fontFamily="Manrope, sans-serif" letterSpacing="4">LUMA</text>
        <text x="320" y="310" textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="Manrope, sans-serif">Light. Bright. Yours.</text>
        <circle cx="320" cy="244" r="2.5" fill="#64748b" />
        {/* base */}
        <path d="M216 352 L424 352 L440 366 L200 366 Z" fill={c.base} stroke="#9aa0a6" strokeWidth="2" />
        <rect x="292" y="352" width="56" height="6" rx="3" fill="#9aa0a6" opacity="0.6" />
        {/* keyboard hint on the base edge */}
        <rect x="248" y="354" width="30" height="4" rx="2" fill={c.key} />
        <rect x="362" y="354" width="30" height="4" rx="2" fill={c.key} />
      </g>

      {/* coffee cup */}
      <rect x="428" y="330" width="26" height="22" rx="4" fill="#ffffff" stroke="#d8cbb2" strokeWidth="2" />
      <path d="M454 336 q12 4 0 12" fill="none" stroke="#d8cbb2" strokeWidth="3" />
      <path d="M436 322 q4 -6 0 -10 M446 322 q4 -6 0 -10" fill="none" stroke="#cbbfa5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [saved, setSaved] = useState<SavedState>(() => loadState())
  const [cartOpen, setCartOpen] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const { model, color, ram, storage, cart } = saved
  const modelInfo = MODELS[model]

  const total = useMemo(
    () =>
      modelInfo.basePrice +
      (RAM_PRICE[ram] - RAM_PRICE[modelInfo.baseRam]) +
      (STORAGE_PRICE[storage] - STORAGE_PRICE[modelInfo.baseStorage]),
    [modelInfo, ram, storage],
  )

  const ramDelta = RAM_PRICE[ram] - RAM_PRICE[modelInfo.baseRam]
  const storageDelta = STORAGE_PRICE[storage] - STORAGE_PRICE[modelInfo.baseStorage]
  const cartCount = cart.length
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('laptop-living-lang', lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(saved))
    } catch {
      // storage unavailable
    }
  }, [saved])

  function update(patch: Partial<SavedState>) {
    setSaved((prev) => ({ ...prev, ...patch }))
  }

  function selectModel(m: ModelId) {
    update({ model: m, ram: MODELS[m].baseRam, storage: MODELS[m].baseStorage })
  }

  function addToCart() {
    const item: CartItem = { id: Date.now(), model, color, ram, storage, price: total }
    update({ cart: [...cart, item] })
    setJustAdded(true)
    setOrderPlaced(false)
    window.setTimeout(() => setJustAdded(false), 2500)
  }

  function removeItem(id: number) {
    update({ cart: cart.filter((item) => item.id !== id) })
  }

  function checkout() {
    setOrderPlaced(true)
    update({ cart: [] })
  }

  const modelIds: ModelId[] = ['air', 'pro', 'max']
  const colorIds: ColorId[] = ['silver', 'graphite', 'blue']
  const ramIds: RamId[] = ['8', '16', '32']
  const storageIds: StorageId[] = ['256', '512', '1024']

  const specRows = [
    { icon: Cpu, label: t('models.specLabels.chip'), value: t('models.' + model + '.chip') },
    { icon: Memory, label: t('models.specLabels.ram'), value: t('models.' + model + '.ram') },
    { icon: BatteryFull, label: t('models.specLabels.battery'), value: t('models.' + model + '.battery') },
    { icon: Feather, label: t('models.specLabels.weight'), value: t('models.' + model + '.weight') },
  ]

  const features = [
    { icon: Sun, title: t('features.f1.title'), text: t('features.f1.text') },
    { icon: Keyboard, title: t('features.f2.title'), text: t('features.f2.text') },
    { icon: SpeakerHigh, title: t('features.f3.title'), text: t('features.f3.text') },
    { icon: Plug, title: t('features.f4.title'), text: t('features.f4.text') },
  ]

  const reviews = [
    { name: t('reviews.r1.name'), role: t('reviews.r1.role'), text: t('reviews.r1.text') },
    { name: t('reviews.r2.name'), role: t('reviews.r2.role'), text: t('reviews.r2.text') },
    { name: t('reviews.r3.name'), role: t('reviews.r3.role'), text: t('reviews.r3.text') },
  ]

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-slate-800 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#fdfcf9]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold tracking-[0.25em] text-slate-900">LUMA</span>
            <span className="hidden text-xs font-medium text-stone-500 sm:inline">{t('header.brandSub')}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-stone-600 md:flex">
            <a href="#specs" className="transition hover:text-slate-900">{t('header.navSpecs')}</a>
            <a href="#configure" className="transition hover:text-slate-900">{t('header.navConfigure')}</a>
            <a href="#reviews" className="transition hover:text-slate-900">{t('header.navReviews')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-700 transition hover:border-stone-400"
            >
              <Globe size={16} weight="bold" />
              {t('header.langName')}
            </button>
            <button
              type="button"
              onClick={() => {
                setCartOpen(true)
                setOrderPlaced(false)
              }}
              className="relative flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-700"
              aria-label={t('header.cart')}
            >
              <ShoppingCart size={17} weight="bold" />
              <span className="hidden sm:inline">{t('header.cart')}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -end-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[11px] font-extrabold text-slate-900">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
              <Sun size={14} weight="fill" />
              {t('hero.badge')}
            </span>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-stone-500">{t('hero.eyebrow')}</p>
            <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] text-slate-900 sm:text-6xl">
              {t('hero.titleA')}
              <br />
              <span className="text-sky-700">{t('hero.titleB')}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">{t('hero.subtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#configure"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                {t('hero.ctaConfigure')}
                <ArrowRight size={16} weight="bold" className="rtl:rotate-180" />
              </a>
              <a
                href="#specs"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-stone-400"
              >
                {t('hero.ctaSpecs')}
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs font-medium text-stone-500">
              <Leaf size={14} className="text-emerald-600" />
              {t('hero.note')}
            </p>
          </div>
          <div className="rounded-[2rem] border border-stone-200 bg-white p-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]">
            <LivingRoomScene color={color} label={t('scene.caption')} />
            <p className="px-3 pb-2 pt-1 text-center text-xs text-stone-500">{t('scene.caption')}</p>
          </div>
        </section>

        {/* Models / specs */}
        <section id="specs" className="scroll-mt-24 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">{t('models.eyebrow')}</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{t('models.title')}</h2>
            <p className="mt-3 max-w-2xl text-stone-600">{t('models.subtitle')}</p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {modelIds.map((m) => {
                const info = MODELS[m]
                const active = m === model
                return (
                  <article
                    key={m}
                    className={
                      'flex flex-col rounded-3xl border-2 bg-[#fdfcf9] p-6 transition ' +
                      (active ? 'border-slate-900 shadow-lg' : 'border-stone-200 hover:border-stone-400')
                    }
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900">{t('models.' + m + '.name')}</h3>
                      {active && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                          <Check size={12} weight="bold" />
                          {t('models.selected')}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{t('models.' + m + '.tagline')}</p>
                    <p className="mt-4 text-3xl font-extrabold text-slate-900">
                      <span className="text-sm font-semibold text-stone-500">{t('models.priceFrom')} </span>
                      {formatPrice(info.basePrice)}
                    </p>
                    <dl className="mt-5 space-y-2.5 border-t border-stone-200 pt-5 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-stone-500">{t('models.specLabels.chip')}</dt>
                        <dd className="font-bold text-slate-800">{t('models.' + m + '.chip')}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-stone-500">{t('models.specLabels.ram')}</dt>
                        <dd className="font-bold text-slate-800">{t('models.' + m + '.ram')}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-stone-500">{t('models.specLabels.battery')}</dt>
                        <dd className="font-bold text-slate-800">{t('models.' + m + '.battery')}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-stone-500">{t('models.specLabels.weight')}</dt>
                        <dd className="font-bold text-slate-800">{t('models.' + m + '.weight')}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => selectModel(m)}
                      disabled={active}
                      className={
                        'mt-6 rounded-full py-2.5 text-sm font-bold transition ' +
                        (active
                          ? 'cursor-default bg-stone-200 text-stone-500'
                          : 'bg-slate-900 text-white hover:bg-slate-700')
                      }
                    >
                      {active ? t('models.selected') : t('models.select')}
                    </button>
                  </article>
                )
              })}
            </div>

            {/* Live spec strip for the selected model */}
            <div className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-slate-900 p-6 text-white sm:grid-cols-4">
              {specRows.map((row) => (
                <div key={row.label} className="flex flex-col gap-1.5">
                  <row.icon size={22} weight="duotone" className="text-amber-300" />
                  <span className="text-xs font-medium text-slate-300">{row.label}</span>
                  <span className="text-lg font-extrabold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">{t('colors.eyebrow')}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{t('colors.title')}</h2>
          <p className="mt-3 max-w-2xl text-stone-600">{t('colors.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {colorIds.map((c) => {
              const active = c === color
              const swatch =
                c === 'silver' ? 'bg-[#e9eaec]' : c === 'graphite' ? 'bg-[#43474d]' : 'bg-[#a9cbe4]'
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => update({ color: c })}
                  className={
                    'flex items-center gap-3 rounded-full border-2 bg-white py-2 pe-5 ps-2 text-sm font-bold transition ' +
                    (active ? 'border-slate-900 shadow-md' : 'border-stone-200 hover:border-stone-400')
                  }
                  aria-pressed={active}
                >
                  <span className={'h-9 w-9 rounded-full border border-stone-300 ' + swatch} />
                  {t('colors.' + c)}
                  {active && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900">
                      <Check size={14} weight="bold" />
                      {t('colors.selected')}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* Configure */}
        <section id="configure" className="scroll-mt-24 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">{t('configure.eyebrow')}</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{t('configure.title')}</h2>
            <p className="mt-3 max-w-2xl text-stone-600">{t('configure.subtitle')}</p>

            <div className="mt-10 grid gap-6 lg:grid-cols-5">
              <div className="space-y-8 rounded-3xl border border-stone-200 bg-[#fdfcf9] p-6 sm:p-8 lg:col-span-3">
                <fieldset>
                  <legend className="text-sm font-bold text-slate-900">{t('configure.ramLabel')}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ramIds.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => update({ ram: r })}
                        aria-pressed={r === ram}
                        className={
                          'rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ' +
                          (r === ram
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-stone-300 bg-white text-slate-700 hover:border-stone-500')
                        }
                      >
                        {RAM_LABEL[r]}
                        {RAM_PRICE[r] > 0 && ' · +' + formatPrice(RAM_PRICE[r])}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-bold text-slate-900">{t('configure.storageLabel')}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {storageIds.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => update({ storage: s })}
                        aria-pressed={s === storage}
                        className={
                          'rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ' +
                          (s === storage
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-stone-300 bg-white text-slate-700 hover:border-stone-500')
                        }
                      >
                        {STORAGE_LABEL[s]}
                        {STORAGE_PRICE[s] > 0 && ' · +' + formatPrice(STORAGE_PRICE[s])}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
                  <LivingRoomScene color={color} label={t('scene.caption')} />
                </div>
              </div>

              {/* Summary */}
              <aside className="flex flex-col rounded-3xl bg-slate-900 p-6 text-white sm:p-8 lg:col-span-2">
                <h3 className="text-lg font-extrabold">{t('configure.summary')}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {t('models.' + model + '.name')} · {t('colors.' + color)} · {RAM_LABEL[ram]} ·{' '}
                  {STORAGE_LABEL[storage]}
                </p>
                <dl className="mt-6 space-y-3 border-t border-slate-700 pt-6 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">{t('configure.basePrice')}</dt>
                    <dd className="font-bold">{formatPrice(modelInfo.basePrice)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">{t('configure.ramPrice')}</dt>
                    <dd className="font-bold">{ramDelta === 0 ? '—' : (ramDelta > 0 ? '+' : '') + formatPrice(ramDelta)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">{t('configure.storagePrice')}</dt>
                    <dd className="font-bold">{storageDelta === 0 ? '—' : (storageDelta > 0 ? '+' : '') + formatPrice(storageDelta)}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-slate-700 pt-4 text-base">
                    <dt className="font-bold">{t('configure.total')}</dt>
                    <dd className="text-2xl font-extrabold text-amber-300">{formatPrice(total)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={addToCart}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-900 transition hover:bg-amber-300"
                >
                  <ShoppingCart size={18} weight="bold" />
                  {t('configure.addToCart')}
                </button>
                {justAdded && (
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-bold text-emerald-300">
                    <Check size={16} weight="bold" />
                    {t('configure.added')}
                  </p>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">{t('features.eyebrow')}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{t('features.title')}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article key={f.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <f.icon size={22} weight="duotone" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-24 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">{t('reviews.eyebrow')}</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{t('reviews.title')}</h2>
            <p className="mt-3 max-w-2xl text-stone-600">{t('reviews.subtitle')}</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="flex flex-col rounded-3xl border border-stone-200 bg-[#fdfcf9] p-6">
                  <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={18} weight="fill" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-stone-700">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-stone-200 pt-4">
                    <p className="text-sm font-extrabold text-slate-900">{r.name}</p>
                    <p className="text-xs text-stone-500">{r.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-2xl font-extrabold tracking-[0.25em] text-slate-900">LUMA</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-500">{t('footer.demo')}</p>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-stone-400">{t('footer.credit')}</p>
          <p className="mt-2 text-xs text-stone-400">{t('footer.rights')}</p>
        </div>
      </footer>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t('cart.title')}>
          <button
            type="button"
            aria-label={t('cart.close')}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-slate-900/50"
          />
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <h2 className="text-lg font-extrabold text-slate-900">{t('cart.title')}</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={t('cart.close')}
                className="rounded-full p-2 text-stone-500 transition hover:bg-stone-100 hover:text-slate-900"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            {orderPlaced ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check size={28} weight="bold" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">{t('cart.demoTitle')}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{t('cart.demoText')}</p>
                <button
                  type="button"
                  onClick={() => {
                    setOrderPlaced(false)
                    setCartOpen(false)
                  }}
                  className="mt-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
                >
                  {t('cart.close')}
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingCart size={40} className="text-stone-300" />
                <p className="font-bold text-slate-800">{t('cart.empty')}</p>
                <p className="text-sm text-stone-500">{t('cart.emptyHint')}</p>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                  {cart.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fdfcf9] p-4">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          {t('models.' + item.model + '.name')} · {t('colors.' + item.color)}
                        </p>
                        <p className="mt-1 text-xs text-stone-500">
                          {t('cart.item')} · {RAM_LABEL[item.ram]} · {STORAGE_LABEL[item.storage]}
                        </p>
                        <p className="mt-2 text-sm font-extrabold text-slate-900">{formatPrice(item.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={t('cart.remove')}
                        className="rounded-full p-2 text-stone-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-stone-200 px-5 py-5">
                  <div className="flex justify-between text-sm font-bold text-slate-900">
                    <span>{t('cart.subtotal')}</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={checkout}
                    className="mt-4 w-full rounded-full bg-slate-900 py-3.5 text-sm font-extrabold text-white transition hover:bg-slate-700"
                  >
                    {t('cart.checkout')}
                  </button>
                  <p className="mt-3 text-center text-xs text-stone-500">{t('cart.checkoutNote')}</p>
                  <button
                    type="button"
                    onClick={() => update({ cart: [] })}
                    className="mt-2 w-full rounded-full py-2 text-xs font-bold text-stone-500 transition hover:text-red-600"
                  >
                    {t('cart.clear')}
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
