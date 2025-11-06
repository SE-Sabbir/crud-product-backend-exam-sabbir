const express = require('express')
const uploadProductController = require('../../controllers/createProductController')
const updateProductController = require('../../controllers/updateProductController')
const productDataController = require('../../controllers/getProductDataController')
const deleteProductController = require('../../controllers/deleteProductController')
const productRoute = express.Router()

productRoute.post('/uploadproduct' , uploadProductController)
productRoute.post('/updateproduct' , updateProductController)
productRoute.get('/allproduct' , productDataController)
productRoute.post('/deleteProduct' , deleteProductController)

module.exports = productRoute