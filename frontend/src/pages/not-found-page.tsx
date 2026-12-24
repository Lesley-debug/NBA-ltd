import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-foreground">
      <h1 className="text-4xl font-bold">404</h1>
      <p>{t('errors.notFound.title')}</p>
      <p className="text-muted-foreground">
        {t('errors.notFound.description')}
      </p>
      <Link to="/" className="text-primary underline underline-offset-4">
        {t('errors.notFound.backHome')}
      </Link>
    </main>
  )
}
