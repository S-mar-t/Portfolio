/**
 * Personal details used across the site.
 *
 * Any value set to `null` is shown on the site as "coming soon" instead of a
 * broken link. Replace `null` with the real value to publish it.
 */
export const site = {
  name: 'Zohaib Ahmed',
  headline: 'Computer Engineering Student | AI & Automation Enthusiast',
  url: 'https://zohaib-portfolio-0b6878.netlify.app',
  /** e.g. 'name@example.com' */
  email: null as string | null,
  /** e.g. 'https://www.linkedin.com/in/your-handle' */
  linkedin: 'https://www.linkedin.com/in/zohaib-ahmed-727b98391' as
    string | null,
  /** e.g. 'https://github.com/your-handle' */
  github: null as string | null,
  /** Path to a photo in /public, e.g. '/images/zohaib.jpg' (portrait 4:5, at least 800×1000). */
  photo: null as string | null,
}
