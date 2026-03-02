import { client } from './client'
import { GET_TALK_DETAILS, GET_SUBTITLE_LANGUAGE, GET_TRANSLATION } from './queries'
import { RawTalkDetails, RawSubtitleLanguage, RawTranslation } from '../types'
import { TedParserError } from '../error'

export async function fetchRawTalkDetails(
  slug: string,
  language: string,
): Promise<RawTalkDetails> {
  try {
    const data = await client.request<{ video: RawTalkDetails }>(
      GET_TALK_DETAILS,
      { slug, language },
    )
    return data.video
  } catch (error) {
    throw new TedParserError(`Failed to fetch talk details for "${slug}"`, error)
  }
}

export async function fetchRawSubtitleLanguage(
  slug: string,
  language: string,
): Promise<RawSubtitleLanguage> {
  try {
    const data = await client.request<{ video: RawSubtitleLanguage }>(
      GET_SUBTITLE_LANGUAGE,
      { slug, language },
    )
    return data.video
  } catch (error) {
    throw new TedParserError(`Failed to fetch subtitle languages for "${slug}"`, error)
  }
}

export async function fetchRawTranslation(
  videoId: string,
  language: string,
): Promise<RawTranslation> {
  try {
    const data = await client.request<{ translation: RawTranslation }>(
      GET_TRANSLATION,
      { videoId, language },
    )
    return data.translation
  } catch (error) {
    throw new TedParserError(`Failed to fetch translation for video "${videoId}" language "${language}"`, error)
  }
}
