import * as cheerio from 'cheerio'
import { TedParserError } from './error'

/**
 * Fetch subtitle download links from a TED talk page by scraping the __NEXT_DATA__ script.
 * Returns the HLS metadata subtitle links.
 */
export async function fetchSubtitleLinks(slug: string): Promise<unknown> {
  try {
    const url = `https://www.ted.com/talks/${slug}`
    const response = await fetch(url)

    if (!response.ok) {
      throw new TedParserError(`Failed to fetch TED page: HTTP ${response.status}`)
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    const nextDataScript = $('script#__NEXT_DATA__')
    if (!nextDataScript.length) {
      throw new TedParserError('Could not find __NEXT_DATA__ script on TED page')
    }

    const nextDataContent = nextDataScript.html()?.trim()
    if (!nextDataContent) {
      throw new TedParserError('__NEXT_DATA__ script is empty')
    }

    const nextData = JSON.parse(nextDataContent)
    const playerData = JSON.parse(nextData.props.pageProps.videoData.playerData)
    const subtitlesMetaDataUrl = playerData.resources.hls.metadata

    const subtitleResponse = await fetch(subtitlesMetaDataUrl)
    if (!subtitleResponse.ok) {
      throw new TedParserError(`Failed to fetch subtitle metadata: HTTP ${subtitleResponse.status}`)
    }

    return await subtitleResponse.json()
  } catch (error) {
    if (error instanceof TedParserError) {
      throw error
    }
    throw new TedParserError(`Failed to scrape subtitle links for "${slug}"`, error)
  }
}
