import "dotenv/config"
import express from "express"
import connectDb from "./config/connectDb.js"

const app = express()
const PORT = process.env.PORT || 8000

app.get("/", (req, res) => {
    return res.json({ message: "server started" })
})

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
    connectDb()
})