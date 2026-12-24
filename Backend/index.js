import express from "express"
const app = express()

app.get("/",(req,res)=>{
    res.send("this is a home page")
})
app.get("/about",(req,res)=>{
    res.send("this is a home page")
})
app.get("/user/:id",(req,res)=>{
    const id = req.params.id
    res.send("User id is "+id)
})
app.get("/search", (req, res) => {
    const { name, age } = req.query
    res.send("Name: " + name + ", Age: " + age)
})
//http://localhost:3000/search?name=rahul&age=20


app.listen(3000,()=>{
    console.log("this is a server")
})