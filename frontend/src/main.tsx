import '@/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppErrorBoundary } from '@/app/providers/error-boundary'
import { QueryProvider } from '@/app/providers/query-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <QueryProvider>
        <TooltipProvider>
          <App />
          <Toaster />
        </TooltipProvider>
      </QueryProvider>
    </AppErrorBoundary>
  </StrictMode>,
)
