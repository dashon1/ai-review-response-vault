import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const purchases = await prisma.purchase.findMany({
      include: { product: true },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    const stats = {
      totalRevenue: purchases.reduce((sum, p) => sum + p.amount, 0),
      totalSales: purchases.length,
      totalDownloads: purchases.reduce((sum, p) => sum + p.downloadCount, 0),
      uniqueBuyers: new Set(purchases.map(p => p.email)).size
    }

    return NextResponse.json({ stats, recentPurchases: purchases })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}