import axios from 'axios'

interface ApiErrorResponse {
  message?: unknown
  errors?: unknown
}

export type ValidationErrors = Record<string, string[]>

export class ApiError extends Error {
  readonly status?: number
  readonly code?: string
  readonly validationErrors: ValidationErrors
  readonly isNetworkError: boolean

  constructor(
    message: string,
    status?: number,
    code?: string,
    validationErrors: ValidationErrors = {},
    isNetworkError = false,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.validationErrors = validationErrors
    this.isNetworkError = isNetworkError
  }
}

function parseValidationErrors(value: unknown): ValidationErrors {
  if (!value || typeof value !== 'object') {
    return {}
  }

  return Object.fromEntries(
    Object.entries(value).flatMap(([field, messages]) => {
      if (!Array.isArray(messages)) return []

      const validMessages = messages.filter(
        (message): message is string => typeof message === 'string',
      )

      return validMessages.length > 0 ? [[field, validMessages]] : []
    }),
  )
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return new ApiError(
      error instanceof Error ? error.message : 'An unexpected error occurred.',
    )
  }

  const response = error.response
  const data = response?.data

  const message =
    typeof data?.message === 'string'
      ? data.message
      : response
        ? `Request failed with status ${response.status}.`
        : error.message || 'Unable to reach the server. Check your connection.'

  return new ApiError(
    message,
    response?.status,
    error.code,
    parseValidationErrors(data?.errors),
    !response,
  )
}
