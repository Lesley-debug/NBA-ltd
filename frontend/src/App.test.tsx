import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Application shell', () => {
  it('renders the homepage through the application router', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'NBA Medical Equipment Supplies',
      }),
    ).toBeInTheDocument()
  })
})
