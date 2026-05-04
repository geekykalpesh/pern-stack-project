// const express = require("express");

import express from "express"; 
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import {sql} from "./config/db.js"
import productRoutes from "./routes/productRoutes.js"
const app =express();
const PORT=process.env.PORT||3000;

app.use(express.json());
app.use(cors()); 
app.use(helmet()); //helmet is a security middileware that helps you protect your app by setting various HTTP headers
app.use(morgan("dev"))// log the request



app.use("/api/products",productRoutes);

async function initDB(){
    try{
        await sql `
        CREATE TABLE IF NOT EXISTS products(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `;
        console.log("database initialized")
    }
    catch(error){
        console.log("Error initDB",error)
    }
}

initDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("server is running on port "+PORT)
});

})
