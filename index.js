import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRouter from './routes/userRoutes.js'
import cors from 'cors'
const app = express()

dotenv.config()

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api', userRouter)

const PORT = process.env.PORT

connectDB().then((_) => {
    app.listen(PORT, () => {
        console.log(`App is listening on: ${PORT}`)
    })
})