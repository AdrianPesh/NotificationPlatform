const notificationModel = require("../models/notificationModel");
const processService = require("../services/processService");
const pool = require("../config/db");
const {publishEvent} = require("../producers/notificationProducer");

const { handleEmail } = require("../providers/emailProvider");
const { handleSMS } = require("../providers/smsProvider");
const { handlePush } = require("../providers/pushProvider");
const { runTransaction } = require("../helpers/transactionHelper")



const processNotification = async (notificationId) => {
    let dbClient;

    let notification;

    try {

        const providers = {
            email:handleEmail,
            sms:handleSMS,
            push:handlePush
        };

        dbClient = await pool.connect();

        notification = await notificationModel.getNotification(dbClient, notificationId);

        if (notification.rows.length == 0) {
            throw new Error("Invalid notification");

        }
        if (notification.rows[0].status == "completed") {
            return;
        }


        await runTransaction(dbClient, async () => {
            await processService.markProcessing(dbClient, notification);
        });





        const payload = JSON.parse(notification.rows[0].payload);

        const type = notification.rows[0].type;

        let data;

        const provider = providers[type];

       if(!provider){
        throw new Error("Invalid provider type");

       }
        data = await provider(payload,notification.rows[0].recipient);
       



        const result = JSON.stringify(data);


        await runTransaction(dbClient, async () => {
            await processService.completeNotification(dbClient, notification, result);
        });

       await publishEvent("notification.completed",{
        notificationId,
        recipient:notification.rows[0].recipient,
        provider:data.provider,
        timestamp: new Date()
       });






    } catch (error) {


        if (dbClient && notification) {


            await runTransaction(dbClient, async () => {
                return await processService.failNotification(dbClient, notification, error.message);
            });

             await publishEvent("notification.failed",{
        notificationId,
        error:error.message,
        timestamp: new Date()
       });

            throw error;


        }

    } finally {
        if (dbClient) {
            dbClient.release();
            dbClient = null;
        }
    }



}








module.exports = { processNotification };