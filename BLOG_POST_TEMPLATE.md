# Blog Post Template

## Where to Add New Blog Posts

Blog posts are stored as individual markdown files in the `/public/posts/` directory. Each post is a separate `.md` file with frontmatter metadata.

## File Structure

```
/public/posts/
├── index.json                           # Auto-generated index of all posts
├── my-first-post.md                     # Individual blog post
├── another-security-research.md         # Another blog post
└── web-security-techniques.md           # More posts...
```

## Creating a New Blog Post

### Step 1: Create the markdown file

Create a new `.md` file in `/public/posts/` with a URL-friendly filename (lowercase, hyphens instead of spaces).

Example: `/public/posts/buffer-overflow-exploitation.md`

### Step 2: Add frontmatter and content

```markdown
---
id: "6"
slug: "buffer-overflow-exploitation"
title: "Buffer Overflow Exploitation Techniques"
excerpt: "Comprehensive guide to exploiting buffer overflows in modern applications."
date: "2024-01-25"
readingTime: 15
tags: ["exploits", "memory corruption", "binary exploitation"]
---

## Introduction

Your content starts here after the frontmatter section...

## Technical Details

Add your sections, code blocks, and content...

\`\`\`c
// Example code
void vulnerable_function(char *input) {
    char buffer[256];
    strcpy(buffer, input);
}
\`\`\`

## Conclusion

Wrap up your research...
```

### Step 3: Update the index

Add an entry to `/public/posts/index.json`:

```json
[
  {
    "id": "6",
    "slug": "buffer-overflow-exploitation",
    "title": "Buffer Overflow Exploitation Techniques",
    "excerpt": "Comprehensive guide to exploiting buffer overflows in modern applications.",
    "date": "2024-01-25",
    "readingTime": 15,
    "tags": ["exploits", "memory corruption", "binary exploitation"]
  }
]
```

## Frontmatter Fields

All fields are required:

- **id**: Unique identifier (string)
- **slug**: URL-friendly identifier matching the filename
- **title**: Full post title
- **excerpt**: Brief description (1-2 sentences) shown on listing page
- **date**: Publication date in YYYY-MM-DD format
- **readingTime**: Estimated minutes to read (number)
- **tags**: Array of relevant tags (lowercase, use spaces or hyphens)

## Markdown Features Supported

### Headers
```markdown
## H2 Heading (Main sections)
### H3 Heading (Subsections)
```

### Code Blocks
Use triple backticks with language identifier:

````markdown
```javascript
function example() {
  return "Hello World";
}
```

```python
def example():
    return "Hello World"
```

```bash
echo "Hello World"
```

```c
int main() {
    printf("Hello World\n");
    return 0;
}
```
````

### Inline Code
Use single backticks:
```markdown
This is `inline code` within text.
```

### Lists

Unordered:
```markdown
- Item 1
- Item 2
- Item 3
```

Ordered:
```markdown
1. First item
2. Second item
3. Third item
```

### Text Formatting
```markdown
**Bold text**
*Italic text*
```

## Complete Example

Create `/public/posts/container-escape-techniques.md`:

```markdown
---
id: "6"
slug: "container-escape-techniques"
title: "Container Escape Techniques in Kubernetes"
excerpt: "Exploring methods to escape container isolation and achieve host access in containerized environments."
date: "2024-01-25"
readingTime: 12
tags: ["kubernetes", "containers", "privilege escalation"]
---

## Introduction

Container technologies like Docker and Kubernetes provide isolation, but misconfigurations and vulnerabilities can lead to container escapes. This research explores common escape techniques.

## Privileged Containers

Running containers with elevated privileges:

\`\`\`bash
# Check if container is privileged
cat /proc/self/status | grep CapEff
\`\`\`

## Volume Mounts

Exploiting dangerous volume mounts:

\`\`\`yaml
apiVersion: v1
kind: Pod
spec:
  containers:
  - name: escape
    volumeMounts:
    - mountPath: /host
      name: host-root
  volumes:
  - name: host-root
    hostPath:
      path: /
\`\`\`

## Conclusion

Container security requires defense-in-depth: least privilege, network policies, and security contexts.
```

Then add to `/public/posts/index.json`:

```json
{
  "id": "6",
  "slug": "container-escape-techniques",
  "title": "Container Escape Techniques in Kubernetes",
  "excerpt": "Exploring methods to escape container isolation and achieve host access in containerized environments.",
  "date": "2024-01-25",
  "readingTime": 12,
  "tags": ["kubernetes", "containers", "privilege escalation"]
}
```

## Important Notes

1. **Consistent slugs**: The `slug` field must match the filename (without `.md`)
2. **Unique IDs**: Each post needs a unique ID
3. **Date format**: Always use YYYY-MM-DD
4. **Tags**: Use lowercase with spaces or hyphens
5. **Escaping**: No need to escape backticks in markdown files
6. **Index sync**: Always update `index.json` when adding a new post

## Supported Code Languages for Syntax Highlighting

The blog uses highlight.js which supports many languages including:

- JavaScript / TypeScript
- Python
- C / C++ / C#
- Java
- Go
- Rust
- PHP
- Ruby
- Shell/Bash
- HTML / CSS
- SQL
- Assembly (x86, ARM)
- And many more...

Just use the language name after the opening triple backticks:

````markdown
```python
print("Hello World")
```
````

## Benefits of Individual Markdown Files

✅ **Easier to manage**: Each post is independent
✅ **Version control friendly**: Git diffs work better
✅ **Standard format**: Markdown with frontmatter is widely used
✅ **Scalable**: Add hundreds of posts without bloating the codebase
✅ **Portable**: Easy to migrate or backup posts
✅ **Editor friendly**: Use any markdown editor
