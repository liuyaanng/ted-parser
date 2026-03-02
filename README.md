# ted-parser

Parse TED talk details, subtitles, and translations from TED.com URLs.

## Install

```bash
npm install ted-parser
```

## Usage

```ts
import { TedParser } from 'ted-parser'

const parser = new TedParser()
```

### Get Talk Details

```ts
const talk = await parser.getTalk('https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity')

// {
//   id: '66',
//   slug: 'sir_ken_robinson_do_schools_kill_creativity',
//   title: 'Do schools kill creativity?',
//   description: '...',
//   publishedAt: '2006-06-27T00:00:00.000Z',
//   coverImage: 'https://...',
//   audioUrl: 'https://...',
//   videoUrls: [
//     { quality: 'high', url: 'https://...' },
//     { quality: 'medium', url: 'https://...' },
//     { quality: 'low', url: 'https://...' }
//   ],
//   subtitledDownloads: [
//     { languageCode: 'zh-cn', languageName: 'Chinese, Simplified', highQualityUrl: '...', lowQualityUrl: '...' }
//   ]
// }
```

Specify language to get localized title and description:

```ts
const talk = await parser.getTalk(url, { language: 'zh-cn' })
```

### Get Available Subtitle Languages

```ts
const languages = await parser.getLanguages('https://www.ted.com/talks/...')

// [
//   { code: 'zh-cn', name: 'Chinese, Simplified', endonym: '中文 (简体)' },
//   { code: 'en', name: 'English', endonym: 'English' },
//   ...
// ]
```

### Get Subtitle Content

```ts
const subtitle = await parser.getSubtitle('https://www.ted.com/talks/...', 'zh-cn')

// {
//   language: { code: 'zh-cn', name: 'Chinese, Simplified', endonym: '中文 (简体)' },
//   paragraphs: [
//     { cues: [{ text: '早上好...', time: 0 }, ...] },
//     ...
//   ]
// }
```

### Get Subtitle Download Links

```ts
const links = await parser.getSubtitleLinks('https://www.ted.com/talks/...')
```

## Input Format

All methods accept either a full TED URL or a slug:

```ts
// Both work
await parser.getTalk('https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity')
await parser.getTalk('sir_ken_robinson_do_schools_kill_creativity')
```

## Error Handling

```ts
import { TedParser, TedParserError } from 'ted-parser'

try {
  const talk = await parser.getTalk('https://www.ted.com/talks/...')
} catch (error) {
  if (error instanceof TedParserError) {
    console.error('Parser error:', error.message)
  }
}
```

## Types

All types are exported for use in TypeScript:

```ts
import type {
  TedTalk,
  VideoUrl,
  SubtitledDownload,
  Language,
  Subtitle,
  SubtitleParagraph,
  SubtitleCue,
} from 'ted-parser'
```

## License

MIT
