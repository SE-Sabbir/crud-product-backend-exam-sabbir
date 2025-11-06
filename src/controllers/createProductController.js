const productModel = require("../models/productModel")

const uploadProductController = async (req ,res)=>{
    try{
        const {productId,productName , productAdder , productImage} = req.body
        if(!productId) return res.status(404).send('product Id required')
        if(!productName) return res.status(404).send('product Name required')
        if(!productAdder) return res.status(404).send('product AdderName required')
        if(!productImage) return res.status(404).send('product Image required')

            await new productModel({
                productId , productName , productAdder , productImage
            }).save()



        res.send('product add to web')
    }
    catch(err){
        res.status(500).send(err)
    }
}

module.exports = uploadProductController