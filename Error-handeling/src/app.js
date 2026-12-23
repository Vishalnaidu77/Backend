import express from "express";
<<<<<<< HEAD
import authRouter from "../routes/auth.routes.js";
import handleError from "../middleware/error.middleware.js";

const app = express()
=======
import authRouter from "./routes/auth.routes.js";
import handleError from "./middleware/error.middleware.js";

const app = express();

app.use(express.json())
app.use(express.json())
app.use("/api/auth", authRouter)
>>>>>>> 87d81d808fc6ed0f7cec74af8debbae806a0cb88


app.use(handleError)

export default app;