const productModel = require("../models/productModel");

const updateProductController = async (req, res) => {
  try {
    const {
      updateId,
      updateproductName,
      updateproductAdder,
      updateproductImage,
    } = req.body;

    if (!updateId) return res.status(404).send("update Id required");

     const updateProduct = await productModel.findOneAndUpdate(
      { productId: updateId },
      {
        productName: updateproductName,
        productAdder: updateproductAdder,
        productImage: updateproductImage,
      },
      { new: true }
    );
    if(!updateProduct){
        return res.status(404).send('No product found')
    }
    res.status(200).send("product Info updated successful");
  } catch (err) {
    res.status(500).send(err);
  }
};

module.exports = updateProductController;
