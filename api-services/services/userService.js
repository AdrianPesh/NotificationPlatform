
const userHelper = require("../helpers/userHelper");

const userModel = require("../models/userModel");

const authHelper = require("../helpers/authHelper");

const pool = require("../config/db");

const registerUser = async(username,password)=>{
let client;
    try{

        client = await pool.connect();

       await client.query("BEGIN");

       const pass_hash = await userHelper.hashPassword(password);

       await userModel.insertUser(client,username,pass_hash);

   

        await client.query("COMMIT");
            return {
        success:true,
        message:"User registered successfully"
       };

    }catch(error){

        if(client){
          await client.query("ROLLBACK");
        }

        throw error;

    }finally{
        if(client){
            client.release();

        }

    }

}

const loginUser = async(username,password)=>{
   let client;
   try{

    client = await pool.connect();

    const user = await userModel.getUserFromUsername(client,username);

    if(user.rows.length==0){
        throw new Error("Invalid credentials");
    }

    const stored_hash = user.rows[0].password_hash;

   
    const match = await userHelper.comparePasswordHash(password,stored_hash);

    
    if(match){

        const data = {
            id:user.rows[0].id,
            username:username
        };

        const jwt = authHelper.signToken(data);
     
        return {
            success:true,
            token:jwt,
            message:"User logged in succesfully"
        };
    }else{
        throw new Error("Invalid credentials");
    }

   }catch(error){
   

    throw error;
   }finally{
      if(client){
          client.release();
      }
   }
}

module.exports = {
    registerUser,
    loginUser
};