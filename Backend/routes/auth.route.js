import express from "express"
import { googleAuth, logOut } from "../contorllers/auth.con"

const authRouter = express


authRouter.post("/google" , googleAuth)
authRouter.get("/logout",logOut )
export default authRouter