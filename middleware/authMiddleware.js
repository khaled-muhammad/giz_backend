import User from '../models/User.js'
import { verifyAccessToken } from '../utils/tokensUtils.js'

const authMiddleware = async (req, res, next) => {
    if(!req.headers.authorization) {
        return res.status(400).send({message: "You should be logged in first!"})
    }

    try {
        const userId = verifyAccessToken(req.headers.authorization.replace("Bearer ", '')).id

        const user = await User.findById(userId)

        if (!user) {
            return res.status(400).send({message: "User doesn't exist"})
        } else {
            req.user = user
        }
    } catch (error) {
        return res.status(400).send({message: "Invalid Token"})
    }

    next()
}

export default authMiddleware