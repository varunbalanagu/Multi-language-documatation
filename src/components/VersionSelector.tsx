'use client'

import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'
import { useState } from 'react'

const versions = ['v1', 'v2', 'v3']

export function VersionSelector() {
  const router = useRouter()
  const { t } = useTranslation('common')
  const [isOpen, setIsOpen] = useState(false)

  const currentVersion = (router.query.version as string) || 'v1'

  const switchVersion = (version: string) => {
    const newPath = router.asPath.replace(`/${currentVersion}/`, `/${version}/`)
    router.push(newPath)
    setIsOpen(false)
  }

  return (
    <div className="relative" data-testid="version-selector">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <span className="text-sm font-medium">{currentVersion}</span>
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-20">
            {versions.map(version => (
              <button
                key={version}
                data-testid={`version-option-${version}`}
                onClick={() => switchVersion(version)}
                className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg ${
                  version === currentVersion ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' : ''
                }`}
              >
                {version}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
