import { GraphQLClient } from 'graphql-request'

const TED_GRAPHQL_ENDPOINT = 'https://www.ted.com/graphql'

export const client = new GraphQLClient(TED_GRAPHQL_ENDPOINT)
