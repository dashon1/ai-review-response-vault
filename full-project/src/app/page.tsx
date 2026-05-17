'use client'

import { useState, useEffect } from 'react'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  tier: string
  featured: boolean
  features: string[]
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  const handlePurchase = async (slug: string) => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productSlug: slug })
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
    }
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-navyDark via-navy to-navyDark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
            Reply to Good, Bad, and Awkward Reviews <span className="text-blue-400">Without Sounding Robotic</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            25+ battle-tested templates, AI prompts, and strategic frameworks to help you respond professionally to every review.
          </p>
          <a href="#pricing" className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all">
            Get Your Copy Now
          </a>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-navy mb-12">Simple, Transparent Pricing</h2>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-2xl p-8 h-96 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-8"></div>
                  <div className="h-10 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {products.map(product => (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-200 card-hover relative ${
                    product.featured ? 'border-2 border-blue-500 md:scale-105 z-10' : ''
                  }`}
                >
                  {product.featured && <div className="badge-popular">Most Popular</div>}

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name.split(' - ')[1]}</h3>
                  <p className="text-gray-600 text-sm mb-6">{product.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-navy">${product.price}</span>
                    <span className="text-gray-500 ml-2">one-time</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(product.slug)}
                    className={`w-full py-3 rounded-full font-semibold transition-colors ${
                      product.featured
                        ? 'bg-blue-500 hover:bg-blue-600 text-white'
                        : 'border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}