import 'dotenv/config'
import express from 'express'
import router from './routs/routUsers.js'
import {checkUser} from './service/supabase.js'

const app = express()
app.use(express.json())

app.get('/',(req,res)=>{
    checkUser()
    res.json({message:"ok"})
})


app.use('/',router)




app.listen(3000,()=>{
    console.log("server ran...");
    
})