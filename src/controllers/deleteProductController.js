const { ObjectId } = require("bson");
const productModel = require("../models/productModel");

const deleteProductController = async (req , res)=>{
    const {removeproductid} = req.body

   await productModel.deleteOne({productId:removeproductid})
    res.status(200).send('this is delet')
}

module.exports = deleteProductController