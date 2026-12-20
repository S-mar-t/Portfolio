import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from './contact-form'

async function fillAndSubmit() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Name'), 'Ada')
  await user.type(screen.getByLabelText('Email'), 'ada@example.com')
  await user.type(screen.getByLabelText('Message'), 'Hello')
  await user.click(screen.getByRole('button', { name: 'Send message' }))
  return user
}

afterEach(() => vi.unstubAllGlobals())

describe('ContactForm', () => {
  it('posts URL-encoded fields to the registration path and confirms success', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response('<p>ok</p>', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm />)
    await fillAndSubmit()

    expect(await screen.findByRole('status')).toHaveTextContent(
      'your message was received',
    )
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/contact-form.html')
    const body = new URLSearchParams(init.body)
    expect(body.get('form-name')).toBe('contact')
    expect(body.get('email')).toBe('ada@example.com')
    expect(body.get('message')).toBe('Hello')
  })

  it.each([
    [
      'an HTTP error',
      () => Promise.resolve(new Response('no', { status: 500 })),
    ],
    ['a network failure', () => Promise.reject(new TypeError('offline'))],
    [
      'the unprocessed registration page',
      () =>
        Promise.resolve(
          new Response('<form data-netlify="true"></form>', { status: 200 }),
        ),
    ],
  ])('shows an error and keeps input on %s', async (_label, impl) => {
    vi.stubGlobal('fetch', vi.fn(impl))
    render(<ContactForm />)
    await fillAndSubmit()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'could not be sent',
    )
    expect(screen.getByLabelText('Message')).toHaveValue('Hello')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('prevents duplicate submissions while sending', async () => {
    let resolve: (r: Response) => void = () => {}
    const fetchMock = vi.fn(() => new Promise<Response>((r) => (resolve = r)))
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm />)
    const user = await fillAndSubmit()

    const button = screen.getByRole('button', { name: 'Sending…' })
    expect(button).toBeDisabled()
    await user.click(button)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    resolve(new Response('ok', { status: 200 }))
    expect(await screen.findByRole('status')).toBeInTheDocument()
  })
})
