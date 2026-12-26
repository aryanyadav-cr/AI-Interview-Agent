import express from "express"
import { getCurrentUser } from "../contorllers/user.controller.js"
import isAuth from "../middleware/isAuth.js"

const userRouter = express();


userRouter.get("/current-user",isAuth,getCurrentUser)
export default userRouter