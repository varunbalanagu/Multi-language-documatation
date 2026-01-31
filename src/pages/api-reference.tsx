import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false })
import 'swagger-ui-react/swagger-ui.css'

export default function APIReference() {
  const { t } = useTranslation('common')
  const router = useRouter()

  return (
    <>
      <Head>
        <title>{t('api_reference')} - Documentation Portal</title>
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
                    href={`/${router.locale}/docs/v1/introduction`}
                    className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {t('documentation')}
                  </Link>
                  <Link
                    href={`/${router.locale}/api-reference`}
                    className="text-primary-600 dark:text-primary-400 font-medium"
                  >
                    {t('api_reference')}
                  </Link>
                </nav>
              </div>
              <div className="flex items-center gap-3">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">{t('api_reference')}</h1>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <SwaggerUI url="/openapi.json" />
          </div>
        </main>
      </div>
    </>
  )
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'en', ['common'])),
    },
    revalidate: 60,
  }
}
