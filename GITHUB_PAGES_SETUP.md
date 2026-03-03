# Quick Setup: GitHub Pages Deployment

Follow these steps to deploy your blog to GitHub Pages.

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**

That's it! The workflow is already configured.

## Step 2: Trigger Deployment

Push your code to the `main` branch, or manually trigger the workflow:

1. Go to **Actions** tab
2. Click **Deploy to GitHub Pages**
3. Click **Run workflow**

## Step 3: View Your Site

Once deployment completes, your blog will be live at:

**`https://your-username.github.io/your-repo-name/`**

---

## Important: Base Path Configuration

If your repository is NOT `username.github.io`, you need to configure the base path:

### Edit `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',  // Add this line with YOUR repository name
  plugins: [
    react(),
    tailwindcss(),
    createIconImportProxy() as PluginOption,
    sparkPlugin() as PluginOption,
  ],
  resolve: {
    alias: {
      '@': resolve(projectRoot, 'src')
    }
  },
});
```

**Example:**
- If your repo is `https://github.com/locus-x64/blog`
- Add: `base: '/blog/',`
- Your site will be: `https://locus-x64.github.io/blog/`

### Skip this step if:
- Your repo is named `username.github.io` (user/org site)
- You're using a custom domain

---

## Using a Custom Domain (Optional)

1. Create `public/CNAME` file:
   ```
   yourdomain.com
   ```

2. Configure DNS:
   - For apex domain: Add A records to GitHub's IPs
   - For subdomain: Add CNAME record pointing to `username.github.io`

3. Update GitHub Pages settings with your domain

See `DEPLOYMENT.md` for detailed DNS configuration.

---

## Troubleshooting

**404 Error after deployment?**
→ Configure the base path in `vite.config.ts` (see above)

**Assets not loading?**
→ Check that the base path matches your repository name

**Build fails?**
→ Check the Actions tab for error details

---

For more detailed instructions, see **DEPLOYMENT.md**
