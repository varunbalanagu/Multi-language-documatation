import { GetStaticPaths, GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getAllDocs, getDocBySlug, getAllDocSlugs, DocMetadata, DocContent } from '@/lib/docs'
import { markdownToHtml, extractHeadings } from '@/lib/markdown'
import { Sidebar } from '@/components/Sidebar'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { VersionSelector } from '@/components/VersionSelector'
import { TableOfContents } from '@/components/TableOfContents'
import { FeedbackWidget } from '@/components/FeedbackWidget'
import { Search } from '@/components/Search'

interface DocPageProps {
  doc: DocContent
  htmlContent: string
  headings: Array<{ id: string; text: string; level: number }>
  allDocs: DocMetadata[]
}

export default function DocPage({ doc, htmlContent, headings, allDocs }: DocPageProps) {
  const { t } = useTranslation('common')
  const router = useRouter()

  if (!doc) {
    return <div>{t('documentation')} not found</div>
  }

  // Add IDs to headings in the HTML content
  const contentWithIds = htmlContent.replace(
    /<h([1-6])>(.+?)<\/h\1>/g,
    (match, level, text) => {
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      return `<h${level} id="${id}">${text}</h${level}>`
    }
  )

  // Process code blocks
  const processedContent = contentWithIds.replace(
    /<pre><code(?: class="language-(\w+)")?>([\s\S]*?)<\/code><\/pre>/g,
    (match, language, code) => {
      const decodedCode = code
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&')

      return `
        <div data-testid="code-block" class="relative group my-4">
          <button
            data-testid="copy-code-button"
            onclick="navigator.clipboard.writeText(this.nextElementSibling.textContent.trim())"
            class="absolute right-2 top-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ${t('copy_code')}
          </button>
          <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto"><code${language ? ` class="language-${language}"` : ''}>${code}</code></pre>
        </div>
      `
    }
  )

  const editUrl = `${process.env.NEXT_PUBLIC_GITHUB_REPO || 'https://github.com/yourusername/repo'}/edit/main/_docs/${doc.locale}/${doc.version}/${doc.slug}.md`

  return (
    <>
      <Head>
        <title>{doc.title} - Documentation Portal</title>
        <meta name="description" content={doc.description} />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-900">
        <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-8">
                <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
                  {t('documentation')}
                </Link>
                <nav className="hidden md:flex gap-6">
                  <Link
                    href={`/${router.locale}/docs/${doc.version}/introduction`}
                    className="text-primary-600 dark:text-primary-400 font-medium"
                  >
                    {t('documentation')}
                  </Link>
                  <Link
                    href={`/${router.locale}/api-reference`}
                    className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {t('api_reference')}
                  </Link>
                </nav>
              </div>
              <div className="flex items-center gap-3">
                <Search />
                <VersionSelector />
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            <Sidebar docs={allDocs} />

            <main className="flex-1 ml-64 py-8 max-w-4xl">
              <article>
                <h1 className="text-4xl font-bold mb-4">{doc.title}</h1>
                <div
                  data-testid="doc-content"
                  className="prose dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: processedContent }}
                />

                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                  <a
                    href={editUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {t('edit_page')} →
                  </a>
                </div>

                <FeedbackWidget />
              </article>
            </main>

            <aside className="hidden xl:block w-64 py-8">
              <TableOfContents headings={headings} />
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllDocSlugs()
  
  const paths = slugs.map(({ locale, version, slug }) => ({
    params: { version, slug: [slug] },
    locale,
  }))

  return {
    paths,
    fallback: 'blocking',
  }
}

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const version = params?.version as string
  const slugArray = params?.slug as string[]
  const slug = slugArray[0]
  const userLocale = locale || 'en'

  const doc = getDocBySlug(userLocale, version, slug)

  if (!doc) {
    return {
      notFound: true,
      revalidate: 60,
    }
  }

  const htmlContent = await markdownToHtml(doc.content)
  const headings = extractHeadings(doc.content)
  const allDocs = getAllDocs(userLocale, version)

  return {
    props: {
      doc,
      htmlContent,
      headings,
      allDocs,
      ...(await serverSideTranslations(userLocale, ['common'])),
    },
    revalidate: 60,
  }
}
