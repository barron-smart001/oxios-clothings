'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { getSupabaseBrowserClient } from '@/lib/supabase/browser'

type AdminProduct = {
  id: string
  name: string
  price_ngn: number
}

type AdminDashboardProps = {
  configured: boolean
}

function priceLabel(amount: number) {
  return `₦${amount.toLocaleString('en-NG')}`
}

export default function AdminDashboard({ configured }: AdminDashboardProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({})
  const [signedInEmail, setSignedInEmail] = useState('')
  const [checkingSession, setCheckingSession] = useState(true)
  const [busy, setBusy] = useState(false)
  const [savingProductId, setSavingProductId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')
  const [feedbackIsError, setFeedbackIsError] = useState(false)

  const loadAdminCatalog = useCallback(async () => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      setFeedback('The Supabase connection is not configured for this deployment.')
      setFeedbackIsError(true)
      setCheckingSession(false)
      return
    }

    const { data: userData, error: userError } = await supabase.auth.getUser()
    if (userError) {
      setFeedback(`Could not verify your admin session: ${userError.message}`)
      setFeedbackIsError(true)
      setCheckingSession(false)
      return
    }

    if (!userData.user) {
      setSignedInEmail('')
      setProducts([])
      setCheckingSession(false)
      return
    }

    const { data: adminRow, error: adminError } = await supabase
      .from('store_admins')
      .select('user_id')
      .eq('user_id', userData.user.id)
      .maybeSingle()

    if (adminError) {
      setFeedback(`Could not verify store-admin access: ${adminError.message}`)
      setFeedbackIsError(true)
      setCheckingSession(false)
      return
    }

    if (!adminRow) {
      await supabase.auth.signOut()
      setSignedInEmail('')
      setProducts([])
      setFeedback('This account does not have store-admin access.')
      setFeedbackIsError(true)
      setCheckingSession(false)
      return
    }

    const { data, error: productsError } = await supabase
      .from('products')
      .select('id,name,price_ngn')
      .order('name')

    if (productsError) {
      setFeedback(`Could not load products: ${productsError.message}`)
      setFeedbackIsError(true)
      setCheckingSession(false)
      return
    }

    const loadedProducts = data ?? []
    setProducts(loadedProducts)
    setDraftPrices(Object.fromEntries(loadedProducts.map((product) => [product.id, String(product.price_ngn)])))
    setSignedInEmail(userData.user.email ?? '')
    setFeedback('')
    setFeedbackIsError(false)
    setCheckingSession(false)
  }, [])

  useEffect(() => {
    if (!configured) {
      setCheckingSession(false)
      return
    }

    void loadAdminCatalog()
  }, [configured, loadAdminCatalog])

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      setFeedback('The Supabase connection is not configured for this deployment.')
      setFeedbackIsError(true)
      return
    }

    setBusy(true)
    setFeedback('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) {
      setFeedback(`Sign-in failed: ${error.message}`)
      setFeedbackIsError(true)
      setBusy(false)
      return
    }

    await loadAdminCatalog()
    setPassword('')
    setBusy(false)
  }

  async function handleSavePrice(product: AdminProduct) {
    const supabase = getSupabaseBrowserClient()
    const nextPrice = Number(draftPrices[product.id])

    if (!Number.isSafeInteger(nextPrice) || nextPrice < 0) {
      setFeedback('Enter a whole-number price of zero or more.')
      setFeedbackIsError(true)
      return
    }

    if (!supabase) {
      setFeedback('The Supabase connection is not configured for this deployment.')
      setFeedbackIsError(true)
      return
    }

    setSavingProductId(product.id)
    setFeedback('')
    const { data, error } = await supabase
      .from('products')
      .update({ price_ngn: nextPrice })
      .eq('id', product.id)
      .select('id,name,price_ngn')
      .single()

    if (error) {
      setFeedback(`Price was not saved: ${error.message}`)
      setFeedbackIsError(true)
      setSavingProductId(null)
      return
    }

    setProducts((current) => current.map((item) => item.id === data.id ? data : item))
    setDraftPrices((current) => ({ ...current, [data.id]: String(data.price_ngn) }))
    setFeedback(`${data.name} price updated to ${priceLabel(data.price_ngn)} for every shopper.`)
    setFeedbackIsError(false)
    setSavingProductId(null)
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return

    setBusy(true)
    const { error } = await supabase.auth.signOut()
    if (error) {
      setFeedback(`Could not sign out: ${error.message}`)
      setFeedbackIsError(true)
      setBusy(false)
      return
    }

    setSignedInEmail('')
    setProducts([])
    setFeedback('')
    setBusy(false)
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link className="wordmark" href="/">
          PRINCES <span>LUXURY</span>
        </Link>
        <Link className="admin-back-link" href="/">
          <span aria-hidden="true">←</span> Back to the shop
        </Link>
      </header>

      <div className="admin-main">
        <div className="admin-intro">
          <p className="eyebrow">Store management</p>
          <h1>Prices, in your hands.</h1>
          <p>Update a product price once and it is shared across the storefront and every shopper’s bag.</p>
        </div>

        {!configured ? (
          <section className="admin-setup-card">
            <span className="admin-status-dot" />
            <h2>Connect your store database</h2>
            <p>
              The secure admin dashboard is ready, but shared price editing is not enabled until a Supabase project is connected.
              Add the project URL and publishable key to your environment, then run the store database migration.
            </p>
            <Link href="/#new-arrivals">Preview the sample storefront</Link>
          </section>
        ) : checkingSession ? (
          <section className="admin-setup-card" aria-live="polite">
            <span className="admin-status-dot" />
            <h2>Checking your store access…</h2>
          </section>
        ) : signedInEmail ? (
          <section className="admin-catalog" aria-labelledby="admin-catalog-title">
            <div className="admin-catalog-heading">
              <div>
                <h2 id="admin-catalog-title">Product prices</h2>
                <p>Signed in as {signedInEmail}</p>
              </div>
              <button className="admin-secondary-button" type="button" disabled={busy} onClick={handleSignOut}>
                Sign out
              </button>
            </div>

            {feedback && (
              <p className={feedbackIsError ? 'admin-feedback is-error' : 'admin-feedback'} role={feedbackIsError ? 'alert' : 'status'}>
                {feedback}
              </p>
            )}

            {products.length ? (
              <div className="admin-product-list">
                {products.map((product) => (
                  <article className="admin-product-row" key={product.id}>
                    <div className="admin-product-copy">
                      <strong>{product.name}</strong>
                      <span>Current price: {priceLabel(product.price_ngn)}</span>
                    </div>
                    <label className="admin-price-field">
                      <span>New price (₦)</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="0"
                        step="1"
                        value={draftPrices[product.id] ?? ''}
                        aria-label={`New price for ${product.name} in naira`}
                        onChange={(event) => setDraftPrices((current) => ({ ...current, [product.id]: event.target.value }))}
                      />
                    </label>
                    <button
                      className="admin-save-button"
                      type="button"
                      disabled={savingProductId !== null || draftPrices[product.id] === String(product.price_ngn)}
                      onClick={() => void handleSavePrice(product)}
                    >
                      {savingProductId === product.id ? 'Saving…' : 'Save price'}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <p className="admin-empty-state">No products were returned from the store database.</p>
            )}
          </section>
        ) : (
          <section className="admin-login-card">
            <h2>Admin sign in</h2>
            <p>Use the email and password created for your authorised store-admin account.</p>
            <form className="admin-login-form" onSubmit={handleSignIn}>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              {feedback && <p className="admin-feedback is-error" role="alert">{feedback}</p>}
              <button className="admin-save-button" type="submit" disabled={busy}>
                {busy ? 'Signing in…' : 'Sign in to manage prices'}
              </button>
            </form>
          </section>
        )}

        <p className="admin-security-note">Price edits are protected by database permissions and shared with shoppers in real time.</p>
      </div>
    </main>
  )
}
