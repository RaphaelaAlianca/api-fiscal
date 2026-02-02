const express = require('express')
const router = express.Router()
const empresas = require('../data/empresas.json')

router.get('/', (req, res) => {
  res.json(empresas)
})

module.exports = router
