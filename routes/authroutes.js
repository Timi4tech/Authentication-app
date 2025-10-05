import express from "express";
import pool from "../db/pool.js";
import bcrypt from "bcrypt";
import jwt from "jasonwebtoken";
import { PassThrough } from "stream";
import {jwtTokens} from "../utils/jwt-helpers.js"

const router  = express.Router()

router.post ('/login',async(req,res)=>{
    try{
       const {email, password} = req.body;
       const users = await pool.query('SELECT * FROM users WHERE user_email = $1',[email]);
       if (users.rowCount.length ===0) {
        return res.status(401).json({error: "Email is incorrect"});
       }  
       //PASSWORD CHECK
        const validPassword =  await bcrypt.compare(password,users.rows[0].user_password);
        if (!validPassword) return res.status(401).json({
            message : "Password is incorrect"
        })
     //JWT
     
       let tokens =  jwtTokens(users.rows[0]);
        res.cookie('refresh_token',tokens.refreshToken,{httpOnly:true})
       res.json(tokens)
    }catch(error){
          res.status(401).json({
            message:error.message
          })
    }
})
router.get("/refresh_token",async(req,res)=>{
  try{
    const refreshToken =  req.cookies.refresh_token;
    if (refreshToken === null) return res.status(401).json({error:'null refresh token'});
    jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET, (error,user)=>{
      if(error) return res.status(403).jason({errror:error.message});
      let token =  jwtTokens(user)
      res.cookie("refresh_token",token.refreshToken,{httpOnly:true});
      res.json(token);
    })
    console.log(refreshToken)
  }catch(error){
        res.status(401).json({
          message: error.message
        })
  }
})

router.delete('/refresh_token',async(req,res)=>{
  try{
    res.clearCookie('refresh_token');
    return res.status(200).json({message:'refresh token deleted'})
  }catch(error){
    res.status(401).json({
      message: error.message
    })
  }
})

export default router;