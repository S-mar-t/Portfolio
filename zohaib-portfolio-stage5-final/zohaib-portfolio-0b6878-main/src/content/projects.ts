/**
 * Projects shown in the "Selected Work" section, in display order.
 * To add a project, append an object to this array.
 * Leave `demoUrl` / `sourceUrl` as `null` until a real link exists.
 */
export type Project = {
  slug: string
  title: string
  summary: string
  problem: string
  steps: string[]
  stack: { name: string; role: string }[]
  image: {
    src: string
    alt: string
    width: number
    height: number
    isPlaceholder: boolean
  }
  demoUrl: string | null
  sourceUrl: string | null
}

export const projects: Project[] = [
  {
    slug: 'lead-capture-automation',
    title: 'Smart Lead Capture & Follow-up Automation',
    summary:
      'An n8n workflow that takes new form submissions, filters out duplicates, records each lead in Google Sheets, and sends notification and follow-up emails without manual work.',
    problem:
      'Leads from web forms are easy to lose track of: entries end up scattered, the same person submits twice, and follow-ups depend on someone remembering to send them.',
    steps: [
      'A visitor submits a Tally form.',
      'n8n receives the submission and checks Google Sheets for an existing entry.',
      'Duplicate leads are detected and skipped; new leads are added to the sheet.',
      'An email notification is sent so the new lead is seen right away.',
      'An automated follow-up email is sent to the lead.',
    ],
    stack: [
      { name: 'n8n', role: 'Runs the workflow and connects each step.' },
      { name: 'Tally', role: 'Collects the form submissions that start it.' },
      {
        name: 'Google Sheets',
        role: 'Records each lead and is checked for duplicates.',
      },
      {
        name: 'Email automation',
        role: 'Sends the notification and the follow-up email.',
      },
    ],
    image: {
      src: '/images/project-lead-capture.svg',
      width: 800,
      height: 470,
      alt: 'Illustrative diagram of the lead capture workflow: Tally form, n8n, Google Sheets, email',
      isPlaceholder: true,
    },
    demoUrl: null,
    sourceUrl: null,
  },
  {
    slug: 'voice-assistant',
    title: 'Python Voice Virtual Assistant',
    summary:
      'A voice-driven assistant written in Python. It listens to a spoken request, generates a reply with AI, and answers out loud using ElevenLabs text-to-speech.',
    problem:
      'A hands-on project to learn how speech recognition, AI-generated responses, and natural-sounding voice output fit together in one Python application.',
    steps: [
      'Speech recognition captures the spoken request and converts it to text.',
      'The text is sent to an AI model, which generates a response.',
      'ElevenLabs turns the response into natural-sounding audio.',
      'The assistant plays the audio reply back to the user.',
    ],
    stack: [
      {
        name: 'Python',
        role: 'The application that ties the pipeline together.',
      },
      {
        name: 'Speech recognition',
        role: 'Turns the spoken request into text.',
      },
      { name: 'AI integration', role: 'Generates a response to the request.' },
      {
        name: 'ElevenLabs',
        role: 'Converts the response into natural-sounding audio.',
      },
    ],
    image: {
      src: '/images/project-voice-assistant.svg',
      width: 800,
      height: 400,
      alt: 'Illustrative diagram of the voice assistant: speech input, Python, AI response, audio output',
      isPlaceholder: true,
    },
    demoUrl: null,
    sourceUrl: null,
  },
]
