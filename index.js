const express = require('express')
const dotenv = require('dotenv')

const app = express()
dotenv.config()

app.use(express.json())

app.get('/health', () => {
    try{
        console.log("health server started")
    }catch(err){
        console.log("health server failed")
    }
})

const PORT = 3000

app.listen(PORT, () => {

    try{
        console.log("server running on port 3000")
    }catch(err){
        console.log("server failed" + err.message)
    }
})