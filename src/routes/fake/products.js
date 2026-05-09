import { generateProducts } from '../../services/fakerService.js'

const querySchema = {
  type: 'object',
  properties: {
    count: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
  },
}

export default async function productsRoutes(app) {
  app.get('/products', { schema: { querystring: querySchema } }, async (request) => {
    const { count } = request.query
    return generateProducts(count)
  })
}
