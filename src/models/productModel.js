const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productId:{
        type:String,
        required:true
    },
    productName:{
        type:String,
        required:true
    },
    productAdder:{
        type:String,
        required:true
    },
    productImage:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model('product' , productSchema)