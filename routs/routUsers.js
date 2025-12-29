import express from 'express'
const router = express()
import { checkUser, getAllProduct } from "../service/supabase.js"

router.post('/login',async(req,res)=>{
    const {password,username} = req.body
    const checkUsername = await checkUser(username,password)
    if(checkUsername){
    return res.status(200).json({msg:checkUsername})
    }
    


})

router.get('/products',async (req,res)=>{
    const username = req.headers["x-username"];
    const password = req.headers["x-password"];
    if (!username || !password) {
      return res
        .status(401)
        .json({ error: "Unauthorized: Missing credentials" });
    }
    const checkUsername = await checkUser(username,password)
    if(checkUsername === 'userFound!'){
        const getProduct = await getAllProduct();
        console.log(getProduct);
        
         res.status(200).json({massege: getProduct})
    }else{
     res.status(200).json({msg:checkUsername})

    }
});
export default router;