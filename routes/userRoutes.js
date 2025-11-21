import { Router } from "express";
import { createUser, login, refreshAccessToken } from "../controllers/userController.js";


const router = Router()

router.post('/register', createUser)
router.post('/login', login)
router.post('/refresh', refreshAccessToken)

export default router