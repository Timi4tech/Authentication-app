import { Pool } from "pg";
import dotenv from "dotenv"

dotenv.config();

const pool =  new Pool({
     host : process.env.PGHOST|| 'postgres',
    user: process.env.PGUSER || 'localhost',
    database: process.env.PGDATABASE || 'postgres',
    password: process.env.PGPASSWORD || '12345678',
    port : process.env.PGPORT || '5432',
})

pool.on("connect",()=>{
    console.log("connection pool established")
});

export default pool;