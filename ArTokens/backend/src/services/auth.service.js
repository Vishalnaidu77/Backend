import 'dotenv/config'
import userModel from "../models/user.model.js";
import bcrypt from 'bcryptjs'
import { generateAccessToken, generateRefreshToken } from "../utils/generateTokens.js";
import jwt from 'jsonwebtoken'

export const registerService = async (data) => {
    try {
        const { name, email, password } = data
        if(!name || !email || !password) throw new Error('Missing fields');
    
        const isExisted = await userModel.findOne({ email });
        if(isExisted) throw new Error("User already exist");
        
        const hashPass = bcrypt.hashSync(password, 10);
        const newUser = await userModel.create({
            name,
            email,
            password: hashPass
        })

        const refreshToken = generateRefreshToken(newUser._id);
        const accessToken = generateAccessToken(newUser._id);

        newUser.refreshToken = refreshToken;
        await newUser.save()

        return {
            refreshToken,
            accessToken,
            newUser
        }

    } catch (err) {
        throw new Error(err);
    }
}

export const loginService = async (data) => {
    try {
        const { email, password } = data
        if(!email || !password) throw new Error('Missing fields');
    
        const isExisted = await userModel.findOne({ email });
        if(!isExisted) throw new Error("User not found");
        
        const checkPass = await bcrypt.compare(password, isExisted.password);
        if(!checkPass) throw new Error("Invalid credentials")

        const refreshToken = generateRefreshToken(isExisted._id);
        const accessToken = generateAccessToken(isExisted._id);

        isExisted.refreshToken = refreshToken;
        await isExisted.save();

        return {
            refreshToken,
            accessToken,
            user: isExisted
        }

    } catch (err) {
        throw new Error(err);
    }
}

export const getMeService = async(data) => {
    try {
        const userId = data;
        if(!userId) throw new Error("UserId not found");
        
        const userDetail = await userModel.findById(userId).select("-password -refreshToken");
        if(!userDetail) throw new Error("User not found");
    
        return userDetail

    } catch (err) {
        throw err
    }
}

export const generateAccessTokenService = async(refreshToken) => {
    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN);
        if(!decoded) throw new Error("Unauthorized");

        const user = await userModel.findById(decoded.id);
        if(!user) throw new Error("User not found");
        
        if(refreshToken !== user.refreshToken) throw new Error("Unauthorized");

        const accessToken = generateAccessToken(user._id);
        
        return accessToken;

    } catch (err) {
        throw err
    }
}