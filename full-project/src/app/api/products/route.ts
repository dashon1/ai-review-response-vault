import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { price: 'asc' }
    })

    const formattedProducts = products.map(p => ({
      ...p,
      features: JSON.parse(p.features),
      price: p.price / 100
    }))

    return Response.json(formattedProducts)
  } catch (error) {
    return Response.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}