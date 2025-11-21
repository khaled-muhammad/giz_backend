import jwt from 'jsonwebtoken'


export const generateAccessToken = (user_id) => {
    return jwt.sign(user_id, process.env.JWT_TOKEN, { expiresIn: process.env.JWT_TOKEN_DIES_IN })
}

export const generateRefreshToken = (user_id) => {
    return jwt.sign(user_id, process.env.REFRESH_JWT_TOKEN, { expiresIn: process.env.REFRESH_TOKEN_DIES_IN })
}

export const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, process.env.REFRESH_JWT_TOKEN)
    } catch (error) {
        return false
    }
}