# 🚀 Deployment Guide - Raushan Kumar's Portfolio

This guide covers various deployment options for the portfolio website.

## Quick Deployment Options

### 1. **Vercel** (Recommended - Easiest)

Vercel is the creator of Next.js and offers seamless deployment for Vite projects.

**Steps:**

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repo
4. Vercel automatically detects Vite and configures everything
5. Click "Deploy"

**Auto-deploy:** Any push to `main` branch automatically deploys!

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Follow the DNS configuration steps

---

### 2. **Netlify**

Similar to Vercel, Netlify offers excellent deployment with continuous integration.

**Steps:**

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select the repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy site"

---

### 3. **GitHub Pages**

Free hosting directly from GitHub, ideal for portfolios.

**Steps:**

1. Create a GitHub Actions workflow file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm install
      
      - run: npm run build
      
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. Update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```

3. Push to GitHub. Pages auto-deploys!

**Access:** `https://your-username.github.io/your-repo-name/`

---

### 4. **Railway**

Simple, modern platform.

**Steps:**

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Connect GitHub and select repository
4. Railway auto-detects Vite
5. Deploy happens automatically

---

### 5. **Render**

Good alternative to Heroku.

**Steps:**

1. Go to [render.com](https://render.com)
2. Create new "Static Site"
3. Connect GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

---

### 6. **AWS Amplify**

For those using AWS ecosystem.

**Steps:**

1. Go to AWS Amplify Console
2. Click "New app" → "Host web app"
3. Select GitHub and authorize
4. Select repository and branch
5. Build settings auto-detected (npm run build)
6. Deploy!

---

### 7. **Docker Deployment**

Deploy anywhere with Docker.

**Dockerfile:**

```dockerfile
# Build stage
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and run:**

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## Environment Variables (Optional)

If you need environment variables later:

1. Create `.env` file locally:
```
VITE_API_URL=https://api.example.com
VITE_GA_ID=your-google-analytics-id
```

2. Update `vite.config.ts` or use in components:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

3. Add to deployment platform's environment variables

---

## Performance Optimization Tips

### Before Deploying:

1. **Optimize Images**
   ```bash
   npm install --save-dev imagemin imagemin-mozjpeg imagemin-pngquant
   ```

2. **Analyze Bundle**
   ```bash
   npm install --save-dev vite-plugin-visualizer
   ```

3. **Enable Compression** (most platforms do this automatically)

4. **Setup CDN** (Vercel and Netlify do this automatically)

5. **Cache Control** (Already configured in dist/index.html)

---

## Domain Setup

### Custom Domain on Vercel:
- Settings → Domains → Add Domain
- Point DNS to Vercel nameservers

### Custom Domain on Netlify:
- Domain settings → Custom domains
- Or use Netlify's DNS (easier)

### Custom Domain on GitHub Pages:
- Add CNAME file to root: `yourdomain.com`
- Update DNS A records to GitHub IP addresses

---

## SSL/HTTPS

✅ **All recommended platforms provide FREE SSL:**
- Vercel ✓
- Netlify ✓
- GitHub Pages ✓
- Railway ✓
- Render ✓
- AWS Amplify ✓

---

## Monitoring & Analytics

### Google Analytics (Optional)

1. Get GA ID from [analytics.google.com](https://analytics.google.com)

2. Add to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

3. Or create a `useAnalytics` hook in React

---

## Troubleshooting

### Build Fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 on Custom Routes
- Vercel: Auto-configured
- Netlify: Add `_redirects` file:
```
/*  /index.html  200
```

### Slow Load Times
- Check images are optimized
- Use Lighthouse in DevTools
- Enable gzip compression (automatic on most platforms)

---

## Monitoring Checklist

- [ ] Deploy to production
- [ ] Verify all pages load
- [ ] Test contact form
- [ ] Check animations work
- [ ] Test on mobile
- [ ] Verify SEO meta tags
- [ ] Check Core Web Vitals
- [ ] Setup error monitoring (Sentry optional)

---

## Post-Deployment

1. **Share your portfolio:**
   - LinkedIn
   - Twitter
   - GitHub
   - Email

2. **Monitor:**
   - Check analytics
   - Monitor error logs
   - Get user feedback

3. **Update regularly:**
   - Add new projects
   - Update skills
   - Refresh certifications

---

## Next Steps

After deployment, consider adding:

1. **Blog Section** - Write about your projects
2. **API Integration** - Connect to backend if needed
3. **Dark/Light Toggle** - Add theme switcher
4. **Multi-language** - i18n support
5. **Contact Backend** - Process contact form submissions

---

**Happy Deploying! 🎉**

Questions? Check the platform-specific documentation or open an issue.
