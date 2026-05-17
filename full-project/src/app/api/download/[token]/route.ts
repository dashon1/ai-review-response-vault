import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import path from 'path'
import fs from 'fs'

const prisma = new PrismaClient()

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const token = params.token

    const purchase = await prisma.purchase.findUnique({
      where: { downloadToken: token },
      include: { product: true }
    })

    if (!purchase) {
      return NextResponse.json({ error: 'Invalid download link' }, { status: 404 })
    }

    if (purchase.tokenExpiresAt && new Date() > purchase.tokenExpiresAt) {
      return NextResponse.json({ error: 'Download link has expired' }, { status: 410 })
    }

    if (purchase.downloadCount >= purchase.maxDownloads) {
      return NextResponse.json({ error: 'Download limit reached' }, { status: 403 })
    }

    if (!purchase.product.pdfPath) {
      return NextResponse.json({ error: 'PDF not available' }, { status: 404 })
    }

    const pdfPath = path.join(process.cwd(), 'public', purchase.product.pdfPath)

    if (!fs.existsSync(pdfPath)) {
      return NextResponse.json({ error: 'PDF file not found' }, { status: 404 })
    }

    await prisma.purchase.update({
      where: { id: purchase.id },
      data: { downloadCount: purchase.downloadCount + 1 }
    })

    const pdfBuffer = fs.readFileSync(pdfPath)
    const fileName = `AI-Review-Response-Vault.pdf`

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': pdfBuffer.length.toString()
      }
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json({ error: 'Download failed' }, { status: 500 })
  }
}