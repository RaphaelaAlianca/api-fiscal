const express = require('express')
const router = express.Router()
const dte = require('../data/dte.json')

router.get('/', (req, res) => {
  res.json(dte)
})

module.exports = router
