import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  {
    name: 'AI Review Response Vault - Starter',
    slug: 'starter',
    description: 'Essential templates for small business owners',
    price: 1900,
    tier: 'starter',
    featured: false,
    features: JSON.stringify([
      '10 core response templates',
      'Basic tone adjustment guide',
      'Public/private response rules',
      'Email support'
    ]),
    pdfPath: '/products/AI-Review-Response-Vault.pdf'
  },
  {
    name: 'AI Review Response Vault - Professional',
    slug: 'professional',
    description: 'Complete toolkit for serious business owners',
    price: 3900,
    tier: 'professional',
    featured: true,
    features: JSON.stringify([
      'All 25+ templates',
      'AI response prompts (ChatGPT & Claude)',
      'Full tone adjustment guide',
      'Brand voice checklist',
      'Review recovery script',
      'Monthly audit sheet',
      'Priority support'
    ]),
    pdfPath: '/products/AI-Review-Response-Vault.pdf'
  },
  {
    name: 'AI Review Response Vault - Agency',
    slug: 'agency',
    description: 'For agencies and power users',
    price: 7900,
    tier: 'agency',
    featured: false,
    features: JSON.stringify([
      'Everything in Professional',
      'White-label rights',
      'Client-facing templates',
      'Industry-specific packs (5)',
      'Custom AI prompt builder',
      'Lifetime updates'
    ]),
    pdfPath: '/products/AI-Review-Response-Vault.pdf'
  }
]

async function main() {
  console.log('Seeding database...')

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        tier: product.tier,
        featured: product.featured,
        features: product.features,
        pdfPath: product.pdfPath
      },
      create: product
    })
    console.log(`Upserted product: ${product.name}`)
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })