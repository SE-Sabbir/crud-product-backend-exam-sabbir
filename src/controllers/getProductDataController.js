const productModel = require("../models/productModel")

const productDataController =async (req , res)=>{
    const allProductData = await productModel.find()
    res.status(200).send(allProductData)
}

module.exports = productDataController