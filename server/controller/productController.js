// import Product from "../models/productModel.js";

// export const createProducts = async (req, res) => {
//     try {
//         console.log(req.body);

//         const product = await Product.create(req.body);

//         res.status(201).json({
//             success: true,
//             product
//         });

//     } catch (error) {
//         res.status(400).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// export const getAllProducts = async(req, res) => {
//      const products=await Product.find();
//     res.status(200).json({
//         success: true,
//         products
//     });
// };

// export const getSingleProduct = (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: "Single Product"
//     });
// };

import Product from "../models/productModel.js";

// Create Product
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Products
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Product
export const getSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};