# Vercel Deployment Guide

## Issue Fixed
The payment system wasn't working on Vercel because the original architecture used a custom Node.js HTTP server (`server.js`) that requires continuous runtime. Vercel is designed for static sites and serverless functions, so the API endpoints needed to be converted to Vercel serverless functions.

## Changes Made
1. **Created Vercel Serverless Functions**: Converted the Paystack API endpoints to serverless functions in the `api/` directory
2. **Updated package.json**: Added required dependencies for Vercel deployment
3. **Created vercel.json**: Configuration file for Vercel deployment
4. **Enhanced Paystack Integration**: Improved metadata handling to store order details in Paystack metadata for retrieval during verification

## Deployment Steps

### 1. Set Environment Variables in Vercel
You need to configure these environment variables in your Vercel project settings:

- **PAYSTACK_SECRET_KEY**: Your Paystack secret key (from your .env file)
- **PAYSTACK_CALLBACK_URL**: Your live Vercel domain + `/checkout.html`
  - Example: `https://your-project.vercel.app/checkout.html`

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
cd "C:\Users\Raymond\OneDrive\Desktop\electrical mall"
vercel
```

#### Option B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Import your project from GitHub (or upload the files)
3. Configure environment variables in project settings
4. Deploy

### 3. Update Paystack Callback URL
After deployment:
1. Note your Vercel domain (e.g., `https://electrical-mall.vercel.app`)
2. Update the `PAYSTACK_CALLBACK_URL` environment variable in Vercel to: `https://your-domain.vercel.app/checkout.html`
3. Redeploy if necessary

### 4. Test Payment Flow
1. Add items to cart
2. Proceed to checkout
3. Select "Paystack" payment method
4. Fill in customer details
5. Click "Continue to secure payment"
6. Complete payment on Paystack
7. Verify callback returns to your site

## API Endpoints
The following serverless functions are now available:

- `/api/paystack/initialize` - Initialize Paystack payment
- `/api/paystack/verify` - Verify Paystack payment
- `/api/checkout` - Process cash on pickup orders
- `/api/orders` - Get order history

## Important Notes

### Data Persistence
The current implementation uses in-memory storage for orders. This means:
- Orders will be lost when serverless functions restart
- For production, you should integrate a database (MongoDB, PostgreSQL, etc.)
- Consider using Vercel Postgres or another managed database service

### Paystack Configuration
- Ensure your Paystack account is configured for Ghana (GHS currency)
- The callback URL must match your live Vercel domain
- Test with your test secret key first, then switch to live key for production

### Security
- Never commit `.env` files to version control
- Use environment variables for all sensitive data
- The `.gitignore` file has been updated to exclude sensitive files

## Troubleshooting

### Payment fails with "Paystack is not configured"
- Check that `PAYSTACK_SECRET_KEY` is set in Vercel environment variables
- Ensure the secret key is valid and active

### Callback URL issues
- Verify `PAYSTACK_CALLBACK_URL` matches your live Vercel domain
- Check that the URL is accessible and not blocked
- Ensure Paystack whitelist includes your domain

### CORS errors
- The serverless functions include CORS headers
- If you still experience CORS issues, check your Vercel configuration

### Orders not persisting
- This is expected with the current in-memory implementation
- For production, integrate a proper database solution

## Next Steps for Production
1. Integrate a database for order persistence
2. Add proper error handling and logging
3. Implement webhook handling for Paystack events
4. Add order confirmation emails
5. Implement admin dashboard for order management
6. Add proper authentication and user management