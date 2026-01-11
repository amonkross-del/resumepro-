# 🚀 DEPLOYMENT CHECKLIST

Follow these steps to get your ResuPro+ website live!

## ✅ PRE-DEPLOYMENT

- [ ] You have your Stripe payment links ready
- [ ] You have an Anthropic API key (get it from console.anthropic.com)
- [ ] You've downloaded this entire project folder

---

## 📦 STEP 1: DEPLOY TO VERCEL

### Option A: Upload Method (Easiest)
1. [ ] Go to [vercel.com](https://vercel.com)
2. [ ] Click "Sign Up" (use GitHub - it's free)
3. [ ] Click "Add New Project"
4. [ ] Click "Deploy" or "Import Project"
5. [ ] **Drag and drop this entire folder** into Vercel
6. [ ] Vercel auto-detects Vite - just click "Deploy"
7. [ ] Wait 2-3 minutes for deployment

### Option B: GitHub Method (Recommended for updates)
1. [ ] Create a GitHub account if you don't have one
2. [ ] Create a new repository
3. [ ] Upload this entire project to the repository
4. [ ] Go to Vercel and connect your GitHub
5. [ ] Import the repository
6. [ ] Click "Deploy"

---

## 🔑 STEP 2: ADD API KEY (CRITICAL!)

**Without this, the AI resume generation won't work!**

1. [ ] In Vercel, go to your project dashboard
2. [ ] Click **"Settings"** tab
3. [ ] Click **"Environment Variables"** in the left menu
4. [ ] Click **"Add New"**
5. [ ] Add these details:
   - **Key:** `VITE_ANTHROPIC_API_KEY`
   - **Value:** Your actual API key from console.anthropic.com
   - **Environment:** Select all (Production, Preview, Development)
6. [ ] Click **"Save"**
7. [ ] Go back to **"Deployments"** tab
8. [ ] Click the three dots on the latest deployment
9. [ ] Click **"Redeploy"** to apply the API key

---

## 💳 STEP 3: UPDATE STRIPE LINKS

Your Vercel URL will be something like: `https://resumepro-xyz.vercel.app`

1. [ ] Copy your Vercel URL
2. [ ] Go to [Stripe Dashboard](https://dashboard.stripe.com)
3. [ ] Click **"Products"**
4. [ ] Click on your **"Resu+ Monthly Subscription"** product
5. [ ] Find the payment link you created
6. [ ] Click **"Edit"** on the payment link
7. [ ] Under "After payment":
   - **Success URL:** `https://your-project.vercel.app/?payment=success`
   - **Cancel URL:** `https://your-project.vercel.app/?payment=cancelled`
8. [ ] Click **"Save"**
9. [ ] Repeat steps 4-8 for your **"ResuPro+ Monthly Subscription"** product

---

## 🧪 STEP 4: TEST EVERYTHING

1. [ ] Visit your live Vercel URL
2. [ ] Test the Free tier:
   - [ ] Fill in name and experience
   - [ ] Click "Generate Resume"
   - [ ] Verify resume appears
   - [ ] Click "Copy" button
3. [ ] Test payment flow:
   - [ ] Click on a locked template or hit generation limit
   - [ ] Upgrade modal should appear
   - [ ] Click "Choose Plus" - should open Stripe in new tab
   - [ ] Use test card: `4242 4242 4242 4242`
   - [ ] Complete test payment
   - [ ] You should return to your site
4. [ ] Test all 3 tiers (Free, Plus, Pro)

---

## 🎨 STEP 5: CUSTOMIZE (OPTIONAL)

### Change Colors/Branding
- Edit `src/App.jsx` - look for gradient colors like `from-blue-400`
- Edit `index.html` - change the page title

### Add Your Own Domain
1. [ ] Buy a domain (e.g., resumepro.com)
2. [ ] In Vercel, go to Settings → Domains
3. [ ] Add your custom domain
4. [ ] Follow Vercel's DNS instructions

---

## 🐛 TROUBLESHOOTING

### "Resume generation not working"
- ✅ Check you added the `VITE_ANTHROPIC_API_KEY` environment variable
- ✅ Check your API key is valid at console.anthropic.com
- ✅ Make sure you redeployed after adding the variable

### "Stripe links not working"
- ✅ Make sure you're using the correct test links
- ✅ Check the links in `src/App.jsx` match your Stripe payment links

### "Site not loading"
- ✅ Wait 2-3 minutes after deployment
- ✅ Check Vercel deployment logs for errors
- ✅ Try clearing browser cache

---

## 📧 NEXT STEPS

- [ ] Set up user authentication (optional but recommended)
- [ ] Move API key to backend for security
- [ ] Set up email notifications for new customers
- [ ] Create landing page with more details
- [ ] Add testimonials
- [ ] Set up analytics (Google Analytics, Plausible, etc.)

---

## 🎉 YOU'RE LIVE!

Your website is now accessible to the world at: `https://your-project.vercel.app`

Share it, test it, and start getting customers! 💰

---

**Need help?** Check the full README.md or reach out!
