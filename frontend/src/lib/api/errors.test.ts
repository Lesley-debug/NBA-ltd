import { describe, expect, it } from 'vitest'
import { normalizeApiError } from './errors'

describe('API error normalisation', () => {
  it('extracts HTTP status and validation errors', () => {
    const error = Object.assign(new Error('Request failed'), {
      isAxiosError: true,
      code: 'ERR_BAD_REQUEST',
      response: {
        status: 422,
        data: {
          message: 'Validation failed.',
          errors: {
            email: ['The email address is invalid.'],
          },
        },
      },
    })

    const result = normalizeApiError(error)

    expect(result.message).toBe('Validation failed.')
    expect(result.status).toBe(422)
    expect(result.validationErrors.email).toEqual([
      'The email address is invalid.',
    ])
    expect(result.isNetworkError).toBe(false)
  })

  it('identifies network errors', () => {
    const error = Object.assign(new Error('Network Error'), {
      isAxiosError: true,
      code: 'ERR_NETWORK',
    })

    const result = normalizeApiError(error)

    expect(result.message).toBe('Network Error')
    expect(result.isNetworkError).toBe(true)
  })

  it('handles ordinary JavaScript errors', () => {
    const result = normalizeApiError(new Error('Unexpected failure'))

    expect(result.message).toBe('Unexpected failure')
    expect(result.status).toBeUndefined()
  })
})
