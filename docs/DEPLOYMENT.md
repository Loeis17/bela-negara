# Deployment Guide

Complete guide for deploying Bela Negara editorial website to production.

## Prerequisites

- GitHub account
- Vercel account (free tier sufficient)
- Git installed locally
- Repository access

## Step 1: Prepare Repository

### 1.1 Initialize Git (if not already)

```bash
git init
git add .
git commit -m "Initial commit: Bela Negara editorial website"
```

### 1.2 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `bela-negara-editorial` (or your choice)
3. Visibility: Public or Private
4. **Do not** initialize with README (already exists)
5. Click "Create repository"

### 1.3 Push to GitHub

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bela-negara-editorial.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 2: Deploy to Vercel

### 2.1 Import Project

1. Go to [vercel.com](https://vercel.com)
2. Sign in (or sign up with GitHub)
3. Click **"Add New..."** → **"Project"**
4. Import your GitHub repository:
   - Find `bela-negara-editorial` in the list
   - Click **"Import"**

### 2.2 Configure Build Settings

Vercel should auto-detect Astro. Verify:

- **Framework Preset**: Astro
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

Leave other settings as default.

### 2.3 Deploy

Click **"Deploy"**

Vercel will:
1. Clone your repository
2. Install dependencies
3. Run build
4. Deploy to CDN

First deployment takes ~1-2 minutes.

### 2.4 Note Your Production URL

After deployment completes, Vercel provides a URL:

```
https://bela-negara-editorial.vercel.app
```

Or custom subdomain:

```
https://your-custom-name.vercel.app
```

**Copy this URL** — you'll need it for configuration.

## Step 3: Configure Production URL

### 3.1 Update Site Configuration

Edit `src/config/site.ts`:

```typescript
export const SITE = {
  // ... other config
  url: 'https://bela-negara-editorial.vercel.app', // ← Your production URL
  // ...
}
```

### 3.2 Update Astro Configuration

Edit `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://bela-negara-editorial.vercel.app', // ← Your production URL
  // ... rest of config
});
```

### 3.3 Update robots.txt

Edit `public/robots.txt`:

Replace:
```
Sitemap: https://yourdomain.com/sitemap-index.xml
```

With:
```
Sitemap: https://bela-negara-editorial.vercel.app/sitemap-index.xml
```

### 3.4 Commit and Push

```bash
git add .
git commit -m "Configure production URL"
git push
```

Vercel will **automatically redeploy** with the updated configuration.

## Step 4: Configure Personal Information

Edit `src/config/site.ts`:

```typescript
export const SITE = {
  // ... 
  author: {
    name: 'Your Full Name',           // ← Update
    npm: '123456789',                  // ← Update
    program: 'Informatika',
    institution: 'UPN Veteran Jawa Timur',
    instagram: 'your_instagram_handle', // ← Update (without @)
  },
  // ...
}
```

Commit and push:

```bash
git add src/config/site.ts
git commit -m "Update author information"
git push
```

## Step 5: Generate QR Codes

After deployment, generate QR codes for each article.

### Article URLs

| Article | URL |
|---------|-----|
| 1 | `https://your-domain.vercel.app/artikel/bela-negara-tanpa-senjata/` |
| 2 | `https://your-domain.vercel.app/artikel/melawan-hoaks/` |
| 3 | `https://your-domain.vercel.app/artikel/pancasila-dan-persatuan/` |
| 4 | `https://your-domain.vercel.app/artikel/kontribusi-kecil/` |
| 5 | `https://your-domain.vercel.app/artikel/bela-negara-era-digital/` |

### QR Code Generators

Use any of these tools:

- [QR Code Generator](https://www.qr-code-generator.com/)
- [QRCode Monkey](https://www.qrcode-monkey.com/)
- [GoQR.me](https://goqr.me/)

**Steps**:
1. Select "URL" type
2. Paste article URL
3. Customize design (optional)
4. Download as PNG or SVG
5. Use in Instagram posts

## Step 6: Verification

### 6.1 Test All Routes

Visit each page and verify:

- ✅ Homepage loads
- ✅ Article index loads
- ✅ All 5 articles load
- ✅ About page loads
- ✅ 404 page loads
- ✅ Navigation works
- ✅ Article navigation (prev/next) works
- ✅ Share buttons work
- ✅ Mobile menu toggles correctly

### 6.2 Test on Mobile

Scan QR codes with your phone:
- ✅ Direct link to article works
- ✅ Page is readable on mobile
- ✅ Navigation is accessible
- ✅ No horizontal scroll

### 6.3 Run Lighthouse Audit

1. Open site in Chrome
2. Open DevTools (F12)
3. Go to "Lighthouse" tab
4. Run audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

Target scores:
- Performance: 90+
- Accessibility: 90+
- Best Practices: 95+
- SEO: 95+

### 6.4 Verify SEO

Check Open Graph preview:
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

Paste your article URLs and verify preview renders correctly.

## Step 7: Custom Domain (Optional)

If you have a custom domain:

### 7.1 Add Domain in Vercel

1. Go to your project settings
2. Click "Domains"
3. Add your domain
4. Vercel provides DNS records

### 7.2 Configure DNS

Add Vercel's DNS records to your domain registrar:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME  
Name: www
Value: cname.vercel-dns.com
```

### 7.3 Update Configuration

Repeat Step 3 with your custom domain instead of Vercel's subdomain.

## Step 8: Ongoing Maintenance

### Update Content

To update articles:

```bash
# Edit article markdown file
nano src/content/articles/article-name.md

# Commit and push
git add .
git commit -m "Update article: title"
git push
```

Vercel redeploys automatically.

### Update Design

```bash
# Edit components or styles
nano src/components/Component.astro

# Commit and push
git add .
git commit -m "Update component styling"
git push
```

### Add New Articles

1. Create new markdown file in `src/content/articles/`
2. Add to content collections schema if needed
3. Update article index
4. Commit and push

## Troubleshooting

### Build Fails

**Check build logs** in Vercel dashboard:
- Look for error messages
- Verify dependencies installed
- Check Node version compatibility

**Common issues**:
- Missing dependencies: Run `npm install` locally first
- Type errors: Run `npx astro check` locally
- Content validation: Verify frontmatter schema

### 404 on Article Pages

**Cause**: Routes not generated

**Solution**:
- Verify content collections are loading
- Check `getStaticPaths()` in `[slug].astro`
- Rebuild locally to test

### Fonts Not Loading

**Expected**: Font files not included in repository

**Solution**:
- System fonts used as fallback (intentional)
- Or add woff2 files to `public/fonts/`

### Canonical URLs Wrong

**Cause**: Site URL not configured

**Solution**: Follow Step 3 again

## Vercel CLI (Alternative Method)

For command-line deployment:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Environment Variables

This project **does not require environment variables**.

If you add external services later:

1. Go to Vercel project settings
2. Click "Environment Variables"
3. Add variables
4. Redeploy

## Rollback

If deployment breaks:

1. Go to Vercel dashboard
2. Click "Deployments"
3. Find previous successful deployment
4. Click "..." → "Promote to Production"

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Astro Docs**: [docs.astro.build](https://docs.astro.build)
- **Project Issues**: Check `docs/QA_REPORT.md`

---

**Deployment Complete!** 🎉

Your Bela Negara editorial website is now live and accessible worldwide.
