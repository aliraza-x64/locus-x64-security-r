# Blog Post Template

## Where to Add New Blog Posts

Blog posts are stored in `/src/lib/blogData.ts` as JavaScript/TypeScript objects within the `blogPosts` array.

## Format Structure

Each blog post follows this structure:

```typescript
{
  id: 'unique_number',
  slug: 'url-friendly-slug',
  title: 'Your Blog Post Title',
  excerpt: 'Brief description shown on the blog listing page (1-2 sentences)',
  date: 'YYYY-MM-DD',
  readingTime: 10,  // estimated minutes to read
  tags: ['tag1', 'tag2', 'tag3'],
  content: `
## Section Heading

Your content goes here...

### Subsection

More content...

\`\`\`language
// Code block with syntax highlighting
function example() {
  return "code here";
}
\`\`\`

- Bullet point 1
- Bullet point 2

1. Numbered item 1
2. Numbered item 2
  `.trim()
}
```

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

## Example: Adding a New Blog Post

Open `/src/lib/blogData.ts` and add a new object to the `blogPosts` array:

```typescript
export const blogPosts: BlogPost[] = [
  // ... existing posts ...
  {
    id: '6',
    slug: 'my-new-security-research',
    title: 'My New Security Research Topic',
    excerpt: 'A brief description of what this post covers for the listing page.',
    date: '2024-01-20',
    readingTime: 8,
    tags: ['security', 'research', 'vulnerabilities'],
    content: `
## Introduction

Start with an introduction to your topic.

## Technical Details

Explain the technical aspects:

\`\`\`c
// Example code
void vulnerable_function(char *input) {
    char buffer[256];
    strcpy(buffer, input);  // Buffer overflow
}
\`\`\`

## Analysis

Provide your analysis and findings.

## Conclusion

Wrap up with key takeaways.
    `.trim()
  }
]
```

## Important Notes

1. **Escape backticks in code**: Use `\`\`\`` for triple backticks inside the template literal
2. **Keep slug unique**: The slug is used in the URL
3. **Use .trim()**: Always end the content string with `.trim()` to remove extra whitespace
4. **Increment ID**: Each post should have a unique ID
5. **Date format**: Use YYYY-MM-DD format
6. **Tags**: Use lowercase, hyphenated tags for consistency
7. **Syntax highlighting**: Supported languages include: javascript, typescript, python, c, cpp, bash, java, go, rust, html, css, json, xml, sql, and many more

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
