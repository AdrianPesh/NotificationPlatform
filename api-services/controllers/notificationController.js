const notificationService = require("../services/notificationService");

const addNotification = async(req,res) =>{
 
    try{
        const user_id = req.user.id;
        const type = req.body.type;
        const scheduled_at = req.body.scheduled_at;
        const payload = req.body.payload;
        const recipient = req.body.recipient;

        if(!user_id || !type  || !payload || !recipient  || JSON.stringify(payload).trim()==""||recipient.trim()==""){
           throw new Error("Required request body is missing");
        }

        const data = await notificationService.insertNotification(user_id,type,scheduled_at,payload,recipient);

        return res.status(200).json(data);


    }catch(error){

        return res.status(400).json({
            success:false,
            message:error.message
        });

    }
}

module.exports = {
    addNotification
};