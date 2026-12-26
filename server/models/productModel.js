import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true,
    },

    description:{
        type: String,
        required: [true, "Please enter product description"],
        trim: true,
    },

    price: {
        type: Number,
        required: [true, "Please enter product price"],
        max: [9999999, "Price cannot exceed 7 digits"],
        min: [0,"Price cannot be negative"],
    },

    ratings: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },

    image: [
        {
        public_id: {
                type: String,
                required: true,
            },
            url: {
                type: String,
                required: true,
            },
        }
    ],

    category: {
        type: String,
        required: [true, "Please enter product category"],
        trim: true,
    },

    stock: {
        type: Number,
        required: [true, "Please enter product stock"],
        max: [99999, "Stock cannot exceed 5 digits"],
        min: [0, "Stock cannot be negative"],
        default: 1,
    },

    numOfReviews: {
        type: Number,
        default: 0,
    },

    reviews: [
        {
            name: {
                type: String,
                required: true,
            },
            rating: {
                type: Number,
                required: true,
                min: 1,
                max: 5,
            },
            comment: {
                type: String,
                required: true,
            },
        }
    ],

    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Product = mongoose.model("Product", productSchema);

export default Product;