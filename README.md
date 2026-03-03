# locus-x64 | Security Research Blog

A modern blog website for security researcher **@locus-x64**, specializing in vulnerability discovery, exploit development, and reverse engineering.

## 🚀 Features

- Modern, clean design with dark theme
- Syntax-highlighted code blocks
- Smooth page transitions
- Responsive layout
- Landing page with author introduction
- Blog listing with tag filtering
- Individual post detail pages

## 📝 Adding New Blog Posts

Blog posts are stored as TypeScript objects in `/src/lib/blogData.ts`. To add a new post:

1. Use `BLOG_POST_TEMPLATE.md` as a reference for the structure
2. Add a new blog post object to the `blogPosts` array in `/src/lib/blogData.ts`
3. Follow the existing format with these fields:
   - `id`: Unique identifier
   - `title`: Post title
   - `excerpt`: Short summary
   - `content`: Full post content (supports Markdown)
   - `date`: Publication date (YYYY-MM-DD)
   - `readTime`: Estimated reading time
   - `tags`: Array of relevant tags
   - `author`: Author information

## 🌐 Deploying to GitHub Pages

This repository includes a GitHub Actions workflow that automatically deploys your blog to GitHub Pages.

### Setup Instructions:

1. **Enable GitHub Pages in your repository:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**

2. **Push to main branch:**
   - The workflow triggers automatically on push to `main`
   - Or manually trigger it from the **Actions** tab

3. **Wait for deployment:**
   - Check the **Actions** tab to monitor the build and deployment
   - Your site will be available at: `https://<username>.github.io/<repository-name>/`

### Custom Domain (Optional):

To use a custom domain:
1. Add a `CNAME` file to the `/public` directory with your domain
2. Configure DNS settings with your domain provider
3. Update GitHub Pages settings with your custom domain

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 License

The Spark Template files and resources from GitHub are licensed under the terms of the MIT license, Copyright GitHub, Inc.
