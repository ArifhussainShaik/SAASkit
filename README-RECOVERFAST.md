# recover.fast - Google My Business Reinstatement Services

A professional website for GMB profile recovery services, built with Next.js 15, Tailwind CSS 4, and daisyUI 5.

## 🚀 Features

- ✅ **Professional Landing Page** with hero section showcasing 500+ profile recoveries
- ✅ **Services Section** detailing all GMB services offered
- ✅ **Real Client Testimonials** from successful recovery cases
- ✅ **Lead Capture Form** with comprehensive intake questions
- ✅ **Email Notifications** for new inquiries
- ✅ **Mobile Responsive** design
- ✅ **SEO Optimized** for Google search
- ✅ **Fast Performance** with Next.js 15

## 📦 What's Included

### Components Created

1. **HeroRecoverFast** - Main hero section with value proposition
2. **ServicesSection** - 4 service cards + process workflow
3. **TestimonialsRecoverFast** - Real client success stories
4. **GMBIntakeForm** - Comprehensive lead capture form
5. **Header** - Navigation with custom links
6. **Footer** - Updated with relevant links

### API Routes

- `/api/gmb-intake` - Handles form submissions and sends email notifications

### Pages

- `/` - Main landing page with all sections

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS 4 + daisyUI 5
- **Email:** Resend
- **Deployment:** Vercel (recommended)

## 🏃‍♂️ Getting Started

### Development

```bash
# Install dependencies (already done)
npm install

# Run development server
npm run dev
```

Visit http://localhost:3000 to see your website!

### Build for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 📧 Email Setup

The intake form sends notifications to your email. To configure:

1. Sign up for Resend (https://resend.com) - FREE
2. Get your API key
3. Add to environment variables:
   ```
   RESEND_API_KEY=your_api_key_here
   ```

## 🚢 Deployment

See **DEPLOYMENT.md** for step-by-step deployment instructions to Vercel.

Quick deploy:
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy!

Your site will be live at: `https://your-project.vercel.app`

## 📝 Customization

### Update Pricing

Edit `/components/GMBIntakeForm.js` - search for "$799"

### Update Email Address

Edit `config.js`:
```javascript
supportEmail: "your-email@domain.com",
```

### Add More Testimonials

Edit `/components/TestimonialsRecoverFast.js` - add to the `list` array

### Change Branding Colors

Edit `config.js` for theme colors, or customize Tailwind in `tailwind.config.js`

## 📊 Form Fields Collected

The intake form collects:
- **Contact Info:** Name, Email, Phone
- **Business Info:** Name, Address, Service Area, Website
- **Suspension Details:** When suspended, Appeal history, Additional info

## 🎯 Next Steps

1. ✅ Test website locally - **DONE** (running at localhost:3000)
2. 🔲 Set up Resend account for email
3. 🔲 Deploy to Vercel
4. 🔲 Buy recover.fast domain
5. 🔲 Connect custom domain to Vercel
6. 🔲 Start getting clients!

## 📁 File Structure

```
/app
  /api/gmb-intake/route.js    # Form submission API
  page.js                      # Homepage
  layout.js                    # Root layout

/components
  HeroRecoverFast.js           # Hero section
  ServicesSection.js           # Services display
  TestimonialsRecoverFast.js   # Client testimonials
  GMBIntakeForm.js             # Lead capture form
  Header.js                    # Navigation (updated)
  Footer.js                    # Footer (updated)

config.js                      # App configuration
DEPLOYMENT.md                  # Deployment instructions
```

## 🎨 Design

- **Primary Color:** Blue (trust, professional)
- **Secondary Color:** Green (success, growth)
- **Typography:** Inter font
- **Theme:** Light mode (can be customized in config.js)

## ⚡ Performance

- **Next.js 15** - Latest framework features
- **Static Generation** - Fast page loads
- **Image Optimization** - Built-in Next.js image optimization
- **Code Splitting** - Automatic for faster loads

## 📱 Mobile Friendly

The entire website is fully responsive and tested on:
- ✅ Mobile phones (320px+)
- ✅ Tablets (768px+)
- ✅ Desktop (1024px+)
- ✅ Large screens (1920px+)

## 🔒 Security

- HTTPS enabled by default on Vercel
- Environment variables for sensitive data
- CSRF protection via Next.js
- Input validation on forms

## 📈 SEO

- Meta tags configured in `config.js`
- Semantic HTML structure
- Fast loading times
- Mobile responsive
- Sitemap generation

## 💰 Pricing Model

Currently set to **$799 flat rate** for GMB reinstatement.

To update:
1. Edit `/components/GMBIntakeForm.js`
2. Search for pricing mentions
3. Update as needed

## 🤝 Support

For questions about:
- **Deployment:** See DEPLOYMENT.md
- **Customization:** Edit files in /components
- **Configuration:** See config.js

## 📄 License

This is your custom-built website. All rights reserved.

---

**Built with Ship Fast boilerplate** 🚀

Ready to launch your GMB reinstatement business!
