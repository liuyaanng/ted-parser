// ==================== Public Types ====================

export interface TedTalk {
  id: string
  slug: string
  title: string
  description: string
  publishedAt: string
  coverImage: string
  audioUrl: string
  videoUrls: VideoUrl[]
  subtitledDownloads: SubtitledDownload[]
}

export interface VideoUrl {
  quality: string
  url: string
}

export interface SubtitledDownload {
  languageCode: string
  languageName: string
  highQualityUrl: string
  lowQualityUrl: string
}

export interface Language {
  code: string
  name: string
  endonym: string
}

export interface Subtitle {
  language: Language
  paragraphs: SubtitleParagraph[]
}

export interface SubtitleParagraph {
  cues: SubtitleCue[]
}

export interface SubtitleCue {
  text: string
  time: number
}

export interface GetTalkOptions {
  language?: string
}

// ==================== Internal Types (GraphQL raw responses) ====================

/** @internal */
export interface RawTalkDetails {
  id: string
  slug: string
  title: string
  description: string
  socialTitle: string
  socialDescription: string
  publishedAt: string
  audioDownload: string
  videoDownloads: {
    nodes: { url: string }[]
  }
  subtitledDownloads: {
    high: string
    internalLanguageCode: string
    languageName: string
    low: string
  }[]
  primaryImageSet: {
    aspectRatioName: string
    url: string
  }[]
}

/** @internal */
export interface RawSubtitleLanguage {
  id: string
  publishedSubtitleLanguages: {
    nodes: {
      endonym: string
      englishName: string
      internalLanguageCode: string
    }[]
  }
}

/** @internal */
export interface RawTranslation {
  id: string
  language: {
    endonym: string
    englishName: string
    id: string
    internalLanguageCode: string
    rtl: boolean
  }
  paragraphs: {
    cues: {
      text: string
      time: number
    }[]
  }[]
}
