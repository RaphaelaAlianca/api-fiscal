require('dotenv').config()
const express = require('express')
const cors = require('cors')

const empresasRoutes = require('./routes/empresas.routes')
const alertasRoutes = require('./routes/alertas.routes')
const dteRoutes = require('./routes/dte.routes')

const app = express()

app.use(cors())
app.use(express.json())

/**
 * ✅ HEALTH CHECK (SEM AUTH)
 */
app.get('/healthz', (req, res) => {
  res.json({ status: 'ok' })
})

/**
 * 🔐 AUTH VIA x-api-key
 */
app.use((req, res, next) => {
  const apiKey = req.headers['x-api-key']

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Não autorizado' })
  }

  next()
})

/**
 * 🔒 ROTAS PROTEGIDAS
 */
app.use('/empresas', empresasRoutes)
app.use('/alertas', alertasRoutes)
app.use('/dte', dteRoutes)

const PORT = process.env.PORT || 3333
app.listen(PORT, () => {
  console.log(`🔥 API rodando na porta ${PORT}`)
})
