import 'dotenv/config'
import jwt from "jsonwebtoken";
import userModel from '../models/user.model.js';

export const verifyUser = async (req, res, next) => {
     try {
        const token = req.cookies.accessToken;
        if(!token) return res.status(401).json({ 
            message: "Unauthorized"
        });

        const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN)
        if(!decoded) return res.status(401).json({
            message: "Unauthorized"
        });

        const user = await userModel.findById(decoded.id);
        
        req.user = user._id;
        next();
        
     } catch (err) {
        return res.status(400).json({
            message: "Unexpected error",
            error: err.message
        })
     }
}