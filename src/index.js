import { buildApp } from './app.js'
import { PORT } from './config.js'

const app = await buildApp()

try {
  await app.listen({ port: PORT, host: '0.0.0.0' })
  console.log(`Fake API rodando em http://localhost:${PORT}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
