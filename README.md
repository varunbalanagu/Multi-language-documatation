# Multi-Language Documentation Portal

A high-performance, multi-language documentation portal built with Next.js, featuring Incremental Static Regeneration (ISR), internationalization (i18n), full-text search, and interactive API documentation.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## 🚀 Features

### Core Features
- **Incremental Static Regeneration (ISR)**: Fast page loads with background updates every 60 seconds
- **Multi-Language Support**: Full i18n support for English, Spanish, French, and German
- **Version Control**: Support for multiple documentation versions (v1, v2, v3)
- **Full-Text Search**: Client-side search using FlexSearch for instant results
- **Dark/Light Theme**: System-aware theme with manual toggle
- **Interactive API Documentation**: Swagger UI integration with OpenAPI 3.0

### UI Components
- **Collapsible Sidebar**: Easy navigation through documentation
- **Table of Contents**: Auto-generated with active section highlighting
- **Code Blocks**: Syntax highlighting with copy-to-clipboard functionality
- **Feedback Widget**: User feedback collection on each page
- **Language Switcher**: Seamless language switching
- **Version Selector**: Easy switching between documentation versions

## 📋 Prerequisites

- Node.js 18.x or later
- npm or yarn
- Docker and Docker Compose (for containerized deployment)
- Git

## 🛠️ Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/multi-language-documentation.git
   cd multi-language-documentation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Health check**
   The container includes a health check that verifies the application is running properly.

## 🏗️ Architecture

### Technology Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-i18next
- **Search**: FlexSearch
- **API Documentation**: swagger-ui-react
- **Markdown Processing**: remark, gray-matter
- **Containerization**: Docker

### Project Structure

```
multi-language-documentation/
├── _docs/                      # Documentation content
│   ├── en/                     # English docs
│   │   ├── v1/
│   │   ├── v2/
│   │   └── v3/
│   ├── es/                     # Spanish docs
│   ├── fr/                     # French docs
│   └── de/                     # German docs
├── public/
│   ├── locales/                # Translation files
│   │   ├── en/common.json
│   │   ├── es/common.json
│   │   ├── fr/common.json
│   │   └── de/common.json
│   └── openapi.json            # API specification
├── src/
│   ├── components/             # React components
│   │   ├── CodeBlock.tsx
│   │   ├── FeedbackWidget.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── Search.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TableOfContents.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── VersionSelector.tsx
│   ├── contexts/               # React contexts
│   │   └── ThemeContext.tsx
│   ├── lib/                    # Utility functions
│   │   ├── docs.ts
│   │   └── markdown.ts
│   ├── pages/                  # Next.js pages
│   │   ├── api/
│   │   ├── docs/
│   │   ├── _app.tsx
│   │   ├── _document.tsx
│   │   ├── index.tsx
│   │   └── api-reference.tsx
│   └── styles/
│       └── globals.css
├── Dockerfile
├── docker-compose.yml
├── next.config.js
├── next-i18next.config.js
├── tailwind.config.js
└── package.json
```

## 🔑 Key Concepts

### Incremental Static Regeneration (ISR)

ISR allows pages to be regenerated in the background after deployment:

```typescript
export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  // ... fetch data
  return {
    props: { /* data */ },
    revalidate: 60, // Regenerate every 60 seconds
  }
}
```

**Benefits**:
- Fast initial page loads (static generation)
- Fresh content without full rebuilds
- Optimal balance between SSG and SSR

### Internationalization

The portal supports 4 languages with URL-based routing:

- English: `/en/docs/v1/introduction`
- Spanish: `/es/docs/v1/introduction`
- French: `/fr/docs/v1/introduction`
- German: `/de/docs/v1/introduction`

**Implementation**:
- `next-i18next` for translations
- Locale detection and routing
- Per-language content in `_docs/{locale}/`

### Search

Client-side search using FlexSearch:

```typescript
const index = new FlexSearch.Document({
  document: {
    id: 'slug',
    index: ['title', 'content'],
    store: ['slug', 'title', 'content', 'version'],
  },
})
```

**Features**:
- Instant search results
- No server requests
- Fuzzy matching
- Language-aware

### Theme Management

Dark/light theme with system preference detection:

```typescript
const { theme, setTheme, resolvedTheme } = useTheme()
// theme: 'light' | 'dark' | 'system'
// resolvedTheme: 'light' | 'dark' (actual applied theme)
```

## 📝 Content Management

### Adding Documentation

1. **Create a Markdown file** in `_docs/{locale}/{version}/`
   
   ```markdown
   ---
   title: Page Title
   description: Page description
   ---

   # Page Title

   Your content here...
   ```

2. **The file will be automatically**:
   - Indexed for search
   - Added to navigation
   - Made available via ISR

### Adding Translations

1. **Add UI translations** in `public/locales/{locale}/common.json`

2. **Add content translations** by creating the same file structure in different locale folders

### Updating API Documentation

Edit `public/openapi.json` with your OpenAPI 3.0 specification.

## 🧪 Testing

### Manual Testing Checklist

- [ ] All pages load correctly
- [ ] Language switching works
- [ ] Version switching works
- [ ] Search returns results
- [ ] Theme toggle works
- [ ] Code blocks have copy buttons
- [ ] Feedback form submits
- [ ] Table of contents highlights active sections
- [ ] API reference page loads

### Automated Testing

All components include `data-testid` attributes for automated testing:

- `data-testid="theme-toggle"`
- `data-testid="language-switcher"`
- `data-testid="version-selector"`
- `data-testid="sidebar"`
- `data-testid="search-input"`
- `data-testid="doc-content"`
- `data-testid="code-block"`
- `data-testid="feedback-widget"`
- `data-testid="table-of-contents"`

## 🚢 Deployment

### Production Build

```bash
npm run build
npm start
```

### Docker Production

```bash
docker-compose up -d
```

### Environment Variables

See `.env.example` for all available environment variables:

- `NODE_ENV`: Environment (development/production)
- `NEXT_PUBLIC_SITE_URL`: Public site URL
- `NEXT_PUBLIC_SITE_NAME`: Site name
- `NEXT_PUBLIC_GITHUB_REPO`: GitHub repository URL

## 🎨 Customization

### Styling

Edit `tailwind.config.js` to customize:
- Colors
- Fonts
- Spacing
- Breakpoints

### Components

All components are in `src/components/` and can be customized independently.

### Content Structure

Modify `_docs/` structure to fit your needs. The system will automatically adapt.

## 🔧 Troubleshooting

### Port 3000 Already in Use

```bash
PORT=3001 npm run dev
```

### Module Not Found Errors

```bash
rm -rf node_modules package-lock.json
npm install
```

### Docker Build Fails

```bash
docker-compose down
docker-compose up --build --force-recreate
```

### Search Not Working

Ensure `/api/search-index` returns valid JSON data.

## 📚 API Documentation

The API reference is available at `/api-reference` and displays interactive documentation using Swagger UI.

To update:
1. Edit `public/openapi.json`
2. Follow OpenAPI 3.0 specification
3. Changes are reflected immediately

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- FlexSearch for the fast search library
- Swagger UI for API documentation

## 📞 Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/multi-language-documentation/issues)
- Documentation: This README
- Email: support@example.com

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
