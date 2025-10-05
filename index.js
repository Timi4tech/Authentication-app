import express, {json} from  "express";
import  cor  from "cor";
import  dotenv from  "dotenv";
import  cookieparser from  "cookie-parser";
import  {dirname,join} from " path";
import  { fileURLToPath} from "url";
import { asyncWrapProviders } from "async_hooks";
import router from "./routes/users_routes.js"
import auth from  "./routes/authroutes.js"
dotenv.config();

const __dirname =  dirname(fileURLToPath(import.meta.url));

const app = express()
const port  =  process.env.PORT || 5000;

const corsOptions = {Credentials: true, origin: process.env.URL||'*'};

app.use(cors(corsOptions))
app.use(json())
app.use(cookieparser())
app.use(express.static(join(__dirname,"public")))
app.use('/api/users', router)
app.use('/api/auth',auth)





app.listen (port, ()=>{
    console.log(`Sever is  listening  on  ${port}`)
})