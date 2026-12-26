import express from  "express"
import app from "./app.js"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
dotenv.config({ path: "./config/config.env" });

const port=process.env.PORT || 5000

    connectDb()

const server = app.listen(8000, () => {
    console.log(`server is running on the port ${port}`);
});

