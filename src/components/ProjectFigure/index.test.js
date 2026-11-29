import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectFigure from './index'

test('local-inference telemetry toggles between PR #447 cold prompts and PR #448 concurrent streaming', async () => {
  const user = userEvent.setup()
  render(<ProjectFigure slug="local-inference" />)

  const coldButton = screen.getByRole('button', {
    name: 'PR #447 · Cold prompts',
  })
  const fairButton = screen.getByRole('button', {
    name: 'PR #448 · Concurrent stream',
  })

  expect(coldButton).toHaveAttribute('aria-pressed', 'true')
  expect(fairButton).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByText('1,238 tok/s')).toBeVisible()
  expect(screen.getByText('1,458 tok/s')).toBeVisible()

  await user.click(fairButton)

  expect(coldButton).toHaveAttribute('aria-pressed', 'false')
  expect(fairButton).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText('ExLlamaV3 PR #448')).toBeVisible()
  expect(screen.getByText('3.7 tok/s')).toBeVisible()
  expect(screen.getByText('24.8 tok/s')).toBeVisible()
})
