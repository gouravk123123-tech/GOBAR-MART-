# GOBAR MART — Complete Multi-Vendor Marketplace

A modern, full-stack multi-vendor e-commerce marketplace for selling cow dung cakes (**Gobar Upla**) across India, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase** (PostgreSQL, Google OAuth, RLS, Storage), and **Razorpay** (UPI, Cards, Net Banking, Webhooks, Refunds, Route Payouts).

## Core Business Rules (Enforced in Both API & PostgreSQL)
- **Online Payments (Razorpay)**:
  - Unlocks doorstep delivery after **server-verified** HMAC signature + Razorpay API check / webhook confirmation.
  - **20% platform commission / 80% farmer earning** computed atomically inside PostgreSQL (`confirm_online_payment` RPC).
  - `UNIQUE(order_item_id)` on `commissions` and `UNIQUE(provider, event_id)` on `webhook_events` **prevent duplicate commission deductions**.
  - Refunds reverse commissions atomically (`process_order_refund` RPC).
- **Offline Cash Payment / Farm Pickup**:
  - Strictly **`farm_pickup` only** — PostgreSQL `CHECK (chk_no_cod_shipping)` forbids Cash-on-Delivery shipping.
  - **₹0 shipping fee** and **₹0 platform commission (100% kept by farmer)**.
  - Farmer's full pickup address, hours, phone number, and pickup verification code are revealed **only after order confirmation**.
- **Security**:
  - Never trusts frontend prices or commission amounts.
  - No fake payment success screens or dummy authentication bypasses.
  - Strict Row Level Security (RLS) separating Customer, Farmer, and Admin access.
  - `public_farmers` view hides private bank/UPI/phone/exact street address until pickup confirmation.

## Setup Instructions

### 1. Install Node.js & Dependencies
Make sure Node.js 20+ LTS is installed, then run:
```bash
npm install
```

### 2. Configure Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run:
   - [`supabase/migrations/001_initial_schema.sql`](./supabase/migrations/001_initial_schema.sql)
   - [`supabase/seed.sql`](./supabase/seed.sql)
3. Enable **Google OAuth**:
   - In Supabase Dashboard → **Authentication → Providers → Google**, enter your Google Cloud OAuth Client ID & Secret.
   - Add redirect URL: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback` in Google Cloud Console.
   - Add `http://localhost:3000/auth/callback` (and your production domain `/auth/callback`) to **Supabase → Authentication → URL Configuration → Redirect URLs**.
4. Promote your first Admin account (after signing in once):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@yourdomain.com';
   ```

### 3. Configure Razorpay (Indian Payment Gateway)
1. Get Test/Live API keys from [dashboard.razorpay.com](https://dashboard.razorpay.com).
2. Add a webhook pointing to `https://YOUR_DOMAIN/api/payments/razorpay/webhook` subscribed to:
   - `payment.captured`
   - `order.paid`
   - `payment.failed`
   - `refund.processed`
3. Copy `.env.example` to `.env.local` and fill in your Supabase & Razorpay keys.

### 4. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.
