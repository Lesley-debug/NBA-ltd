import axios from 'axios'
import { env } from '@/app/config/env'

const csrfClient = axios.create({
  baseURL: new URL(env.apiBaseUrl).origin,
  timeout: 15000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: 'application/json',
  },
})

export async function initializeCsrfCookie(): Promise<void> {
  await csrfClient.get('/sanctum/csrf-cookie')
}
