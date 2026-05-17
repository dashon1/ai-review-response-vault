'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function PurchaseSuccess() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [product, setProduct] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (sessionId) {
      verifyPurchase()
    }
  }, [sessionId])

  const verifyPurchase = async () => {
    try {
      const res = await fetch('/api/purchase/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      })
      const data = await res.json()
      if (data.downloadUrl) {
        setDownloadUrl(data.downloadUrl)
        setEmail(data.email)
        setProduct(data.product)
      }
    } catch (error) {
      console.error('Verification error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center">
        {loading ? (
          <div>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <svg className="animate-spin w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
            </div>
            <p>Verifying your purchase...</p>
          </div>
        ) : downloadUrl ? (
          <div>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Purchase Complete!</h1>
            <p className="text-gray-600 mb-6">
              Your receipt and download link have been sent to <strong>{email}</strong>
            </p>
            <a
              href={downloadUrl}
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Download Your PDF
            </a>
          </div>
        ) : (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Purchase Verified</h1>
            <p className="text-gray-600">Check your email for your download link.</p>
          </div>
        )}
      </div>
    </div>
  )
}