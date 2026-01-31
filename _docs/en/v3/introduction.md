---
title: Introduction (v3)
description: Getting started with version 3
---

# Introduction - Version 3

Welcome to version 3! This is our latest and most advanced version yet.

## What's New in v3?

Version 3 represents a major evolution:

- **AI-Powered Search** for intelligent results
- **Real-time Collaboration** features
- **Advanced Analytics** dashboard
- **API v3** with GraphQL support

## Breaking Changes

⚠️ Version 3 includes breaking changes. Please review the migration guide carefully.

### Key Changes

1. **New API Format**: RESTful API replaced with GraphQL
2. **Auth System**: OAuth 2.0 now required
3. **Configuration**: New config file format

## Quick Start

```bash
git clone https://github.com/yourusername/project.git
npm install
npm run dev
```

## Architecture

Version 3 uses a modern microservices architecture:

```typescript
// New v3 API client
import { createClient } from '@project/v3-client'

const client = createClient({
  endpoint: 'https://api.example.com/graphql',
  auth: { token: 'your-token' }
})
```

## Migration Path

### From v2 to v3

```bash
# Install migration tool
npm install -g @project/migrate

# Run migration
migrate v2-to-v3
```

### From v1 to v3

We recommend migrating to v2 first, then to v3.

## Next Steps

- Read the [v3 Migration Guide](migration-guide)
- Explore [New Features](new-features)
- Check [Breaking Changes](breaking-changes)
