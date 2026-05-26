const notificationModel = require("../models/notificationModel");
const sleep=function (ms){
    return new Promise(resolve => setTimeout(resolve,ms));
};

const status = {
    queued:"queued",
    processing:"processing",
    completed:"completed",
    failed:"failed"
};

const markProcessing = async(client,notification)=>{
   try{
 const notificationId = notification.rows[0].id;

    await notificationModel.updateNotification(client,notificationId,null,new Date(),null,null,status.processing,notification.rows[0].retries);

   }catch(error){
    throw error;

   }
} 


const completeNotification = async(client,notification,payload)=>{
 try{
    const notificationId = notification.rows[0].id;
   
    await notificationModel.updateNotification(client,notificationId,payload,new Date(),new Date(),null,status.completed,notification.rows[0].retries);

 }catch(error){
  throw error;
 }
}

const failNotification = async(client,notification,error_message)=>{
  try{
    const notificationId=notification.rows[0].id;
    const retries = Number(notification.rows[0].retries);
    await notificationModel.updateNotification(client,notificationId,null,new Date(),null,error_message,status.failed,retries+1);
    return retries+1;
  }catch(error){
    throw error;

  }
}




module.exports = {
   markProcessing,
   completeNotification,
   failNotification
};