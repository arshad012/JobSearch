import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import express, { json } from "express";

import { signupRouter, loginRouter } from "./routes/index.js";

dotenv.config();

const port = process.env.PORT;
const dburi = process.env.dburi;

const app = express();

app.use(json());
app.use(cors());

async function connectDB(uri) {
    try {
        await mongoose.connect(uri);
        console.log("Databse connected successfully.");
        
        app.listen(port, () => {
            console.log("server is running...");
        });
    } catch (error) {
        console.log("Error occured while connecting database.", error);
        process.exit(1);
    }
}

connectDB(dburi);

mongoose.connection.on("connected", () => {
    console.log("Mongoose connected to DB.");
});

mongoose.connection.on("error", () => {
    console.log("Mongoose connection error.");
});

mongoose.connection.on("disconnected", () => {
    console.log("Mongoose disconnected.");
});


app.get("/", (_, res) => {
    res.json({ message: "app is working..." });
})



app.use("/api/auth", signupRouter, loginRouter);
// app.use("/api/auth", loginRouter);

// app.use(errorHandler) ...to be created...