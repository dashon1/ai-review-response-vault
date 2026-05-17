# AI Review Response Vault - Full Node.js Project

A complete digital product sales platform with Stripe payment integration, automated delivery, and admin dashboard.

## Features

- **3-Tier Pricing System**: Starter ($19), Professional ($39), Agency ($79)
- **Stripe Payment Integration**: Complete checkout flow with webhooks
- **Secure Download System**: Token-based PDF delivery with expiry and download limits
- **Admin Dashboard**: Track sales, revenue, and downloads
- **Email Notifications**: Purchase confirmation and admin alerts

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your Stripe keys and admin credentials
```

3. Initialize database:
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

4. Run development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── products/        # GET products list
│   │   ├── checkout/       # POST create Stripe session
│   │   ├── webhook/stripe/ # POST Stripe webhooks
│   │   ├── download/[token]/ # GET download PDF
│   │   ├── purchase/verify/ # POST verify purchase
│   │   └── admin/stats/    # GET dashboard stats
│   ├── admin/
│   │   ├── login/          # Admin login page
│   │   └── page.tsx       # Dashboard
│   ├── purchase/
│   │   └── success/       # Success page
│   └── page.tsx          # Sales page
├── lib/
│   └── auth.ts            # NextAuth configuration
prisma/
├── schema.prisma         # Database schema
└── seed.ts              # Product seeding script
```

## Configuration

### Environment Variables

| Variable | Description |
|----------|-------------|
| DATABASE_URL | SQLite database path |
| NEXTAUTH_URL | Your site URL |
| NEXTAUTH_SECRET | NextAuth secret key |
| STRIPE_PUBLISHABLE_KEY | Stripe public key |
| STRIPE_SECRET_KEY | Stripe secret key |
| STRIPE_WEBHOOK_SECRET | Stripe webhook secret |
| ADMIN_EMAIL | Admin login email |
| ADMIN_PASSWORD | Admin login password |

### Stripe Setup

1. Create a Stripe account at stripe.com
2. Get your API keys from the Stripe dashboard
3. Set up webhook endpoint: `https://yourdomain.com/api/webhook/stripe`
4. Enable checkout.session.completed event

## Adding Your PDF

Place your PDF file at:
```
public/products/AI-Review-Response-Vault.pdf
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build command: `npm run build`
Output directory: `.next`

## Support

For questions, contact support@example.com