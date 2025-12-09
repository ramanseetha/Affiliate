# Deployment Guide - Hector Affiliate Program

This guide covers deploying your React + Vite application to various hosting platforms.

## 📦 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All components are working correctly
- [ ] No console errors in browser
- [ ] Responsive design tested on mobile/tablet/desktop
- [ ] Environment variables configured (if needed)
- [ ] Analytics tracking IDs added (optional)
- [ ] Build command runs successfully: `npm run build`
- [ ] Preview build locally: `npm run preview`

## 🚀 Deployment Options

### Option 1: Netlify (Recommended)

**Easiest deployment with automatic HTTPS and CDN**

#### Method A: Drag & Drop

1. Build your project:
```bash
npm run build
```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. Your site is live! 🎉

#### Method B: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

3. Follow prompts to authorize and configure

#### Method C: Git Integration (Best for teams)

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://app.netlify.com/)
3. Click "New site from Git"
4. Connect your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Deploy!

**Netlify Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 2: Vercel

**Excellent for React apps with zero configuration**

#### Method A: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Follow prompts and you're done!

#### Method B: Git Integration

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [Vercel](https://vercel.com/)
3. Import your repository
4. Vercel auto-detects Vite settings
5. Click Deploy

**Vercel Configuration** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

---

### Option 3: GitHub Pages

**Free hosting for GitHub repositories**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/repo-name/', // Your repository name
  plugins: [react()],
});
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in repository settings

---

### Option 4: Cloudflare Pages

**Fast global CDN with generous free tier**

1. Build your project:
```bash
npm run build
```

2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your Git repository
4. Configure:
   - **Build command**: `npm run build`
   - **Build output**: `dist`
5. Deploy

---

### Option 5: AWS S3 + CloudFront

**Enterprise-grade hosting with AWS**

1. Build project:
```bash
npm run build
```

2. Create S3 bucket:
```bash
aws s3 mb s3://hector-affiliate-app
```

3. Upload build:
```bash
aws s3 sync dist/ s3://hector-affiliate-app --acl public-read
```

4. Configure bucket for static website hosting

5. Set up CloudFront distribution (optional but recommended)

6. Update DNS to point to CloudFront/S3

---

### Option 6: Firebase Hosting

**Google's hosting platform**

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login:
```bash
firebase login
```

3. Initialize:
```bash
firebase init hosting
```

4. Configure:
   - Public directory: `dist`
   - Single-page app: `Yes`
   - Build: `npm run build`

5. Build and deploy:
```bash
npm run build
firebase deploy --only hosting
```

---

## 🔧 Environment Variables

### For Netlify

Add environment variables in:
- Netlify Dashboard → Site settings → Build & deploy → Environment

### For Vercel

Add environment variables in:
- Vercel Dashboard → Project → Settings → Environment Variables

### For Other Platforms

Create `.env.production` file:
```bash
VITE_GA_MEASUREMENT_ID=your_id_here
VITE_FB_PIXEL_ID=your_id_here
```

**Important**: Never commit `.env` files with sensitive data to Git!

---

## 🌐 Custom Domain Setup

### Netlify

1. Go to Domain settings
2. Add custom domain
3. Update DNS records (provided by Netlify)
4. SSL automatically configured

### Vercel

1. Go to Project settings → Domains
2. Add your domain
3. Update DNS records (provided by Vercel)
4. SSL automatically configured

### Cloudflare Pages

1. Go to Custom domains
2. Add your domain
3. Already on Cloudflare DNS (instant setup)
4. SSL automatic

---

## 🔍 Post-Deployment Checks

After deployment, verify:

- [ ] All pages load correctly
- [ ] Navigation works (smooth scroll to sections)
- [ ] Mobile responsiveness
- [ ] Forms work (if applicable)
- [ ] Analytics tracking (check console/network)
- [ ] SSL certificate is active (https://)
- [ ] No mixed content warnings
- [ ] Custom domain resolves correctly
- [ ] FAQ accordion functions properly
- [ ] All CTA buttons are clickable

---

## 📊 Performance Optimization

After deployment:

1. **Test with Lighthouse**:
   - Open Chrome DevTools
   - Go to Lighthouse tab
   - Run audit
   - Aim for 90+ scores

2. **Test with PageSpeed Insights**:
   - Visit [PageSpeed Insights](https://pagespeed.web.dev/)
   - Enter your URL
   - Implement suggestions

3. **Enable Caching**:
   - Most platforms auto-configure
   - Check headers for `Cache-Control`

4. **Compress Images**:
   - Use WebP format
   - Lazy load images
   - Optimize sizes

---

## 🛠️ Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### 404 on Refresh

Add redirect rules for SPA:

**Netlify** (`_redirects` in `public/`):
```
/*  /index.html  200
```

**Vercel** (auto-configured for React)

**GitHub Pages** (requires base path in vite.config.js)

### Styles Not Loading

Check:
- Tailwind CSS properly configured
- PostCSS installed
- Build completed successfully
- No console errors

### Environment Variables Not Working

- Prefix must be `VITE_`
- Restart dev server after changes
- Check platform-specific variable configuration

---

## 🔄 Continuous Deployment

### Automatic Deploys with Git

Most platforms support automatic deployment:

1. **Push to main/master branch** → Auto-deploy to production
2. **Push to other branches** → Deploy preview (Netlify/Vercel)
3. **Pull requests** → Deploy preview for testing

### Deploy Previews

Both Netlify and Vercel provide:
- Unique URL for each commit
- Preview before merging
- Comment on PRs with preview link

---

## 📈 Monitoring

After deployment, monitor:

1. **Analytics**:
   - Google Analytics
   - Facebook Pixel
   - Custom tracking

2. **Error Tracking**:
   - Sentry
   - LogRocket
   - Rollbar

3. **Uptime Monitoring**:
   - UptimeRobot
   - Pingdom
   - StatusCake

---

## 🎯 Recommended Platform

**For most use cases**: **Netlify** or **Vercel**

**Reasons**:
- ✅ Zero configuration
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Deploy previews
- ✅ Continuous deployment
- ✅ Generous free tier
- ✅ Easy rollbacks
- ✅ Environment variables UI

---

## 📞 Need Help?

- Check platform-specific documentation
- Review build logs for errors
- Test locally first: `npm run preview`
- Ensure all dependencies are in `package.json`

---

**Your landing page is ready to go live! 🚀**

Choose your platform, follow the steps, and launch your Hector Affiliate Program to the world!
