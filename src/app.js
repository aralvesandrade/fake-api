import Fastify from 'fastify'
import cors from '@fastify/cors'
import healthRoutes from './routes/health.js'
import usersRoutes from './routes/fake/users.js'
import companiesRoutes from './routes/fake/companies.js'
import productsRoutes from './routes/fake/products.js'
import addressesRoutes from './routes/fake/addresses.js'

export async function buildApp() {
  const app = Fastify({ logger: true })

  await app.register(cors, { origin: true })

  await app.register(healthRoutes)
  await app.register(usersRoutes, { prefix: '/fake' })
  await app.register(companiesRoutes, { prefix: '/fake' })
  await app.register(productsRoutes, { prefix: '/fake' })
  await app.register(addressesRoutes, { prefix: '/fake' })

  app.setNotFoundHandler((request, reply) => {
    reply.status(404).send({
      statusCode: 404,
      error: 'Not Found',
      message: `Rota não encontrada: ${request.method} ${request.url}`,
    })
  })

  return app
}
