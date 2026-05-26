const { connectRedis } = require("../config/redisCache");

const pool = require("../config/db");

const {connectProducer} = require("../producers/notificationProducer");

const sleep = function(ms){
  return new Promise(resolve => setTimeout(resolve,ms));
}

const connectDependencies = async()=>{
    let connected=false;
    let redisConnect=false;
    let pgConnect=false;
    let kafkaConnect = false;
    let client;
    while(!connected){

        try{
        if(!redisConnect){
           await connectRedis();
           redisConnect=true;
           console.log("Redis connected successfully");
        }
        if(!pgConnect){
           client = await pool.connect();
           client.release();
           client=null;
           pgConnect=true;
           console.log("Postgres connected successfully");

        }
        if(!kafkaConnect){
          await connectProducer();
          kafkaConnect=true;
        }
        connected=true;
    }catch(error){
        console.log(error.message);
      console.log("Trying to reconnect...");
      await sleep(1000);
    }

    }

}

module.exports = {connectDependencies};