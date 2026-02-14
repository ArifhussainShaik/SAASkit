# recover.fast Deployment Guide

## Overview
Your recover.fast website is ready to launch! This guide will help you deploy it to Vercel (recommended) in just a few minutes.

## What's Been Built

✅ **Homepage** with hero section showcasing your 500+ profile recoveries
✅ **Services Section** explaining all your GMB services
✅ **Real Testimonials** from Fletcher Law, Front Porch Solutions, and LV Psychic Reading
✅ **Intake Form** for collecting client information
✅ **Email Notifications** (requires setup - see below)
✅ **Responsive Design** - works on mobile, tablet, and desktop
✅ **Professional UI** using Tailwind CSS and daisyUI

## Prerequisites

1. **GitHub Account** (free) - https://github.com
2. **Vercel Account** (free) - https://vercel.com
3. **Resend Account** (free tier available) - https://resend.com OR email service of your choice

---

## Step 1: Test Locally (Already Running!)

Your website is currently running at:
- **Local:** http://localhost:3000
- **Network:** http://192.168.29.3:3000

Open your browser and visit **http://localhost:3000** to see your live website!

### What to Check:
- ✓ Hero section displays correctly
- ✓ Services section shows all 4 services
- ✓ Testimonials display with client info
- ✓ Form loads and fields are accessible
- ✓ Navigation works (Services, Success Stories, Get Started)

---

## Step 2: Set Up Email Notifications

The form currently uses dummy email addresses. Here's how to set up real email:

### Option A: Using Resend (Recommended - FREE)

1. Go to https://resend.com and sign up
2. Verify your email
3. Get your API key from the dashboard
4. You'll add this to Vercel environment variables (see Step 5)

### Option B: Using Your Own Email Service

If you prefer Gmail, SendGrid, or another provider, you'll need to:
1. Modify `/app/api/gmb-intake/route.js` to use your email service
2. Or keep Resend - it's simple and free for up to 100 emails/day

---

## Step 3: Push Code to GitHub

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `recover-fast-website`
   - Make it Private (recommended)
   - Don't initialize with README (we already have code)

2. **Push your code:**

```bash
# Stop the dev server first (Ctrl+C)

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: recover.fast website ready for deployment"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/recover-fast-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 4: Deploy to Vercel

1. **Go to Vercel:**
   - Visit https://vercel.com
   - Click "Sign Up" and sign in with GitHub
   - Authorize Vercel to access your repositories

2. **Import Your Project:**
   - Click "Add New Project"
   - Find `recover-fast-website` in the list
   - Click "Import"

3. **Configure Project:**
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** ./
   - **Build Command:** npm run build (auto-filled)
   - **Output Directory:** .next (auto-filled)

4. **Don't deploy yet!** Click "Environment Variables" first (see Step 5)

---

## Step 5: Add Environment Variables

Before deploying, add these environment variables in Vercel:

### Required Variables:

1. **RESEND_API_KEY**
   - Value: Your Resend API key from Step 2
   - Example: `re_123abc456def`

2. **NEXTAUTH_SECRET** (for security)
   - Generate one with: `openssl rand -base64 32`
   - Or use: https://generate-secret.vercel.app/32

3. **NEXTAUTH_URL** (will be your Vercel URL)
   - First deployment: Leave blank, add after first deploy
   - After first deploy: `https://your-project-name.vercel.app`

### Optional Variables:

4. **MONGODB_URI** (only if you want to save submissions to database)
   - For now, you can skip this since email notifications are enough

---

## Step 6: Deploy!

1. Click **"Deploy"** button in Vercel
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://recover-fast-website.vercel.app`

---

## Step 7: Update Email Address

After deployment, update the dummy email to your real email:

1. Go to your Vercel dashboard
2. Click on your project
3. Go to "Settings" → "Environment Variables"
4. The form will now send to your real email address

**Alternative:** Update `config.js` file:
```javascript
supportEmail: "your-real-email@gmail.com",
```

Then commit and push:
```bash
git add config.js
git commit -m "Update email address"
git push
```

Vercel will auto-deploy the changes!

---

## Step 8: Custom Domain (Optional)

To use **recover.fast** domain instead of vercel.app:

1. **Buy the domain** recover.fast from:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. **Add to Vercel:**
   - In Vercel dashboard, go to "Settings" → "Domains"
   - Click "Add Domain"
   - Enter: `recover.fast` and `www.recover.fast`
   - Follow the DNS instructions provided

3. **Update DNS records:**
   - Add the A and CNAME records as shown by Vercel
   - Wait 24-48 hours for propagation
   - Vercel auto-generates FREE SSL certificate

---

## Step 9: Test Your Deployed Site

Visit your Vercel URL and test:

✓ All pages load correctly
✓ Form submission works
✓ You receive email notifications
✓ Mobile responsive design works
✓ Navigation links work

---

## Troubleshooting

### Form Not Sending Emails?

1. Check Resend API key is correct in Vercel environment variables
2. Check Resend dashboard for error logs
3. Verify sender email is verified in Resend

### Build Failed on Vercel?

1. Check the build logs in Vercel dashboard
2. Most common issues:
   - Missing environment variables
   - Node version mismatch (Vercel uses latest Node.js)

### Website Looks Broken?

1. Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Check browser console for errors (F12)

---

## Important Notes

### Updating Your Email Address

After you buy your domain and set up email (e.g., contact@recover.fast):

1. Update in Vercel environment variables, OR
2. Update `config.js` file and push to GitHub

### Form Submissions

- Currently goes to email only
- If you want to save to database later, we can add MongoDB
- For now, email is perfect for your workflow

### Pricing Display

The form mentions $799 pricing. To change this:
- Edit `/components/GMBIntakeForm.js`
- Search for "$799" and update

---

## Next Steps After Deployment

1. **Test the form** - Submit a test request to verify emails arrive
2. **Update email signature** - Add your website URL
3. **Share on social media** - LinkedIn, Twitter, etc.
4. **Update freelancing profiles** - Add website link to Upwork, etc.
5. **Set up Google Analytics** (optional) - Track visitors

---

## Support

Your website is ready to go! If you have questions:

1. Check Vercel documentation: https://vercel.com/docs
2. Check Next.js documentation: https://nextjs.org/docs
3. For custom changes, refer to the Ship Fast docs

---

## Summary

🎉 **Congratulations!** Your recover.fast website is ready to launch.

**Quick Launch Checklist:**
- [ ] Test website locally (http://localhost:3000)
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Sign up for Resend (free email service)
- [ ] Deploy to Vercel
- [ ] Add environment variables (RESEND_API_KEY, NEXTAUTH_SECRET)
- [ ] Update email address in config
- [ ] Test form submission
- [ ] Buy custom domain (optional but recommended)
- [ ] Launch and start getting clients!

**Your website includes:**
✅ Professional landing page
✅ Real client testimonials
✅ Service descriptions
✅ Lead capture form
✅ Email notifications
✅ Mobile responsive
✅ Fast loading (Next.js 15)
✅ SEO optimized

Time to ship it! 🚀
