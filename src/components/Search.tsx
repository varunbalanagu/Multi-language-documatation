'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'next-i18next'
import FlexSearch from 'flexsearch'
import { useRouter } from 'next/router'

interface SearchResult {
  slug: string
  title: string
  content: string
  version: string
}

export function Search() {
  const { t } = useTranslation('common')
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [index, setIndex] = useState<any>(null)
  const [documents, setDocuments] = useState<SearchResult[]>([])

  useEffect(() => {
    // Initialize FlexSearch index
    const searchIndex = new FlexSearch.Document({
      document: {
        id: 'slug',
        index: ['title', 'content'],
        store: ['slug', 'title', 'content', 'version'],
      },
    })

    // Load and index documents
    fetch('/api/search-index')
      .then(res => res.json())
      .then(data => {
        data.forEach((doc: SearchResult) => {
          searchIndex.add(doc)
        })
        setDocuments(data)
        setIndex(searchIndex)
      })
      .catch(() => {
        // Fallback to empty index
        setIndex(searchIndex)
        setDocuments([])
      })
  }, [router.locale])

  useEffect(() => {
    if (query.length > 1 && index) {
      const searchResults = index.search(query, { limit: 10 })
      const foundDocs: SearchResult[] = []
      
      searchResults.forEach((result: any) => {
        result.result.forEach((id: string) => {
          const doc = documents.find(d => d.slug === id)
          if (doc && !foundDocs.find(d => d.slug === doc.slug)) {
            foundDocs.push(doc)
          }
        })
      })
      
      setResults(foundDocs)
      setIsOpen(true)
    } else {
      setResults([])
      setIsOpen(false)
    }
  }, [query, index, documents])

  const navigateToResult = (result: SearchResult) => {
    router.push(`/${router.locale}/docs/${result.version}/${result.slug}`)
    setQuery('')
    setIsOpen(false)
  }

  return (
    <div className="relative flex-1 max-w-lg">
      <div className="relative">
        <input
          type="text"
          data-testid="search-input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t('search_placeholder')}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <svg
          className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div
            data-testid="search-results"
            className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-20"
          >
            {results.length > 0 ? (
              <ul>
                {results.map(result => (
                  <li key={result.slug}>
                    <button
                      onClick={() => navigateToResult(result)}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {result.title}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 truncate mt-1">
                        {result.content.substring(0, 100)}...
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {result.version}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div
                data-testid="search-no-results"
                className="px-4 py-8 text-center text-gray-500 dark:text-gray-400"
              >
                {t('no_results')}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
