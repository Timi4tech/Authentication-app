CREATE EXTENSION IF NOT EXITS "uuid-ossp"


CREATE TABLE IF NOT EXISTS users (
    user_id PRIMARY KEY DEFAULT UNIQUE uuid_generate_v4(),
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL,
    user_password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
)
SELECT * FROM users

INSERT INTO users (user_id,user_name,user_email,user_password) VALUES ($1,$2,$3,$4)