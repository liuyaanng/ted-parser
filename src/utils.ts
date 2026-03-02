import { TedParserError } from './error'

/**
 * Extract slug from a TED talk URL or return the input if it's already a slug.
 *
 * Supports:
 * - https://www.ted.com/talks/slug_name
 * - https://www.ted.com/talks/slug_name?language=en
 * - slug_name (passed through directly)
 */
export function parseUrl(input: string): string {
  const trimmed = input.trim()

  if (!trimmed) {
    throw new TedParserError('Input URL or slug cannot be empty')
  }

  // If it looks like a URL, extract the slug
  if (trimmed.includes('ted.com/talks/')) {
    try {
      const url = new URL(trimmed)
      const pathParts = url.pathname.split('/')
      const talksIndex = pathParts.indexOf('talks')
      if (talksIndex !== -1 && pathParts[talksIndex + 1]) {
        return pathParts[talksIndex + 1]
      }
    } catch {
      // Not a valid URL, try regex fallback
      const match = trimmed.match(/ted\.com\/talks\/([^/?#]+)/)
      if (match) {
        return match[1]
      }
    }
    throw new TedParserError(`Cannot extract slug from URL: ${trimmed}`)
  }

  // Treat as raw slug
  return trimmed
}

const VIDEO_QUALITY_MAP: Record<string, string> = {
  '5000k': 'high',
  '1200k': 'medium',
  '600k': 'medium-low',
  '180k': 'low',
}

/**
 * Infer video quality label from the URL.
 */
export function inferVideoQuality(url: string): string {
  for (const [key, label] of Object.entries(VIDEO_QUALITY_MAP)) {
    if (url.includes(key)) {
      return label
    }
  }
  return 'unknown'
}
