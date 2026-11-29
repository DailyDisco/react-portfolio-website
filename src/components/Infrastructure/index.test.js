import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Infrastructure from './index'

test('renders all three merged PRs and active open upstream PRs without closed Maya links', () => {
  render(
    <MemoryRouter>
      <Infrastructure />
    </MemoryRouter>
  )

  for (const [label, href] of [
    ['Merged PR #447', 'https://github.com/turboderp-org/exllamav3/pull/447'],
    ['Merged PR #448', 'https://github.com/turboderp-org/exllamav3/pull/448'],
    ['Merged PR #493', 'https://github.com/theroyallab/tabbyAPI/pull/493'],
  ]) {
    const link = screen.getByRole('link', { name: new RegExp(label) })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }

  for (const [repoTag, href] of [
    ['ExLlamaV3 #616', 'https://github.com/turboderp-org/exllamav3/pull/616'],
    ['ExLlamaV3 #607', 'https://github.com/turboderp-org/exllamav3/pull/607'],
    ['TabbyAPI #526', 'https://github.com/theroyallab/tabbyAPI/pull/526'],
    [
      'Hermes Agent #159347',
      'https://github.com/NousResearch/hermes-agent/pull/159347',
    ],
    [
      'Hermes Agent #145397',
      'https://github.com/NousResearch/hermes-agent/pull/145397',
    ],
    [
      'Hermes Agent #136021',
      'https://github.com/NousResearch/hermes-agent/pull/136021',
    ],
  ]) {
    const link = screen.getByRole('link', { name: new RegExp(repoTag) })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }

  expect(screen.queryByText(/Maya: prompt pipelining/)).not.toBeInTheDocument()
  expect(screen.queryByText(/Maya: resumable reads/)).not.toBeInTheDocument()
})
