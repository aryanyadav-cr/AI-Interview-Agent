import "dotenv/config"
import express from "express"
import connectDb from "./config/connectDb.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"
const app = express()
app.use(cors({
    origin:"http://localhost:5173/",
    Credential:true
}))

app.use(express.json())
app.use(cookieParser())


app.use("/api/auth" , authRouter)
app.use("/api/user" , userRouter  )

const PORT = process.env.PORT || 8000
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
    connectDb()
})