import { z } from 'zod'

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url(),
  VITE_APP_ENV: z.enum(['development', 'production', 'test']),
})

const parsedEnv = envSchema.safeParse(import.meta.env)

if (!parsedEnv.success) {
  console.error('Invalid application environment:', parsedEnv.error.flatten().fieldErrors)
  throw new Error('Application environment configuration is invalid.')
}

export const env = {
  apiBaseUrl: parsedEnv.data.VITE_API_BASE_URL.replace(/\/+$/, ''),
  appEnvironment: parsedEnv.data.VITE_APP_ENV,
  isDevelopment: parsedEnv.data.VITE_APP_ENV === 'development',
  isProduction: parsedEnv.data.VITE_APP_ENV === 'production',
} as const
