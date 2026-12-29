import { Router } from "express";
import { generateAccessTokenController, getMeController, loginController, registerController } from "../controller/auth.controller.js";
import { verifyUser } from "../middleware/auth.middleware.js";

const router = Router()

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/get-me", verifyUser, getMeController)
router.get("/generate-accesstoken", generateAccessTokenController)

export default router;
