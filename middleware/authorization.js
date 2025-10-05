
import jwt from "jasonwebtoken";

function authenticateToken(req,res,next){
    const authHeader =  req.header["authorization"]; //Bearer Token
    const token = authHeader && authHeader.split('')[1];
    if (token == null) return res.status(401).json({error: "Null token"});
    jwt.verify (token, process.env.ACCESS_TOKEN_SECRET, (error, user)=>{
        if(error) return res.status(401).json({error:error.message});
        req.user =  user;
        next();
    } )
}

export {authenticateToken}

// without authHead

/**jwt.verify(req.header["authorization"].split("")[1],process.env.ACCESS_TOKEN_SECRET)
// so instaed  of using this we  use 
 const  auth  =  req.header['Authorization']
 const key =  auth && auth.split('')[1];
 const cryptoKey = process.env.ACCESS_TOKEN_SECRET
if (!token) return res.status(401).json({message:'Access denied'})
jwt.verify(key,cryptoKey,(err,user)=>{
 req.user = user
 if(err) return res.status(401).json({error:err.message})
})*/
 