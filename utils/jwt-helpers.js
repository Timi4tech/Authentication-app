import jwt from "jasonwebtoken";

function jwtTokens({user_id,user_name,user_email}){
    const user = {user_id, user_email,user_name}
    const accessToken = jwt.sign(user,process.env.ACCESS_TOKEN_SECRET,{expiresIn:"20s"})
    const refreshToken = jwt.sign(user,process.env.REFRESH_TOKEN_SECRET,{expiresIn:"5m"});
    return ({accessToken, refreshToken})
}
// jwt default state  is = jwt.sign(key,cryptokey,data:buffer)
export default jwtTokens;