import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Application shell', () => {
  it('renders the main application container', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})
