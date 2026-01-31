---
title: Installation
description: How to install and set up the project
---

# Installation

This guide will walk you through installing and configuring the project.

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18.x or later
- npm or yarn package manager
- Git

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/project.git
cd project
```

### 2. Install Dependencies

Using npm:

```bash
npm install
```

Using yarn:

```bash
yarn install
```

### 3. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=My Documentation
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Docker Installation

For a containerized setup:

```bash
docker-compose up --build
```

## Verification

To verify the installation:

1. Open your browser to `http://localhost:3000`
2. You should see the documentation homepage
3. Try navigating between pages
4. Test the search functionality

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can change it:

```bash
PORT=3001 npm run dev
```

### Module Not Found

If you encounter module errors, try:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- Configure your [Settings](settings)
- Learn about [Core Concepts](core-concepts)
