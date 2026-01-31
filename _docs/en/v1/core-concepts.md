---
title: Core Concepts
description: Understanding the fundamental concepts
---

# Core Concepts

Learn about the core concepts that power this documentation platform.

## Architecture

The platform is built using modern web technologies:

### Next.js Framework

We use Next.js 14 with the App Router for:
- Server-side rendering (SSR)
- Static site generation (SSG)
- Incremental static regeneration (ISR)

### Rendering Strategy

```typescript
export async function getStaticProps() {
  return {
    props: { /* your data */ },
    revalidate: 60, // ISR: regenerate every 60 seconds
  }
}
```

## Internationalization

Our i18n implementation supports:

- Automatic locale detection
- URL-based routing (`/en/docs`, `/es/docs`)
- Fallback to default language
- RTL support (future)

### Language Structure

```
public/
  locales/
    en/
      common.json
    es/
      common.json
```

## Content Management

Documentation is stored as Markdown files:

```
_docs/
  en/
    v1/
      introduction.md
      installation.md
```

### Frontmatter

Each Markdown file includes metadata:

```markdown
---
title: Page Title
description: Page description
---
```

## Search

We implement client-side search using FlexSearch:

- Fast, in-memory search
- Fuzzy matching
- Language-aware

## Theming

Dark and light modes are supported:

```typescript
const { theme, setTheme } = useTheme()

// Toggle theme
setTheme(theme === 'dark' ? 'light' : 'dark')
```

## Performance

### ISR Benefits

- Pages are pre-built at build time
- Background regeneration keeps content fresh
- No need for full rebuilds

### Optimization Techniques

1. **Code Splitting**: Components load on demand
2. **Image Optimization**: Using `next/image`
3. **Font Optimization**: Using `next/font`

## API Documentation

Interactive API docs using Swagger UI:

```json
{
  "openapi": "3.0.0",
  "info": {
    "title": "API",
    "version": "1.0.0"
  }
}
```

## Next Steps

- Explore [Advanced Features](advanced-features)
- Check the [API Reference](/api-reference)
