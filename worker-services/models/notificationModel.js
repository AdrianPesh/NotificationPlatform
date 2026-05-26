const getNotification = async(client,notification_id)=>{
 return await client.query("SELECT * FROM notifications WHERE id = $1 ;",[notification_id]);
}

const updateNotification = async(client,notification_id,result,updated_at,completed_at,error_message,status,retries)=>{
 
    return await client.query("UPDATE notifications SET result = $1, updated_at = $2, status = $3, completed_at = $4, error_message = $5, retries = $7 WHERE id = $6 RETURNING id;",[result,updated_at,status,completed_at,error_message,notification_id,retries]);

}



module.exports= {
    getNotification,
    updateNotification
};