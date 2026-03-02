import { fetchRawTalkDetails, fetchRawSubtitleLanguage, fetchRawTranslation } from './graphql/fetchers'
import { fetchSubtitleLinks as scrapeSubtitleLinks } from './scraper'
import { parseUrl, inferVideoQuality } from './utils'
import type {
  TedTalk,
  Language,
  Subtitle,
  GetTalkOptions,
  RawTalkDetails,
} from './types'

const DEFAULT_LANGUAGE = 'en'

function transformTalkDetails(raw: RawTalkDetails): TedTalk {
  // Extract 16x9 cover image, fallback to first available
  const coverImage =
    raw.primaryImageSet.find((img) => img.aspectRatioName === '16x9')?.url ??
    raw.primaryImageSet[0]?.url ??
    ''

  // Flatten video download nodes with quality labels
  const videoUrls = (raw.videoDownloads?.nodes ?? []).map((node) => ({
    quality: inferVideoQuality(node.url),
    url: node.url,
  }))

  // Transform subtitled downloads
  const subtitledDownloads = (raw.subtitledDownloads ?? []).map((dl) => ({
    languageCode: dl.internalLanguageCode,
    languageName: dl.languageName,
    highQualityUrl: dl.high,
    lowQualityUrl: dl.low,
  }))

  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    description: raw.description,
    publishedAt: raw.publishedAt,
    coverImage,
    audioUrl: raw.audioDownload ?? '',
    videoUrls,
    subtitledDownloads,
  }
}

export class TedParser {
  /**
   * Get talk details including video URLs, audio URL, cover image, etc.
   *
   * @param input - Full TED talk URL or slug
   * @param options - Optional settings (language defaults to 'en')
   */
  async getTalk(input: string, options?: GetTalkOptions): Promise<TedTalk> {
    const slug = parseUrl(input)
    const language = options?.language ?? DEFAULT_LANGUAGE
    const raw = await fetchRawTalkDetails(slug, language)
    return transformTalkDetails(raw)
  }

  /**
   * Get all available subtitle languages for a talk.
   *
   * @param input - Full TED talk URL or slug
   */
  async getLanguages(input: string): Promise<Language[]> {
    const slug = parseUrl(input)
    const raw = await fetchRawSubtitleLanguage(slug, DEFAULT_LANGUAGE)
    return raw.publishedSubtitleLanguages.nodes
      .map((node) => ({
        code: node.internalLanguageCode,
        name: node.englishName,
        endonym: node.endonym,
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }

  /**
   * Get subtitle content for a specific language.
   * Internally resolves the videoId by fetching talk details first.
   *
   * @param input - Full TED talk URL or slug
   * @param language - Language code (e.g. 'zh-cn', 'en', 'ja')
   */
  async getSubtitle(input: string, language: string): Promise<Subtitle> {
    const slug = parseUrl(input)
    // Need videoId for translation API
    const talk = await fetchRawTalkDetails(slug, DEFAULT_LANGUAGE)
    const raw = await fetchRawTranslation(talk.id, language)
    return {
      language: {
        code: raw.language.internalLanguageCode,
        name: raw.language.englishName,
        endonym: raw.language.endonym,
      },
      paragraphs: raw.paragraphs.map((p) => ({
        cues: p.cues.map((c) => ({
          text: c.text,
          time: c.time,
        })),
      })),
    }
  }

  /**
   * Get subtitle download links (HLS metadata) by scraping the TED page.
   *
   * @param input - Full TED talk URL or slug
   */
  async getSubtitleLinks(input: string): Promise<unknown> {
    const slug = parseUrl(input)
    return scrapeSubtitleLinks(slug)
  }
}
