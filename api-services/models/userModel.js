const createTable = async(client)=>{
 
    return await client.query(`CREATE TABLE IF NOT EXISTS users(
         id SERIAL PRIMARY KEY,
         username VARCHAR(20) UNIQUE NOT NULL,
         password_hash TEXT NOT NULL,
         created_at TIMESTAMP DEFAULT NOW()
    );`);
}

const insertUser = async(client,username,pass_hash)=>{
 return await client.query("INSERT INTO users(username,password_hash) VALUES($1,$2) RETURNING id;",[username,pass_hash]);
}

const getUserFromUsername = async(client,username) =>{
    return await client.query("SELECT * FROM users WHERE username = $1;",[username]);
}

module.exports = {
    createTable,
    insertUser,
    getUserFromUsername
};