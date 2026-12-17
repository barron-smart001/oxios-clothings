'use client'

import Image, { type ImageLoader } from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { getSupabaseBrowserClient } from '@/lib/supabase/browser'

type Scene = 'blue' | 'mist' | 'slate' | 'gold' | 'aqua'
type ProductCategory = 'Jeans' | 'Polos' | 'Hoodies' | 'Bags' | 'Shoes'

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
  category: ProductCategory
  scene: Scene
  imageUrl: string
}

type BagItem = {
  id: string
  productId: string
  size: string
  quantity: number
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
  title: ProductCategory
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

function getProductSizes(product: Product) {
  if (product.category === 'Bags') return ['One size']
  if (product.category === 'Shoes') return ['39', '40', '41', '42', '43', '44', '45']
  return sizeOptions
}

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

function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-label="A look at the new Princes Luxury collection">
      <ProductImage src={productPhotos.jeans} alt="Baggy denim from the Princes Luxury collection" sizes="(max-width: 760px) 100vw, 60vw" />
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
  onView,
  onSizeChange,
  onAdd,
}: {
  product: Product
  active: boolean
  selectedSize: string
  onChoose: () => void
  onView: () => void
  onSizeChange: (size: string) => void
  onAdd: () => void
}) {
  return (
    <article className="product-card">
      <div className={`product-art-frame scene-${product.scene}`}>
        <span className="new-badge">New</span>
        <ProductImage
          src={product.imageUrl}
          alt={`${product.name} — sample product photo`}
          sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 25vw"
        />
        <button className="product-view-button" type="button" onClick={onView}>
          View details
        </button>
      </div>
      <div className="product-details">
        <div className="product-copy">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <strong className="product-price">{priceLabel(product.price)}</strong>
      </div>
      <button className="size-trigger" type="button" aria-expanded={active} onClick={onChoose}>
        {active ? 'Close size options' : 'Choose size'}
      </button>
      {active && (
        <div className="size-picker">
          <p>Select your size</p>
          <div className="size-options">
            {getProductSizes(product).map((size) => (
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
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)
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
  const selectedProduct = selectedProductId
    ? allProducts.find((product) => product.id === selectedProductId)
    : undefined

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
    setBagItems((items) => {
      const existing = items.find((item) => item.productId === product.id && item.size === size)
      if (existing) {
        return items.map((item) => item.id === existing.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...items, { id: crypto.randomUUID(), productId: product.id, size, quantity: 1 }]
    })
    setActiveProduct(null)
    setSelectedProductId(null)
    setCartOpen(true)
  }

  function changeBagQuantity(itemId: string, change: number) {
    setBagItems((items) => items.flatMap((item) => {
      if (item.id !== itemId) return [item]
      const quantity = item.quantity + change
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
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
    return total + (product?.price ?? 0) * item.quantity
  }, 0)
  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0)
  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
  const orderMessage = [
    'Hello Princes Luxury! I would like to place this order:',
    '',
    ...bagItems.map((item) => {
      const product = findProduct(item.productId)
      return product
        ? `${product.name} — Size ${item.size} × ${item.quantity} — ${priceLabel(product.price * item.quantity)}`
        : ''
    }).filter(Boolean),
    '',
    `Total: ${priceLabel(bagTotal)}`,
    '',
    'Please confirm availability and delivery or pickup details.',
  ].join('\n')
  const whatsappCheckoutUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`

  return (
    <main id="top">
      <div className="dark-opening">
        <StoreHeader
          bagCount={bagCount}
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
                )) : <p>No styles found. Try “jeans”, “polo”, “hoodie”, “bag” or “shoes”.</p>}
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
                onView={() => setSelectedProductId(product.id)}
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
              <a className="best-seller-row" href="#new-arrivals" key={product.id} onClick={(event) => {
                event.preventDefault()
                setSelectedProductId(product.id)
              }}>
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
            <div className="footer-column"><h3>Boutique</h3><a href="#boutique">About us</a><a href="#contact">Contact us</a><a href="#top">Your cart ({bagCount})</a><Link href="/admin">Admin dashboard</Link></div>
            <div className="footer-column footer-ordering"><h3>Ordering</h3><p>Pick up in store or request delivery. Stock, fees and payment are confirmed on WhatsApp.</p><a href="#boutique">How it works <Icon name="arrow" size={14} /></a></div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 PRINCES LUXURY</span>
            <span>Sample prices and styles are for demonstration. Product photos: <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>.</span>
          </div>
        </div>
      </footer>

      {selectedProduct && (
        <div className="product-detail-layer">
          <button
            className="product-detail-backdrop"
            type="button"
            aria-label="Close product details"
            onClick={() => setSelectedProductId(null)}
          />
          <section className="product-detail-panel" role="dialog" aria-modal="true" aria-labelledby="product-detail-title">
            <button
              className="icon-button product-detail-close"
              type="button"
              aria-label="Close product details"
              onClick={() => setSelectedProductId(null)}
            >
              <Icon name="close" />
            </button>
            <div className={`product-detail-image scene-${selectedProduct.scene}`}>
              <ProductImage
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <div className="product-detail-copy">
              <p className="eyebrow">{selectedProduct.category}</p>
              <h2 id="product-detail-title">{selectedProduct.name}</h2>
              <strong className="product-detail-price">{priceLabel(selectedProduct.price)}</strong>
              <p>{selectedProduct.description}. Choose your size to add it to your bag.</p>
              <div className="size-options" aria-label="Choose a size">
                {getProductSizes(selectedProduct).map((size) => (
                  <button
                    className={selectedSizes[selectedProduct.id] === size ? 'size-option is-selected' : 'size-option'}
                    key={size}
                    type="button"
                    aria-pressed={selectedSizes[selectedProduct.id] === size}
                    onClick={() => setSelectedSizes((sizes) => ({ ...sizes, [selectedProduct.id]: size }))}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                className="add-to-bag product-detail-add"
                type="button"
                disabled={!selectedSizes[selectedProduct.id]}
                onClick={() => addToBag(selectedProduct)}
              >
                {selectedSizes[selectedProduct.id] ? 'Add to bag' : 'Choose a size'}
              </button>
            </div>
          </section>
        </div>
      )}

      {cartOpen && (
        <div className="cart-layer">
          <button className="cart-backdrop" type="button" aria-label="Close shopping bag" onClick={() => setCartOpen(false)} />
          <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-heading">
              <div><p className="eyebrow">Your selection</p><h2 id="cart-title">Shopping bag <span>({bagCount})</span></h2></div>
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
                        <div className="cart-item-details">
                          <strong>{product.name}</strong>
                          <small>Size {item.size}</small>
                          <strong>{priceLabel(product.price * item.quantity)}</strong>
                          <div className="cart-quantity" aria-label={`Quantity for ${product.name}`}>
                            <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => changeBagQuantity(item.id, -1)}>−</button>
                            <span>{item.quantity}</span>
                            <button type="button" aria-label={`Add one ${product.name}`} onClick={() => changeBagQuantity(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <button type="button" className="remove-item" onClick={() => setBagItems((items) => items.filter((bagItem) => bagItem.id !== item.id))}>Remove</button>
                      </div>
                    )
                  })}
                </div>
                <div className="cart-total"><span>Subtotal</span><strong>{priceLabel(bagTotal)}</strong></div>
                <p className="cart-note">
                  Delivery and payment are confirmed with the boutique.
                  {!whatsappNumber && ' WhatsApp will open your order so you can choose a conversation.'}
                </p>
                <a className="button button-gold cart-contact" href={whatsappCheckoutUrl} target="_blank" rel="noreferrer" onClick={() => setCartOpen(false)}>
                  Checkout on WhatsApp <Icon name="arrow" size={16} />
                </a>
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
