# Blog Content Management System

## Overview

This blog now uses a **file-based content management system** where each blog post is stored as an individual markdown file. This is more maintainable, scalable, and follows industry best practices.

## Why Individual Markdown Files?

### Previous System (blogData.ts)
- ❌ All posts in one large TypeScript file
- ❌ Difficult to manage as the blog grows
- ❌ Requires escaping backticks in code blocks
- ❌ Poor version control diffs
- ❌ Not portable

### Current System (Markdown Files)
- ✅ Each post is a separate `.md` file
- ✅ Easy to add, edit, and delete posts
- ✅ Standard markdown format (no escaping needed)
- ✅ Git-friendly with clean diffs
- ✅ Portable and easy to backup
- ✅ Can be edited in any markdown editor
- ✅ Follows the pattern used by popular static site generators (Jekyll, Hugo, Gatsby)

## Directory Structure

```
/public/posts/
├── index.json                                    # Post metadata index
├── modern-browser-exploitation-techniques.md     # Post 1
├── cve-analysis-linux-kernel-escalation.md       # Post 2
├── reverse-engineering-malware-unpacking.md      # Post 3
├── zero-day-research-methodology.md              # Post 4
└── web-application-security-testing.md           # Post 5
```

## How It Works

1. **Post Storage**: Individual markdown files in `/public/posts/`
2. **Post Index**: `/public/posts/index.json` contains metadata for all posts
3. **Post Loader**: `/src/lib/postLoader.ts` fetches and parses posts dynamically
4. **Rendering**: Posts are loaded on-demand and rendered with syntax highlighting

## Adding a New Blog Post

### Quick Start

1. Create `/public/posts/your-post-slug.md`
2. Add frontmatter and content
3. Update `/public/posts/index.json`

### Detailed Guide

See [BLOG_POST_TEMPLATE.md](./BLOG_POST_TEMPLATE.md) for complete instructions and examples.

## Post Format

Each post has two parts:

### 1. Frontmatter (YAML)
```markdown
---
id: "6"
slug: "your-post-slug"
title: "Your Post Title"
excerpt: "Brief description for listing page"
date: "2024-01-25"
readingTime: 10
tags: ["tag1", "tag2", "tag3"]
---
```

### 2. Content (Markdown)
```markdown
## Introduction

Your markdown content goes here...

\`\`\`javascript
// Code blocks with syntax highlighting
const example = "Hello World";
\`\`\`
```

## Technical Details

### Post Loader (`/src/lib/postLoader.ts`)

- **`loadPostsIndex()`**: Fetches post metadata from `index.json`
- **`loadPost(slug)`**: Fetches and parses a specific post
- **`loadAllPosts()`**: Loads all posts for the listing page
- **`parseMarkdownPost()`**: Parses frontmatter and content

### App Flow

1. App loads → `loadAllPosts()` fetches `index.json`
2. User clicks post → `loadPost(slug)` fetches the markdown file
3. Markdown parsed → Frontmatter extracted, content rendered
4. Syntax highlighting applied via highlight.js

## Migration Notes

The old `blogData.ts` file is kept for backwards compatibility (author info), but all post content now comes from markdown files. You can safely ignore the old `blogPosts` array in `blogData.ts`.

## Best Practices

1. **Consistent naming**: Use kebab-case for filenames and slugs
2. **Update index**: Always update `index.json` when adding a post
3. **Unique IDs**: Ensure each post has a unique ID
4. **Date format**: Use YYYY-MM-DD consistently
5. **Test locally**: Preview posts before committing

## Future Enhancements

Potential improvements:

- Auto-generate `index.json` from markdown files (build script)
- Add post categories/series
- RSS feed generation
- Full-text search
- Draft/published status
- Auto-generated table of contents

## Questions?

See [BLOG_POST_TEMPLATE.md](./BLOG_POST_TEMPLATE.md) for detailed examples and formatting options.
