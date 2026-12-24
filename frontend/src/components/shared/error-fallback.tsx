import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface ErrorFallbackProps {
  onRetry: () => void
}

export function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  const { t } = useTranslation()

  return (
    <main
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground"
    >
      <h1 className="text-2xl font-semibold">
        {t('errors.general.title')}
      </h1>

      <p className="text-muted-foreground">
        {t('errors.general.description')}
      </p>

      <Button onClick={onRetry}>
        {t('errors.general.retry')}
      </Button>
    </main>
  )
}
