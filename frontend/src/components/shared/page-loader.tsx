import { useTranslation } from 'react-i18next'

export function PageLoader() {
  const { t } = useTranslation()

  return (
    <main
      role="status"
      aria-label={t('loading.page')}
      className="flex min-h-screen items-center justify-center bg-background"
    >
      <div
        aria-hidden="true"
        className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary"
      />
    </main>
  )
}
