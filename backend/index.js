import express from "express"
const app=express()


const PORT=4500 
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})
