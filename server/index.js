
import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";

dotenv.config();
import cors from "cors";
const app = express();

app.use(bodyParser.json());
app.use(cors())
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGODB_URI;

mongoose.connect(MONGOURL)
    .then(() => {
        console.log("MONGODB CONNECTED");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Error:", error);
    });
 app.use("/api",route);