export class TedParserError extends Error {
  constructor(message: string, public cause?: unknown) {
    super(message)
    this.name = 'TedParserError'
  }
}
