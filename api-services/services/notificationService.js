const pool = require("../config/db");

const notificationModel = require("../models/notificationModel");

const notificationQueue = require("../cache/notificationQueue");

const insertNotification = async(user_id,type,scheduled_at,payload,recipient)=>{
  let client;

  try{

    client = await pool.connect();

    await client.query("BEGIN");

   const result = await notificationModel.insertNotification(client,user_id,type,scheduled_at,JSON.stringify(payload),recipient);

   const jobId = result.rows[0].id;
   const jobMeta = {
    id:jobId
   };
   let delay = 0;

  

   if(scheduled_at){
       delay = new Date(scheduled_at) - new Date();

       if(delay<=0){
          delay=0;
       }
   }

   await notificationQueue.add(
    "send-notification",
    {
      notificationId:jobId
    },
    {
      attempts:5,
      removeOnComplete:true,
      removeOnFail:false,
      delay:delay
    }
   );



    await client.query("COMMIT");

    return {
        success:true,
        message:"Notification inserted successfully",
        notificationId:jobId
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

module.exports = {
    insertNotification
};