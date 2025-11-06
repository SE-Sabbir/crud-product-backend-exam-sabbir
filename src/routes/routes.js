const express = require('express')
const productRoute = require('./api/productApi')
const route = express.Router()

route.use('/product' , productRoute)

module.exports = route