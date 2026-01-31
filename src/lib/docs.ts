import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const docsDirectory = path.join(process.cwd(), '_docs')

export interface DocMetadata {
  slug: string
  title: string
  description: string
  locale: string
  version: string
}

export interface DocContent extends DocMetadata {
  content: string
}

export function getAllDocs(locale: string, version: string): DocMetadata[] {
  const versionPath = path.join(docsDirectory, locale, version)
  
  if (!fs.existsSync(versionPath)) {
    return []
  }

  const fileNames = fs.readdirSync(versionPath)
  const docs = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(versionPath, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        locale,
        version,
      }
    })

  return docs
}

export function getDocBySlug(
  locale: string,
  version: string,
  slug: string
): DocContent | null {
  try {
    const fullPath = path.join(docsDirectory, locale, version, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      locale,
      version,
      content,
    }
  } catch {
    return null
  }
}

export function getAllDocSlugs(): Array<{
  locale: string
  version: string
  slug: string
}> {
  const slugs: Array<{ locale: string; version: string; slug: string }> = []
  const locales = ['en', 'es', 'fr', 'de']
  const versions = ['v1', 'v2', 'v3']

  for (const locale of locales) {
    for (const version of versions) {
      const versionPath = path.join(docsDirectory, locale, version)
      
      if (fs.existsSync(versionPath)) {
        const files = fs.readdirSync(versionPath)
        files.forEach(file => {
          if (file.endsWith('.md')) {
            slugs.push({
              locale,
              version,
              slug: file.replace(/\.md$/, ''),
            })
          }
        })
      }
    }
  }

  return slugs
}
