import express from "express"
import { getAllProducts,getSingleProduct,createProduct } from "../controller/productController.js";

const router=express.Router();
router.get("/products",getAllProducts)
router.get("/product/:id",getSingleProduct)
router.post("/product/new",createProduct)

// app.route("/products/:id")
//     .get(getProduct)
//     .put(updateProduct)
//     .delete(deleteProduct);
export default router
