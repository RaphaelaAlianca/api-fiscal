require('dotenv').config()
const express = require('express')
const cors = require('cors')

const empresasRoutes = require('./routes/empresas.routes')
const alertasRoutes = require('./routes/alertas.routes')
const dteRoutes = require('./routes/dte.routes')

const app = express()

app.use(cors())
app.use(express.json())

// Middleware de segurança
app.use((req, res, next) => {
  const key = req.headers.authorization
  if (key !== `Bearer ${process.env.API_KEY}`) {
    return res.status(401).json({ error: 'Não autorizado' })
  }
  next()
})

app.use('/empresas', empresasRoutes)
app.use('/alertas', alertasRoutes)
app.use('/dte', dteRoutes)

app.listen(process.env.PORT, () => {
  console.log(`🔥 API rodando na porta ${process.env.PORT}`)
})
