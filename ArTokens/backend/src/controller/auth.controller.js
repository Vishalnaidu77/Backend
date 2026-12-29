import { generateAccessTokenService, getMeService, loginService, registerService } from "../services/auth.service.js"

export const registerController = async (req, res) => {
    try {
        const { accessToken, refreshToken, newUser } = await registerService(req.body);
    
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
    
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 60 * 60 * 1000
        })
    
        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        })

    } catch (err) {
        res.status(400).json({
            message: "Unexpected error",
            error: err.message
        })
    }
}

export const loginController = async (req, res) => {
    try {
        const { accessToken, refreshToken, user } = await loginService(req.body);
    
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
    
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 60 * 60 * 1000
        })
    
        res.status(201).json({
            message: "User LoggedIn",
            user
        })
        
    } catch (err) {
        res.status(400).json({
            message: "Unexpected error",
            error: err.message
        })
    }
}

export const getMeController = async (req, res) => {
    try {
        const userDetail = await getMeService(req.user);
        
        res.status(200).json({
            message: "User detail fetched",
            userDetail
        })

    } catch (err) {
        res.status(400).json({
            message: "Unexpected error",
            error: err.message
        })
    }
}

export const generateAccessTokenController = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken
        if(!refreshToken) return res.status(401).json({
            message: "Unauthorized request"
        })

        const accessToken = await generateAccessTokenService(refreshToken)
        
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 60 * 60 * 1000
        })

        res.status(200).json({
            message: "Access token generated"
        })

    } catch (err) {
        res.status(400).json({
            message: "Unexpected error",
            error: err.message
        })
    }
}