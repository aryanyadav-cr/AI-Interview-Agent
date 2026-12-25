import express from "express"
import { getCurrentUser } from "../contorllers/user.controller"


const userRouter = express


userRouter.get("/current-user",isAuth,getCurrentUser)
export default userRouter