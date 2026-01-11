# ResuPro+ - AI-Powered Resume Builder

An AI-powered resume builder that helps users create professional, ATS-optimized resumes in minutes.

## Features

- 🎨 **9 Professional Templates** - 3 free, 6 premium
- 🤖 **AI-Powered Generation** - Uses Claude AI to create compelling resume content
- 📊 **ATS Score** - Pro users get optimization scores
- 💳 **Stripe Integration** - Seamless payment processing
- ⚡ **3 Tier System** - Free, Plus ($9/mo), Pro ($19/mo)

## Live Demo

Your site will be live at: `https://your-project.vercel.app` after deployment

## Tech Stack

- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Build Tool:** Vite
- **AI:** Anthropic Claude API
- **Payments:** Stripe

---

## 🚀 DEPLOYMENT INSTRUCTIONS

### Deploy to Vercel (Recommended - Easiest)

**Step 1: Prepare Your Project**
1. Download this entire folder
2. Make sure you have the Stripe payment links configured in `src/App.jsx`

**Step 2: Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (free)
3. Click **"Add New Project"**
4. Click **"Import Third-Party Git Repository"** or upload directly
5. If uploading directly:
   - Drag and drop this entire folder
   - Or click "Browse" and select this folder
6. Vercel will auto-detect it's a Vite project
7. Click **"Deploy"**

**Step 3: Add Environment Variable (IMPORTANT!)**
After deployment, you need to add your Anthropic API key:
1. Go to your project dashboard on Vercel
2. Click **"Settings"** → **"Environment Variables"**
3. Add a new variable:
   - **Name:** `VITE_ANTHROPIC_API_KEY`
   - **Value:** Your Anthropic API key (get it from console.anthropic.com)
4. Click **"Save"**
5. Redeploy your site

**Step 4: Update Stripe Success/Cancel URLs**
1. Go to your Stripe Dashboard
2. Find your two products (Resu+ and ResuPro+)
3. Edit the payment links
4. Set the success URL to: `https://your-project.vercel.app/?payment=success`
5. Set the cancel URL to: `https://your-project.vercel.app/?payment=cancelled`

**That's it! Your site is live! 🎉**

---

## Deploy to Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free)
3. Drag and drop this folder into Netlify
4. Add the environment variable in Settings → Build & Deploy → Environment
5. Deploy!

---

## Local Development

If you want to run this locally:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Configuration

### Stripe Payment Links
Located in `src/App.jsx`:
```javascript
const STRIPE_PLUS_LINK = 'https://buy.stripe.com/test_...';
const STRIPE_PRO_LINK = 'https://buy.stripe.com/test_...';
```

### Anthropic API
The app uses the Anthropic API directly from the browser. In production, you should move this to a backend for security.

---

## Pricing Tiers

- **Free:** 2 resumes, 3 templates
- **Plus ($9/mo):** 10 resumes/month, 6 templates
- **Pro ($19/mo):** Unlimited resumes, all 9 templates, ATS scores, premium fields

---

## Support

For issues or questions, contact: your-email@example.com

---

## License

All rights reserved © 2026
