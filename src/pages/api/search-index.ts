import type { NextApiRequest, NextApiResponse } from 'next'
import { getAllDocSlugs, getDocBySlug } from '@/lib/docs'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const slugs = getAllDocSlugs()
    const documents = slugs.map(({ locale, version, slug }) => {
      const doc = getDocBySlug(locale, version, slug)
      if (!doc) return null

      return {
        slug: `${locale}-${version}-${slug}`,
        title: doc.title,
        content: doc.content,
        version,
        locale,
      }
    }).filter(Boolean)

    res.status(200).json(documents)
  } catch (error) {
    res.status(500).json({ error: 'Failed to load search index' })
  }
}
