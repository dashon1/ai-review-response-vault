import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import Stripe from 'stripe'
import crypto from 'crypto'

const prisma = new PrismaClient()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16'
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  let event: Stripe.Event

  try {
    if (sig && webhookSecret) {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
    } else {
      event = JSON.parse(body)
    }
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const productId = session.metadata?.productId

    if (productId) {
      const downloadToken = crypto.randomBytes(32).toString('hex')
      const tokenExpiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000) // 72 hours

      await prisma.purchase.create({
        data: {
          email: session.customer_details?.email || '',
          amount: session.amount_total || 0,
          currency: session.currency || 'usd',
          stripePaymentId: session.payment_intent as string,
          stripeSessionId: session.id,
          downloadToken,
          tokenExpiresAt,
          productId
        }
      })

      console.log('Purchase created for:', session.customer_details?.email)
    }
  }

  return NextResponse.json({ received: true })
}