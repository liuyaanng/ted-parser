import { gql } from 'graphql-request'

export const GET_TALK_DETAILS = gql`
  query getTalkDetails($slug: String!, $language: String!) {
    video(slug: $slug, language: $language) {
      id
      slug
      title
      description
      socialTitle
      socialDescription
      publishedAt
      audioDownload
      videoDownloads {
        nodes {
          url
        }
      }
      subtitledDownloads {
        high
        internalLanguageCode
        languageName
        low
      }
      primaryImageSet {
        aspectRatioName
        url
      }
    }
  }
`

export const GET_SUBTITLE_LANGUAGE = gql`
  query getSubtitleLanguages($slug: String!, $language: String!) {
    video(slug: $slug, language: $language) {
      id
      publishedSubtitleLanguages {
        nodes {
          endonym
          englishName
          internalLanguageCode
        }
      }
    }
  }
`

export const GET_TRANSLATION = gql`
  query getSubtitleParagraphs($videoId: ID!, $language: String!) {
    translation(videoId: $videoId, language: $language) {
      id
      language {
        endonym
        englishName
        id
        internalLanguageCode
        rtl
      }
      paragraphs {
        cues {
          text
          time
        }
      }
    }
  }
`
