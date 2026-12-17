'use client'

import Image, { type ImageLoader } from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { getSupabaseBrowserClient } from '@/lib/supabase/browser'

type Garment = 'dress' | 'shirt' | 'trousers' | 'blazer' | 'native' | 'polo' | 'set'
type Scene = 'blue' | 'mist' | 'slate' | 'gold' | 'aqua'

const productPhotos = {
  jeans: 'https://images.unsplash.com/photo-1746591847545-33d872de8411',
  polo: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d',
  hoodie: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
  bag: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa',
  shoes: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
}

type Product = {
  id: string
  name: string
  description: string
  price: number
  category: string
  scene: Scene
  imageUrl: string
}

type BagItem = {
  id: string
  productId: string
  size: string
}

const newArrivals: Product[] = [
  {
    id: 'jeans',
    name: 'Relaxed baggy jeans',
    description: 'Roomy, easy-wear washed denim',
    price: 42000,
    category: 'Jeans',
    scene: 'mist',
    imageUrl: productPhotos.jeans,
  },
  {
    id: 'polo',
    name: 'Essential cotton polo',
    description: 'A clean, comfortable everyday layer',
    price: 28000,
    category: 'Polos',
    scene: 'blue',
    imageUrl: productPhotos.polo,
  },
  {
    id: 'hoodie',
    name: 'Everyday fleece hoodie',
    description: 'Soft fleece with a relaxed fit',
    price: 52000,
    category: 'Hoodies',
    scene: 'slate',
    imageUrl: productPhotos.hoodie,
  },
  {
    id: 'bag',
    name: 'Essential carry-all bag',
    description: 'An easy everyday bag with room for more',
    price: 38000,
    category: 'Bags',
    scene: 'aqua',
    imageUrl: productPhotos.bag,
  },
  {
    id: 'shoes',
    name: 'Everyday street sneakers',
    description: 'A comfortable finish for every look',
    price: 65000,
    category: 'Shoes',
    scene: 'gold',
    imageUrl: productPhotos.shoes,
  },
]

const bestSellers = newArrivals

const categories: {
  title: string
  count: string
  scene: Scene
  imageUrl: string
}[] = [
  { title: 'Jeans', count: 'Denim', scene: 'mist', imageUrl: productPhotos.jeans },
  { title: 'Polos', count: 'Everyday essentials', scene: 'blue', imageUrl: productPhotos.polo },
  { title: 'Hoodies', count: 'Relaxed layers', scene: 'slate', imageUrl: productPhotos.hoodie },
  { title: 'Bags', count: 'Carry your day', scene: 'aqua', imageUrl: productPhotos.bag },
  { title: 'Shoes', count: 'Finishing touches', scene: 'gold', imageUrl: productPhotos.shoes },
]

const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL']

const unsplashImageLoader: ImageLoader = ({ src, width, quality }) => {
  const imageUrl = new URL(src)
  imageUrl.searchParams.set('auto', 'format')
  imageUrl.searchParams.set('fit', 'crop')
  imageUrl.searchParams.set('w', String(width))
  imageUrl.searchParams.set('q', String(quality ?? 80))
  return imageUrl.toString()
}

function ProductImage({
  src,
  alt,
  sizes,
}: {
  src: string
  alt: string
  sizes: string
}) {
  return <Image className="product-photo" src={src} alt={alt} fill sizes={sizes} quality={80} loader={unsplashImageLoader} />
}

function priceLabel(amount: number) {
  return `₦${amount.toLocaleString('en-NG')}`
}

