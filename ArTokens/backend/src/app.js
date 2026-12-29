import express from "express";
import cookieParser from "cookie-parser";
import router from "./routes/auth.routes.js";
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.get("/", (req ,res) => {
    res.status(200).json({
        message: "Server is running."
    })
})

app.use("/api/auth", router)

export default app;