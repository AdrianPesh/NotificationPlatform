const handleSMS=async(payload,recepient)=>{
    try{
        console.log("Sent SMS to: ",recepient);
        console.log("SMS subject: ",payload.title);
        console.log("SMS body: ",payload.body);

        return {
            delivered:true,
            provider:"mock-sms",
            timestamp:new Date()
        }

    }catch(error){
     throw error;
    }
}

module.exports = {handleSMS};