function Icon({
  name,
  size = 20,
}: {
  name: 'menu' | 'search' | 'bag' | 'close' | 'arrow' | 'check'
  size?: number
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (name === 'menu') {
    return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  }
  if (name === 'search') {
    return <svg {...common}><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4 4" /></svg>
  }
  if (name === 'bag') {
    return <svg {...common}><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
  }
  if (name === 'close') {
    return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>
  }
  if (name === 'check') {
    return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>
  }
  return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

function GarmentArt({
  garment,
  colour,
  label,
}: {
  garment: Garment
  colour: string
  label: string
}) {
  return (
    <svg
      className="garment-art"
      viewBox="0 0 400 360"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <ellipse cx="200" cy="316" rx="91" ry="11" fill="#263741" opacity=".12" />
      <path d="M200 37c0-11 13-13 13-23 0-5-4-8-9-8" fill="none" stroke="#293b43" strokeWidth="4" strokeLinecap="round" />
      <path d="m200 42-91 46 91 22 91-22-91-46Z" fill="none" stroke="#293b43" strokeWidth="4" strokeLinejoin="round" />
      {garment === 'dress' && (
        <g>
          <path d="m153 92 32 17 15-8 15 8 32-17 26 25-18 50h-110l-18-50 26-25Z" fill={colour} stroke="#253741" strokeOpacity=".22" strokeWidth="2" />
          <path d="M155 167h90l48 137c-60 24-126 24-186 0l48-137Z" fill={colour} stroke="#253741" strokeOpacity=".22" strokeWidth="2" />
          <path d="M200 170v119M175 168l-21 118m71-118 21 118" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
          <path d="M177 111 200 137l23-26" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="3" />
        </g>
      )}
      {garment === 'shirt' && (
        <g>
          <path d="m157 90 43 18 43-18 33 26-22 38-18-11 18 145H146l18-145-18 11-22-38 33-26Z" fill={colour} stroke="#253741" strokeOpacity=".28" strokeWidth="2" />
          <path d="m177 97 23 25 23-25-10 48h-26l-10-48Zm23 48v143" fill="none" stroke="#34464e" strokeOpacity=".58" strokeWidth="2.5" />
          <path d="m151 151 16-8m82 8-16-8" fill="none" stroke="#34464e" strokeOpacity=".45" strokeWidth="2" />
        </g>
      )}
      {garment === 'trousers' && (
        <g>
          <path d="M147 88h106l-5 78 30 134h-62l-16-112-17 112h-62l30-134-4-78Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="M147 111h106M200 112v72m-36-16h72" fill="none" stroke="#fff" strokeOpacity=".34" strokeWidth="3" />
          <path d="M178 108v16m44-16v16" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
        </g>
      )}
      {garment === 'blazer' && (
        <g>
          <path d="m155 87 45 20 45-20 37 31-28 43-19-14 16 135H149l16-135-19 14-28-43 37-31Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="m179 97 21 21 21-21-9 52h-24l-9-52Zm21 52v133m-35-99 14 8m56-8-14 8" fill="none" stroke="#fff" strokeOpacity=".62" strokeWidth="2.5" />
          <circle cx="208" cy="181" r="2.6" fill="#f3d54e" />
          <circle cx="208" cy="202" r="2.6" fill="#f3d54e" />
        </g>
      )}
      {garment === 'native' && (
        <g>
          <path d="m156 88 44 20 44-20 34 29-20 42-17-12 15 126H144l15-126-17 12-20-42 34-29Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="m180 98 20 24 20-24-11 45h-18l-11-45Zm20 45v129m-34-102 16 8m52-8-16 8" fill="none" stroke="#243842" strokeOpacity=".52" strokeWidth="2.5" />
          <path d="M169 166h62" stroke="#e8c94e" strokeWidth="4" />
        </g>
      )}
      {garment === 'polo' && (
        <g>
          <path d="m158 89 42 17 42-17 37 30-22 41-20-14 16 120H147l16-120-20 14-22-41 37-30Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="m180 96 20 26 20-26-10 39h-20l-10-39Zm20 39v126m-35-93 14 7m56-7-14 7" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" />
          <circle cx="207" cy="149" r="2" fill="#f3d54e" />
          <circle cx="207" cy="162" r="2" fill="#f3d54e" />
        </g>
      )}
      {garment === 'set' && (
        <g>
          <path d="m153 87 38 16 9-5 9 5 38-16 26 27-21 37-17-12 14 84h-97l14-84-17 12-21-37 25-27Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="m147 224h106l-6 42 17 42h-55l-10-34-10 34h-55l19-42-6-42Z" fill={colour} stroke="#253741" strokeOpacity=".24" strokeWidth="2" />
          <path d="m180 96 20 24 20-24-9 42h-22l-9-42Zm20 42v74m-39-58 15 7m63-7-15 7" fill="none" stroke="#fff" strokeOpacity=".58" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  )
}

function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-label="A look at the new Princes Luxury collection">
      <ProductImage src={productPhotos.jeans} alt="Baggy denim from the Princes Luxury collection" sizes="(max-width: 760px) 100vw, 60vw" />
      <svg className="hero-rack-art" viewBox="0 0 1100 550" role="img" aria-labelledby="hero-art-title">
        <title id="hero-art-title">A collection of tailored pieces on a rail</title>
        <defs>
          <linearGradient id="hero-blue" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#15abd0" />
            <stop offset="1" stopColor="#1c83b4" />
          </linearGradient>
          <linearGradient id="hero-floor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#15252d" stopOpacity="0" />
            <stop offset="1" stopColor="#15252d" stopOpacity=".4" />
          </linearGradient>
        </defs>
        <rect width="1100" height="550" fill="url(#hero-blue)" />
        <circle cx="893" cy="91" r="174" fill="#31b9d5" opacity=".52" />
        <path d="M80 443h940" stroke="#19343f" strokeWidth="10" />
        <path d="M180 443V115m738 328V115m-738 0h738" fill="none" stroke="#1b303a" strokeWidth="9" />
        <path d="m550 87 0-24c0-14 22-16 22-30 0-8-7-13-15-13" fill="none" stroke="#1b303a" strokeWidth="6" strokeLinecap="round" />
        <path d="m550 96-85 39 85 25 85-25-85-39Z" fill="none" stroke="#1b303a" strokeWidth="5" />
        <path d="M265 109v-16c0-12 20-14 20-27 0-7-5-11-13-11" fill="none" stroke="#1b303a" strokeWidth="6" strokeLinecap="round" />
        <path d="m265 120-89 42 89 24 89-24-89-42Z" fill="none" stroke="#1b303a" strokeWidth="5" />
        <path d="M826 109V93c0-12 20-14 20-27 0-7-5-11-13-11" fill="none" stroke="#1b303a" strokeWidth="6" strokeLinecap="round" />
        <path d="m826 120-89 42 89 24 89-24-89-42Z" fill="none" stroke="#1b303a" strokeWidth="5" />
        <path d="m215 177 50 21 50-21 33 32-26 46-21-15 25 188H154l25-188-21 15-26-46 33-32Z" fill="#fffdf5" />
        <path d="m519 172 31 16 0-6 0 6 31-16 29 23-23 49-18-13 37 184H464l37-184-18 13-23-49 29-23Z" fill="#f4d24c" />
        <path d="m790 177 36 17 36-17 31 28-23 41-20-14 27 182H775l27-182-20 14-23-41 31-28Z" fill="#202c32" />
        <path d="m266 257-23 158m46-158 23 158m238-170 0 170m-28-171-19 171m47-171 19 171m257-170-23 170m47-170 23 170" fill="none" stroke="#75858b" strokeOpacity=".48" strokeWidth="4" />
        <rect y="380" width="1100" height="170" fill="url(#hero-floor)" />
      </svg>
      <div className="hero-tag hero-tag-one">
        <span className="hero-tag-swatch"><ProductImage src={productPhotos.hoodie} alt="" sizes="28px" /></span>
        <span><strong>Everyday fleece hoodie</strong><small>{priceLabel(52000)}</small></span>
      </div>
      <div className="hero-tag hero-tag-two">
        <span className="hero-tag-swatch"><ProductImage src={productPhotos.shoes} alt="" sizes="28px" /></span>
        <span><strong>Street sneakers</strong><small>{priceLabel(65000)}</small></span>
      </div>
      <span className="hero-season">New season</span>
      <a className="hero-preview" href="#new-arrivals">Preview the collection <Icon name="arrow" size={15} /></a>
    </div>
  )
}

function ProductCard({
  product,
  active,
  selectedSize,
  onChoose,
  onSizeChange,
  onAdd,
}: {
  product: Product
  active: boolean
  selectedSize: string
  onChoose: () => void
  onSizeChange: (size: string) => void
  onAdd: () => void
}) {
  const availableSizes = product.category === 'Bags'
    ? ['One size']
    : product.category === 'Shoes'
      ? ['39', '40', '41', '42', '43', '44', '45']
      : sizeOptions

  return (
    <article className="product-card">
      <div className={`product-art-frame scene-${product.scene}`}>
        <span className="new-badge">New</span>
        <ProductImage
          src={product.imageUrl}
          alt={`${product.name} — sample product photo`}
          sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 25vw"
        />
      </div>
      <div className="product-details">
        <div className="product-copy">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <strong className="product-price">{priceLabel(product.price)}</strong>
      </div>
      <div className="product-swatches" aria-label="Available colours">
        <span className="swatch swatch-blue" />
        <span className="swatch swatch-gold" />
        <span className="swatch swatch-dark" />
      </div>
      <button className="size-trigger" type="button" aria-expanded={active} onClick={onChoose}>
        {active ? 'Close size options' : 'Choose size'}
      </button>
      {active && (
        <div className="size-picker">
          <p>Select your size</p>
          <div className="size-options">
            {availableSizes.map((size) => (
              <button
                className={selectedSize === size ? 'size-option is-selected' : 'size-option'}
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                onClick={() => onSizeChange(size)}
              >
                {size}
              </button>
            ))}
          </div>
          <button className="add-to-bag" type="button" disabled={!selectedSize} onClick={onAdd}>
            {selectedSize ? `Add size ${selectedSize} to bag` : 'Select a size to continue'}
          </button>
        </div>
      )}
    </article>
  )
}

function StoreHeader({
  bagCount,
  menuOpen,
  searchOpen,
  onMenuToggle,
  onSearchToggle,
  onBagToggle,
}: {
  bagCount: number
  menuOpen: boolean
  searchOpen: boolean
  onMenuToggle: () => void
  onSearchToggle: () => void
  onBagToggle: () => void
}) {
  return (
    <>
      <div className="announcement">
        <p>Shop online or visit the boutique. Order easily on WhatsApp.</p>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={onMenuToggle}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <a className="wordmark" href="#top" aria-label="Princes Luxury home">
            PRINCES <span>LUXURY</span>
          </a>
          <div className="header-actions">
            <button className="icon-button" type="button" aria-label={searchOpen ? 'Close search' : 'Search'} aria-expanded={searchOpen} onClick={onSearchToggle}>
              <Icon name={searchOpen ? 'close' : 'search'} />
            </button>
            <button className="icon-button bag-button" type="button" aria-label={`Open shopping bag, ${bagCount} items`} onClick={onBagToggle}>
              <Icon name="bag" />
              <span className="bag-count">{bagCount}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeProduct, setActiveProduct] = useState<string | null>(null)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})
  const [bagItems, setBagItems] = useState<BagItem[]>([])
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [catalogPrices, setCatalogPrices] = useState<Record<string, number>>({})
  const [priceSyncMessage, setPriceSyncMessage] = useState('')
  const [priceSyncIsError, setPriceSyncIsError] = useState(false)

  const allProducts = useMemo(
    () => [...new Map([...newArrivals, ...bestSellers].map((product) => [product.id, {
      ...product,
      price: catalogPrices[product.id] ?? product.price,
    }])).values()],
    [catalogPrices],
  )
  const newArrivalProducts = useMemo(
    () => newArrivals.map((product) => allProducts.find((item) => item.id === product.id) ?? product),
    [allProducts],
  )
  const bestSellerProducts = useMemo(
    () => bestSellers.map((product) => allProducts.find((item) => item.id === product.id) ?? product),
    [allProducts],
  )
  const matchingProducts = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase()
    if (!query) return []
    return allProducts.filter((product) => product.name.toLocaleLowerCase().includes(query))
  }, [allProducts, searchQuery])

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()

    if (!supabase) {
      setPriceSyncMessage('Sample prices shown. Shared pricing will be available when the admin database is connected.')
      return
    }

    let active = true
    const syncPrices = async () => {
      const { data, error } = await supabase.from('products').select('id,price_ngn')
      if (!active) return

      if (error) {
        setPriceSyncMessage(`Live prices could not be loaded: ${error.message}`)
        setPriceSyncIsError(true)
        return
      }

      setCatalogPrices(Object.fromEntries((data ?? []).map((product) => [product.id, product.price_ngn])))
      setPriceSyncMessage('')
      setPriceSyncIsError(false)
    }

    void syncPrices()
    const channel = supabase
      .channel('storefront-product-prices')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'products' }, () => {
        void syncPrices()
      })
      .subscribe((status) => {
        if (!active) return
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setPriceSyncMessage('Live price updates are temporarily unavailable. Refresh to check current prices.')
          setPriceSyncIsError(true)
        }
      })

    return () => {
      active = false
      void supabase.removeChannel(channel)
    }
  }, [])

  function addToBag(product: Product) {
    const size = selectedSizes[product.id]
    if (!size) return
    setBagItems((items) => [...items, { id: crypto.randomUUID(), productId: product.id, size }])
    setActiveProduct(null)
    setCartOpen(true)
  }

  function findProduct(productId: string) {
    return allProducts.find((product) => product.id === productId)
  }

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    if (!email) return
    setNewsletterMessage('Thanks — newsletter delivery needs the store email service to be connected.')
    event.currentTarget.reset()
  }

  const bagTotal = bagItems.reduce((total, item) => {
    const product = findProduct(item.productId)
    return total + (product?.price ?? 0)
  }, 0)

  return (
    <main id="top">
      <div className="dark-opening">
        <StoreHeader
          bagCount={bagItems.length}
          menuOpen={menuOpen}
          searchOpen={searchOpen}
          onMenuToggle={() => setMenuOpen((open) => !open)}
          onSearchToggle={() => setSearchOpen((open) => !open)}
          onBagToggle={() => setCartOpen(true)}
        />
        {menuOpen && (
          <nav className="menu-panel" aria-label="Main navigation">
            {['New arrivals', 'Jeans', 'Polos', 'Hoodies', 'Bags', 'Shoes', 'Boutique'].map((label, index) => (
                  <a key={label} href={index === 0 ? '#new-arrivals' : index === 6 ? '#boutique' : '#categories'} onClick={() => setMenuOpen(false)}>
                {label}<Icon name="arrow" size={16} />
              </a>
            ))}
          </nav>
        )}
        {searchOpen && (
          <form className="search-panel" role="search" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="site-search">Find your next favourite</label>
            <div className="search-field">
              <input
                autoFocus
                id="site-search"
                type="search"
                placeholder="Search styles"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <Icon name="search" />
            </div>
            {searchQuery.trim() && (
              <div className="search-results" aria-live="polite">
                {matchingProducts.length ? matchingProducts.slice(0, 5).map((product) => (
                  <a key={product.id} href="#new-arrivals" onClick={() => setSearchOpen(false)}>
                    <span>{product.name}</span><strong>{priceLabel(product.price)}</strong>
                  </a>
                )) : <p>No styles found. Try “dress”, “shirt” or “trousers”.</p>}
              </div>
            )}
          </form>
        )}
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="page-container hero-container">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">Everyday essentials, considered</p>
              <h1 id="hero-title">Dress like <span>royalty</span>, every day.</h1>
              <p className="hero-intro">
                Shop relaxed jeans, polos, hoodies, bags and shoes from PRINCES LUXURY. Order on WhatsApp or visit our boutique.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#new-arrivals">Shop the collection <Icon name="arrow" size={16} /></a>
                <a className="button button-outline" href="#boutique">Visit the boutique</a>
              </div>
            </div>
                <div className="hero-stats" aria-label="Store overview">
                  <div><strong>5</strong><span>styles to browse</span></div>
                  <div><strong>5</strong><span>categories</span></div>
              <div><strong>S–XXL</strong><span>size range</span></div>
            </div>
            <ul className="service-points">
              <li><Icon name="check" size={14} /> Try on in store</li>
              <li><Icon name="check" size={14} /> Order on WhatsApp</li>
              <li><Icon name="check" size={14} /> Pick up or delivery</li>
            </ul>
            <HeroArtwork />
          </div>
        </section>
      </div>

      <nav className="category-nav" aria-label="Shop departments">
        <div className="page-container category-nav-inner">
          {['Jeans', 'Polos', 'Hoodies', 'Bags', 'Shoes'].map((label) => (
            <a key={label} href="#categories">{label}</a>
          ))}
        </div>
      </nav>

      <section className="section featured-section" aria-labelledby="featured-title">
        <div className="page-container">
          <div className="section-heading">
            <div><p className="eyebrow">The everyday edit</p><h2 id="featured-title">Featured collections</h2><p>Five essentials, selected for wherever the day takes you.</p></div>
          </div>
          <div className="featured-grid">
            <a className="collection-card collection-occasion" href="#new-arrivals">
              <ProductImage src={productPhotos.jeans} alt="Relaxed baggy denim jeans" sizes="(max-width: 760px) 100vw, 65vw" />
              <div className="collection-overlay"><span>Denim</span><strong>Baggy jeans</strong><small>Relaxed fit, easy everyday denim.</small><span className="text-link">Shop now <Icon name="arrow" size={15} /></span></div>
            </a>
            <a className="collection-card collection-work" href="#categories">
              <ProductImage src={productPhotos.polo} alt="Cotton polo shirt" sizes="(max-width: 760px) 50vw, 33vw" />
              <div className="collection-overlay"><span>Everyday</span><strong>Polos</strong><small>Easy layers made for every day.</small><span className="text-link">Shop now <Icon name="arrow" size={15} /></span></div>
            </a>
            <a className="collection-card collection-native" href="#categories">
              <ProductImage src={productPhotos.hoodie} alt="Relaxed fleece hoodie" sizes="(max-width: 760px) 50vw, 33vw" />
              <div className="collection-overlay"><span>Comfort</span><strong>Hoodies</strong><small>Soft fleece, laid-back fit.</small><span className="text-link">Shop now <Icon name="arrow" size={15} /></span></div>
            </a>
            <a className="collection-card collection-work" href="#categories">
              <ProductImage src={productPhotos.bag} alt="Black everyday backpack" sizes="(max-width: 760px) 50vw, 33vw" />
              <div className="collection-overlay"><span>On the go</span><strong>Bags</strong><small>Room for everything the day brings.</small><span className="text-link">Shop now <Icon name="arrow" size={15} /></span></div>
            </a>
            <a className="collection-card collection-native" href="#categories">
              <ProductImage src={productPhotos.shoes} alt="Red street sneakers" sizes="(max-width: 760px) 50vw, 33vw" />
              <div className="collection-overlay"><span>Step out</span><strong>Shoes</strong><small>Comfortable staples for every step.</small><span className="text-link">Shop now <Icon name="arrow" size={15} /></span></div>
            </a>
          </div>
        </div>
      </section>

      <section className="section arrivals-section" id="new-arrivals" aria-labelledby="arrivals-title">
        <div className="page-container">
          <div className="section-heading section-heading-inline">
            <div><p className="eyebrow">Fresh from the rail this season</p><h2 id="arrivals-title">New arrivals</h2><p>Good things, just in.</p></div>
            <a className="text-link text-link-dark" href="#categories">View all new pieces <Icon name="arrow" size={16} /></a>
          </div>
          <div className="product-grid">
            {priceSyncMessage && (
              <p className={priceSyncIsError ? 'price-sync-message is-error' : 'price-sync-message'} role={priceSyncIsError ? 'status' : 'note'}>
                {priceSyncMessage}
              </p>
            )}
            {newArrivalProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                active={activeProduct === product.id}
                selectedSize={selectedSizes[product.id] ?? ''}
                onChoose={() => setActiveProduct((current) => current === product.id ? null : product.id)}
                onSizeChange={(size) => setSelectedSizes((sizes) => ({ ...sizes, [product.id]: size }))}
                onAdd={() => addToBag(product)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section best-sellers-section" aria-labelledby="best-sellers-title">
        <div className="page-container">
          <div className="section-heading section-heading-inline">
            <div><p className="eyebrow">The pieces to start with</p><h2 id="best-sellers-title">Best sellers</h2></div>
            <a className="text-link text-link-light" href="#new-arrivals">Shop everything <Icon name="arrow" size={16} /></a>
          </div>
          <div className="best-seller-list">
            {bestSellerProducts.map((product, index) => (
              <a className="best-seller-row" href="#new-arrivals" key={product.id}>
                <span className={`best-seller-art scene-${product.scene}`}>
                  <ProductImage src={product.imageUrl} alt="" sizes="70px" />
                </span>
                <span className="best-seller-copy"><strong>{product.name}</strong><small>{product.description}</small></span>
                <strong className="best-seller-price">{priceLabel(product.price)}</strong>
                <span className="best-seller-number">0{index + 1}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section category-section" id="categories" aria-labelledby="categories-title">
        <div className="page-container">
          <div className="section-heading"><div><p className="eyebrow">Find your way around</p><h2 id="categories-title">Shop by category</h2></div></div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a className={`category-card category-card-${index + 1}`} href="#new-arrivals" key={category.title}>
                <span className={`category-art scene-${category.scene}`}>
                  <ProductImage src={category.imageUrl} alt={category.title} sizes="(max-width: 640px) 33vw, 25vw" />
                </span>
                <span className="category-title">{category.title}</span>
                <span className="category-count">{category.count}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="boutique-section" id="boutique" aria-labelledby="boutique-title">
        <div className="page-container boutique-card">
          <div className="boutique-art" aria-hidden="true">
            <div className="boutique-garment boutique-garment-blue"><ProductImage src={productPhotos.polo} alt="" sizes="(max-width: 760px) 40vw, 20vw" /></div>
            <div className="boutique-garment boutique-garment-white"><ProductImage src={productPhotos.bag} alt="" sizes="(max-width: 760px) 40vw, 20vw" /></div>
            <span className="boutique-preview">Preview your photo</span>
          </div>
          <div className="boutique-copy">
            <p className="eyebrow">The best fit is the one you try</p>
            <h2 id="boutique-title">Come in. Try it on. Leave certain.</h2>
            <p>Our physical boutique is where fit gets settled. See the fabric in daylight, compare sizes and get honest styling help before you buy.</p>
            <a className="button button-dark" href="#contact">About the boutique <Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section testimonials-section" aria-labelledby="testimonials-title">
        <div className="page-container">
          <div className="section-heading">
            <div><p className="eyebrow">Good company, good clothes</p><h2 id="testimonials-title">From our customers</h2></div>
            <span className="sample-note">Customer notes coming soon</span>
          </div>
          <div className="testimonial-list">
            <p className="testimonial-empty">Verified customer stories will appear here as they become available.</p>
          </div>
        </div>
      </section>

      <section className="section instagram-section" id="instagram" aria-labelledby="instagram-title">
        <div className="page-container">
          <div className="section-heading section-heading-inline">
            <div><p className="eyebrow">A little inspiration from the rail</p><h2 id="instagram-title">Follow us on Instagram</h2><p>New pieces and how to wear them.</p></div>
            <a className="text-link text-link-dark" href="#instagram">Follow along <Icon name="arrow" size={16} /></a>
          </div>
          <div className="instagram-grid">
            {categories.map((category) => (
              <a href="#new-arrivals" className={`instagram-tile scene-${category.scene}`} key={category.title} aria-label={`See ${category.title} on the rail`}>
                <ProductImage src={category.imageUrl} alt={category.title} sizes="(max-width: 640px) 33vw, 25vw" />
                <span className="instagram-mark" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="page-container">
          <div className="newsletter">
            <div><p className="eyebrow">A note from the rail</p><h2>Hear about new pieces first</h2><p>Leave your email for new arrivals and boutique notes.</p></div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
              <input id="newsletter-email" name="email" type="email" placeholder="Email address" autoComplete="email" required />
              <button type="submit">Subscribe <Icon name="arrow" size={16} /></button>
              <p className="newsletter-message" aria-live="polite">{newsletterMessage}</p>
            </form>
          </div>
          <div className="footer-main">
            <div className="footer-brand">
              <a className="wordmark" href="#top">PRINCES <span>LUXURY</span></a>
              <p>Everyday jeans, polos, hoodies, bags and shoes.<br />Shop online or come and try them on.</p>
            </div>
            <div className="footer-column"><h3>Shop</h3><a href="#new-arrivals">New arrivals</a>{categories.map((category) => <a href="#categories" key={category.title}>{category.title}</a>)}</div>
            <div className="footer-column"><h3>Boutique</h3><a href="#boutique">About us</a><a href="#contact">Contact us</a><a href="#top">Your cart ({bagItems.length})</a><Link href="/admin">Admin dashboard</Link></div>
            <div className="footer-column footer-ordering"><h3>Ordering</h3><p>Pick up in store or request delivery. Stock, fees and payment are confirmed on WhatsApp.</p><a href="#boutique">How it works <Icon name="arrow" size={14} /></a></div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 PRINCES LUXURY</span>
            <span>Sample prices and styles are for demonstration. Product photos: <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>.</span>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-layer">
          <button className="cart-backdrop" type="button" aria-label="Close shopping bag" onClick={() => setCartOpen(false)} />
          <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-heading">
              <div><p className="eyebrow">Your selection</p><h2 id="cart-title">Shopping bag <span>({bagItems.length})</span></h2></div>
              <button className="icon-button cart-close" type="button" aria-label="Close shopping bag" onClick={() => setCartOpen(false)}><Icon name="close" /></button>
            </div>
            {bagItems.length ? (
              <>
                <div className="cart-items">
                  {bagItems.map((item) => {
                    const product = findProduct(item.productId)
                    if (!product) return null
                    return (
                      <div className="cart-item" key={item.id}>
                        <span className={`cart-item-art scene-${product.scene}`}>
                          <ProductImage src={product.imageUrl} alt="" sizes="70px" />
                        </span>
                        <div><strong>{product.name}</strong><small>Size {item.size}</small><strong>{priceLabel(product.price)}</strong></div>
                        <button type="button" className="remove-item" onClick={() => setBagItems((items) => items.filter((bagItem) => bagItem.id !== item.id))}>Remove</button>
                      </div>
                    )
                  })}
                </div>
                <div className="cart-total"><span>Subtotal</span><strong>{priceLabel(bagTotal)}</strong></div>
                <p className="cart-note">Delivery and payment are confirmed with the boutique.</p>
                <a className="button button-gold cart-contact" href="#contact" onClick={() => setCartOpen(false)}>Continue to contact us <Icon name="arrow" size={16} /></a>
              </>
            ) : (
              <div className="empty-cart"><span className="empty-bag-icon"><Icon name="bag" size={28} /></span><h3>Your bag is taking a breather.</h3><p>Choose a size on a new arrival to add a piece here.</p><a className="button button-dark" href="#new-arrivals" onClick={() => setCartOpen(false)}>Explore new arrivals <Icon name="arrow" size={16} /></a></div>
            )}
          </aside>
        </div>
      )}
    </main>
  )
}
