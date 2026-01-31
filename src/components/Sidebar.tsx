'use client'

import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'
import { DocMetadata } from '@/lib/docs'
import { useState } from 'react'

interface SidebarProps {
  docs: DocMetadata[]
}

export function Sidebar({ docs }: SidebarProps) {
  const router = useRouter()
  const { t } = useTranslation('common')
  const [isCollapsed, setIsCollapsed] = useState(false)

  const currentSlug = router.query.slug

  return (
    <aside
      data-testid="sidebar"
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 overflow-y-auto ${
        isCollapsed ? 'w-0' : 'w-64'
      }`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-4 w-6 h-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center"
      >
        <svg
          className={`w-4 h-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </button>

      {!isCollapsed && (
        <nav className="p-4">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-3">
            {t('documentation')}
          </h3>
          <ul className="space-y-1">
            {docs.map(doc => (
              <li key={doc.slug}>
                <Link
                  href={`/${router.locale}/docs/${doc.version}/${doc.slug}`}
                  data-testid={`sidebar-nav-link-${doc.slug}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentSlug === doc.slug
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  )
}
