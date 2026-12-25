// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App.jsx'

const heading = (name) => screen.queryByRole('heading', { level: 3, name })
const bodyPart = (name) => document.querySelector(`.body-map .organ--${name}`)

beforeEach(() => {
  // jsdom has no layout, so it does not provide scrollIntoView.
  Element.prototype.scrollIntoView = vi.fn()
  render(<App />)
})
afterEach(cleanup)

describe('App', () => {
  it('shows an organ when it is clicked on the body', () => {
    fireEvent.click(bodyPart('kidneys'))
    expect(heading('Kidneys')).not.toBeNull()
    expect(heading('Heart')).toBeNull()
  })

  it('offers the same organs as ordinary buttons', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Lungs' }))
    expect(heading('Lungs')).not.toBeNull()
  })

  it('goes from an organ to its doctors', () => {
    fireEvent.click(bodyPart('teeth'))
    fireEvent.click(screen.getByRole('button', { name: 'See how to become one' }))
    expect(screen.getByRole('status').textContent).toBe('Showing 2 of 12 doctors')
    expect(heading('Dentist')).not.toBeNull()
  })

  it('links every book to its official page', () => {
    const link = screen.getByRole('link', { name: 'Read Microbiology for free' })
    expect(link.getAttribute('href')).toBe('https://openstax.org/details/books/microbiology')
  })

  it('explains an empty result and can clear the filters', () => {
    fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'zzz' } })
    expect(screen.getByText(/No doctor matches/)).not.toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('status').textContent).toBe('Showing 12 of 12 doctors')
  })
})
