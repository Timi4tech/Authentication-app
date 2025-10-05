import express from "express";
import pool from "../db/pool.js";
import bcrypt from "bcrypt";
import {authenticateToken} from "middleware\authorization.js"

const router  = express.Router()

router.get ('/',authenticateToken, async ()=>{
    try{
        const user =  await pool.query("SELECT * FROM users");
        res.status(200).json({
            users:user.rows
        })
    }catch(err){
       res.status(404).json({
        message: err.message
       })
    }
})



router.post("/user", async()=>{
    try{
        const hashedPassword =  await bcrypt.hash(req.body.password,10);
        const product = req.body;
        const newUser = await pool.query("INSERT INTO users(user_name,user_email,user_password) VALUES ($1,$2,$3) RETURNING *",[product.name,product.email,hashedPassword])
        res.status(200).json({
            user: newUser.rows[0]
        })
    }catch(err){
      res.status(404).json({
        message: err.message
      })
    }
})

export default router;