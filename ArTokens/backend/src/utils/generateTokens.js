import jwt from 'jsonwebtoken'

export const generateRefreshToken = (userId) => {
    const token = jwt.sign(
        { id: userId }, 
        process.env.JWT_REFRESH_TOKEN,
        { expiresIn: "7d" }
    );

    return token
}

export const generateAccessToken = (userId) => {
    const token = jwt.sign(
        { id: userId }, 
        process.env.JWT_ACCESS_TOKEN,
        { expiresIn: "10m" }
    );

    return token
}