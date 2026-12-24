import { useTranslation } from 'react-i18next'

export function HomePage() {
  const { t } = useTranslation()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-semibold">{t('app.name')}</h1>
        <p className="mt-3 text-muted-foreground">
          {t('app.foundationReady')}
        </p>
      </div>
    </main>
  )
}
