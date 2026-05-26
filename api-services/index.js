const express = require("express");

const {connectRedis} =require("./cache/redisConnect");

const userRoute = require("./routes/userRoute");

const pool = require("./config/db");

const userModel = require("./models/userModel");

const notificationModel = require("./models/notificationModel");

const notificationRoute = require("./routes/notificationRoute");

const app = express();


app.use(express.json());

app.use("/user",userRoute);

app.use("/notification",notificationRoute);


const start = async()=>{
    let client;
    let connected =false;
    try{
   await connectRedis();

   while(!connected){
    try{

   console.log("Connecting to db");

   client = await pool.connect();

   connected = true;

   console.log("Connected to db");
    }catch(error){
      console.log("Waiting for postgres ...");

      await new Promise(resolve => setTimeout(resolve,2000));
    }

   }

   await userModel.createTable(client);

   await notificationModel.createTable(client);

 console.log("Created table users");
       

}catch(error){
    console.log(error.message);
    process.exit(1);

}finally{
if(client){
    client.release();
    client = null;

}
}
app.listen(3000,()=>{
        console.log("Server is running");
    });

}

start();