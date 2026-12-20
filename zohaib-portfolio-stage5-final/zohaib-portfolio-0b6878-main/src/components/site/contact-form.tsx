import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type State = 'idle' | 'pending' | 'success' | 'error'

export function ContactForm() {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      const isUnprocessedRegistration = /\bdata-netlify\s*=/i.test(
        await response.text(),
      )
      if (isUnprocessedRegistration)
        throw new Error('Form handling is unavailable')
      form.reset()
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center rounded-2xl border border-border bg-card p-8"
      >
        <CheckCircle2 className="size-6 text-brand" aria-hidden="true" />
        <p className="mt-4 text-lg font-medium">
          Thanks — your message was received.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          I&apos;ll get back to you as soon as I can.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setState('idle')}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-2xl border border-border bg-card p-6 shadow-[0_24px_60px_-40px_color-mix(in_oklab,var(--brand)_40%,transparent)] sm:p-8"
    >
      <h3 className="mb-6 text-lg font-semibold tracking-tight">
        Send a message
      </h3>
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this field empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="grid gap-5">
        <legend className="sr-only">Contact details and message</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              className="h-11 bg-background/60 dark:bg-background/60"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="h-11 bg-background/60 dark:bg-background/60"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            maxLength={2000}
            rows={5}
            className="min-h-32 resize-y bg-background/60 dark:bg-background/60"
          />
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            All fields are required.
          </p>
          <Button type="submit" size="lg" className="h-11 px-6">
            {state === 'pending' ? 'Sending…' : 'Send message'}
          </Button>
        </div>
        {state === 'error' ? (
          <p role="alert" className="text-sm text-destructive">
            Your message could not be sent. Your details are still here — please
            try again in a moment.
          </p>
        ) : null}
      </fieldset>
    </form>
  )
}
