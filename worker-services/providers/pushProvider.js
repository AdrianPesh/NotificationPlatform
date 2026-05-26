const handlePush=async(payload,recepient)=>{
    try{
        console.log("Sent push to: ",recepient);
        console.log("Push subject: ",payload.title);
        console.log("Psuh body: ",payload.body);

        return {
            delivered:true,
            provider:"mock-push",
            timestamp:new Date()
        }

    }catch(error){
     throw error;
    }
}

module.exports = {handlePush};