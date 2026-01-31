'use client'

import { useState } from 'react'
import { useTranslation } from 'next-i18next'
import toast, { Toaster } from 'react-hot-toast'

export function FeedbackWidget() {
  const { t } = useTranslation('common')
  const [feedback, setFeedback] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (feedback.trim()) {
      // Simulate feedback submission
      setShowSuccess(true)
      toast.success(t('feedback_success'))
      setFeedback('')
      setTimeout(() => setShowSuccess(false), 3000)
    }
  }

  return (
    <>
      <Toaster position="bottom-right" />
      <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-3">{t('feedback')}</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            data-testid="feedback-input"
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            placeholder={t('feedback_placeholder')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            rows={3}
          />
          <button
            type="submit"
            data-testid="feedback-submit"
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            {t('feedback_submit')}
          </button>
        </form>
        {showSuccess && (
          <div
            data-testid="feedback-success-message"
            className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-lg"
          >
            {t('feedback_success')}
          </div>
        )}
      </div>
    </>
  )
}
