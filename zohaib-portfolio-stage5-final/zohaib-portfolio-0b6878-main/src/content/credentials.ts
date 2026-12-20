/**
 * Certifications and learning paths.
 *
 * - `status: 'earned'` cards appear under "Earned".
 * - `status: 'in-progress'` cards appear under "In progress".
 * - Only list real credentials. Cards with `isPlaceholder: true` are never shown.
 * - To add a credential, append an object below with only details you can verify;
 *   leave `date`, `badge` and `verifyUrl` as `null` until they exist.
 * - `progress` is an optional 0–100 number; leave `null` to hide the bar.
 * - `badge` is a path to an image in /public, e.g. '/images/badges/google-ai.png'.
 */
export type Credential = {
  id: string
  name: string
  issuer: string | null
  date: string | null
  badge: string | null
  verifyUrl: string | null
  status: 'earned' | 'in-progress'
  progress?: number | null
  isPlaceholder: boolean
}

export const credentials: Credential[] = [
  {
    id: 'google-ai-fundamentals',
    name: 'Google AI Fundamentals',
    issuer: 'Google',
    date: null,
    badge: null,
    verifyUrl: null,
    status: 'earned',
    isPlaceholder: false,
  },
  {
    id: 'ai-professional-badge',
    name: 'AI Professional badge',
    issuer: null,
    date: null,
    badge: null,
    verifyUrl: null,
    status: 'in-progress',
    progress: null,
    isPlaceholder: false,
  },
]
