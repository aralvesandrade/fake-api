import { generateAddresses } from '../../services/fakerService.js'

const querySchema = {
  type: 'object',
  properties: {
    count: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
  },
}

export default async function addressesRoutes(app) {
  app.get('/addresses', { schema: { querystring: querySchema } }, async (request) => {
    const { count } = request.query
    return generateAddresses(count)
  })
}
