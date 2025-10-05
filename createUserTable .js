import  pool from  "./db/pool.js"

    const createUserTable = async()=>{
        const queryText =  `
    CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

    CREATE TABLE IF NOT EXISTS users (
      user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      user_name TEXT NOT NULL,
      user_email TEXT NOT NULL UNIQUE,
      user_password TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
)`

try{
   pool.query(queryText)
   console.log('User Table  created  successfully')
}catch(err){
    console.log(err.message);
}
    };

    export default createUserTable;