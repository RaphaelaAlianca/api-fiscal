const express = require('express')
const router = express.Router()
const alertas = require('../data/alertas.json')

router.get('/', (req, res) => {
  res.json(alertas)
})

module.exports = router
