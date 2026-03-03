# GitHub Pages Deployment Guide

This guide provides step-by-step instructions for deploying your locus-x64 blog to GitHub Pages.

## Prerequisites

- A GitHub repository containing this blog code
- Repository pushed to GitHub with the main branch

## Deployment Steps

### 1. Enable GitHub Pages

1. Navigate to your repository on GitHub
2. Click on **Settings** (top navigation bar)
3. In the left sidebar, click on **Pages** (under "Code and automation")
4. Under **Build and deployment**:
   - **Source**: Select **GitHub Actions** from the dropdown
   - This tells GitHub to use the workflow file instead of a branch

### 2. Configure Repository (If Using a Project Repository)

If your repository is a **project repository** (e.g., `username.github.io/blog-name`), you need to configure the base path:

**Option A: Update vite.config.ts** (Recommended for project repos)

Add the `base` configuration to `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repository-name/',  // Replace with your actual repo name
  plugins: [
    // ... existing plugins
  ],
  // ... rest of config
});
```

**Option B: Use Custom Domain**

If you're using a custom domain, you don't need to set a base path. Instead:

1. Create a file named `CNAME` in the `/public` directory
2. Add your domain to the file (e.g., `blog.yourdomain.com`)
3. Configure your DNS settings (see DNS Configuration section below)

### 3. Trigger Deployment

The workflow automatically runs when you:

- Push commits to the `main` branch
- Manually trigger it from the Actions tab

**To manually trigger:**
1. Go to the **Actions** tab in your repository
2. Click on **Deploy to GitHub Pages** workflow
3. Click **Run workflow** button
4. Select the `main` branch
5. Click **Run workflow**

### 4. Monitor Deployment

1. Go to the **Actions** tab
2. Click on the latest workflow run
3. Watch the build and deploy jobs complete
4. Once successful, your site will be live!

### 5. Access Your Site

Your blog will be available at:

- **User/Organization repository** (`username.github.io`): `https://username.github.io/`
- **Project repository**: `https://username.github.io/repository-name/`
- **Custom domain**: `https://yourdomain.com/`

## Custom Domain Configuration

### Adding a Custom Domain

1. **Create CNAME file:**
   ```bash
   echo "yourdomain.com" > public/CNAME
   ```

2. **Configure DNS with your domain provider:**

   For apex domain (e.g., `example.com`):
   ```
   A Record:
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

   For subdomain (e.g., `blog.example.com`):
   ```
   CNAME Record:
   blog -> username.github.io
   ```

3. **Update GitHub Pages settings:**
   - Go to **Settings** → **Pages**
   - Enter your custom domain
   - Enable **Enforce HTTPS** (recommended)

4. **Wait for DNS propagation** (can take up to 24-48 hours)

## Troubleshooting

### Build Fails

**Check the Actions tab for error messages:**

- **Dependencies error**: Ensure `package-lock.json` is committed
- **Build error**: Run `npm run build` locally to test
- **Node version**: Workflow uses Node 20; ensure compatibility

### 404 Errors on Deployed Site

**For project repositories without base path configured:**

1. Add base path to `vite.config.ts` as shown above
2. Commit and push changes
3. Wait for rebuild

**For routes/pages not found:**

- GitHub Pages serves static files; ensure all routes are handled client-side
- The current setup uses client-side routing which works correctly

### Assets Not Loading

**Check asset paths:**

- Ensure all assets are imported correctly in code
- Assets should be in `/public` or imported via ES modules
- Check browser console for 404 errors

### Custom Domain Not Working

1. Verify CNAME file exists in `/public` directory
2. Check DNS configuration with your provider
3. Wait for DNS propagation (use `dig yourdomain.com` to check)
4. Ensure HTTPS enforcement is enabled after DNS propagates

## Workflow File Explanation

The workflow (`.github/workflows/deploy.yml`) does the following:

1. **Build Job:**
   - Checks out the code
   - Sets up Node.js 20
   - Installs dependencies with `npm ci`
   - Builds the project with `npm run build`
   - Uploads the `dist` folder as an artifact

2. **Deploy Job:**
   - Runs after build succeeds
   - Deploys the artifact to GitHub Pages
   - Makes the site available at your GitHub Pages URL

## Updating the Blog

To update your blog after initial deployment:

1. Make changes locally (add posts, update content, etc.)
2. Commit changes: `git add . && git commit -m "Add new post"`
3. Push to GitHub: `git push origin main`
4. Workflow automatically rebuilds and redeploys

## Security Notes

- The workflow uses minimal required permissions
- Only `contents: read`, `pages: write`, and `id-token: write`
- Concurrent deployments are prevented with the concurrency setting
- Always review workflow changes before merging

## Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Static Deploy Guide](https://vitejs.dev/guide/static-deploy.html)

## Support

If you encounter issues not covered in this guide:

1. Check the [GitHub Pages Status](https://www.githubstatus.com/)
2. Review workflow logs in the Actions tab
3. Ensure your repository has Pages enabled
4. Verify permissions are correctly set in Settings
