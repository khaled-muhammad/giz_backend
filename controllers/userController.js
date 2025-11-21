import bcrypt from 'bcryptjs'

import User from "../models/User.js"
import Profile from '../models/Profile.js'

import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/tokensUtils.js'

export const createUser = async (req, res) => {
    try {
        const {name, email, password, security_question, security_question_answer, mailing_list=false} = req.body || {}

        if (!name || !email || !password) {
            return res.status(400).send({message: "Name, Email, Password must be submitted!"})
        }
        
        if (!security_question || !security_question_answer) {
            return res.status(400).send({message: "Security Question, Security Question Answer must be submitted!"})
        }

        const exists = await User.findOne({email}) || await User.findOne({email})
        
        if (exists) {
            return res.status(400).send({message: "Email exists!"})
        } else {
            const salt = await bcrypt.genSalt(10)
            const hashedPassword = await bcrypt.hash(password, salt)

            const secQuestionSalt = await bcrypt.genSalt(10)
            const answerHash      = await bcrypt.hash(security_question_answer, secQuestionSalt)

            const user = await User.create({
                name,
                email,
                password: hashedPassword,
                securityQuestion: {
                    question: security_question,
                    answerHash: answerHash
                }
            })

            const profile = await Profile.create({
                user,
                mailing_list,
            })
            
            res.status(201).send({message: "You have registered successfully!", data: {...user, ...profile}})
        }
    } catch (error) {
        console.log(error)

        res.status(500).send({message: 'Server error happened'})
    }
}

export const login = async (req, res) => {
    try {
        const {email, password} = req.body || {}

        if (!email || !password) {
            return res.status(400).send({message: "You should enter email and password."})
        } else {
            const user = await User.findOne({email}).select("+password")

            if (!user) {
                return res.status(404).send({message: "User not found!"})
            } else {
                const password_correct = await bcrypt.compare(password, user.password)

                if (password_correct) {
                    const access_token = generateAccessToken(user._id)
                    const refresh_token = generateRefreshToken(user._id)
                    return res.status(200).send({message: 'You have logged in successfully!', data: {access_token, refresh_token}})
                } else {
                    return res.status(400).send({message: 'You have entered a wrong password!'})
                }
            }
        }
    } catch (error) {
        console.log(error)

        res.status(500).send({message: 'Server error happened'})
    }
}

export const refreshAccessToken = async (req, res) => {
    try {
        const { refresh_token } = req.body || {}

        if (!refresh_token) {
            return res.status(400).send({message: "You must pass refresh token!"})
        } else {
            const decoded = verifyRefreshToken(refresh_token)
            
            const access_token = generateAccessToken(decoded.id)

            return res.status(200).send({data: {access_token}})

        }

    } catch (error) {
        res.status(401).json({ message: "Invalid token" })
    }
}

export const fetchUserSecurityQuestion = async (req, res) => {
    const { user_id } = req.body || {}

    if (!user_id) {
        
    }
}