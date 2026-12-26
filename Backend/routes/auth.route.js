import express from "express"
import { googleAuth, logOut } from "../contorllers/auth.controller.js"

const authRouter = express();


authRouter.post("/google" , googleAuth)
authRouter.get("/logout",logOut )
export default authRouter