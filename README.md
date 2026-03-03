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

Blog posts are now stored as **individual markdown files** in `/public/posts/`. This makes the blog more maintainable and scalable.

### Quick Start:

1. Create a new `.md` file in `/public/posts/` (e.g., `my-new-post.md`)
2. Add frontmatter with post metadata
3. Write your content in markdown
4. Update `/public/posts/index.json` with the post metadata

### Detailed Guide:

See **[BLOG_POST_TEMPLATE.md](./BLOG_POST_TEMPLATE.md)** for complete instructions and examples.

See **[BLOG_SYSTEM.md](./BLOG_SYSTEM.md)** for an overview of how the content management system works.

### Example Post Structure:

```markdown
---
id: "6"
slug: "my-new-post"
title: "My New Security Research"
excerpt: "Brief description of the post"
date: "2024-01-25"
readingTime: 10
tags: ["security", "research"]
---

## Introduction

Your content here...

\`\`\`c
// Code with syntax highlighting
void example() { }
\`\`\`
```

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
