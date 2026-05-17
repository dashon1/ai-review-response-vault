import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 })
    }

    const purchase = await prisma.purchase.findFirst({
      where: { stripeSessionId: sessionId },
      include: { product: true }
    })

    if (!purchase) {
      return NextResponse.json({ error: 'Purchase not found' }, { status: 404 })
    }

    if (purchase.tokenExpiresAt && new Date() > purchase.tokenExpiresAt) {
      return NextResponse.json({ error: 'Link expired' }, { status: 410 })
    }

    return NextResponse.json({
      email: purchase.email,
      product: purchase.product.name,
      downloadUrl: `/api/download/${purchase.downloadToken}`
    })
  } catch (error) {
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}